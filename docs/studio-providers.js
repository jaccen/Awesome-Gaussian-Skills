// Studio request formats shared by text and image tools.
(() => {
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function tripo(apiKey, input) {
    var createResp = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/3d-generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey,
        'X-DashScope-Async': 'enable'
      },
      body: JSON.stringify({
        model: 'Tripo/Tripo-P1.0',
        input,
        parameters: { texture_quality: 'standard' }
      })
    });
    var createData = await createResp.json();
    if (createData.code) throw new Error(createData.message || createData.code);
    var taskId = createData.output && createData.output.task_id;
    if (!taskId) throw new Error('No task_id returned');

    var pollStart = Date.now();
    var pollMaxMs = input.image ? 300000 : 180000;
    while (Date.now() - pollStart < pollMaxMs) {
      await delay(5000);
      var pollResp = await fetch('https://dashscope.aliyuncs.com/api/v1/tasks/' + taskId, {
        headers: { 'Authorization': 'Bearer ' + apiKey }
      });
      var pollData = await pollResp.json();
      var status = pollData.output && pollData.output.task_status;
      if (status === 'SUCCEEDED') {
        var r = pollData.output.results && pollData.output.results[0];
        return {
          modelUrl: r.pbr_model_url || r.base_model_url,
          thumbnailUrl: r.rendered_image_url || ''
        };
      } else if (status === 'FAILED') {
        throw new Error(pollData.output.message || 'Generation failed');
      }
    }
    throw new Error('Generation timed out');
  }

  // Image to 3D is one v2 task, unlike legacy text preview/refine.
  // https://docs.meshy.ai/en/api/v2/image-to-3d
  async function meshyImage(apiKey, image) {
    const base = 'https://api.meshy.ai/openapi/v2';
    const headers = { Authorization: 'Bearer ' + apiKey };
    // Do not resubmit on network errors. A task may already be billable.
    let response = await fetch(base + '/image-to-3d', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image_url: image, ai_model: 'meshy-6', target_formats: ['glb'],
        should_texture: true, texture_model: 'meshy-7', enable_pbr: true
      })
    });
    if (!response.ok) throw new Error('Image task creation failed');
    let task = await response.json();
    if (!task.id) throw new Error('Missing image task ID');
    const url = base + '/tasks/' + encodeURIComponent(task.id);
    const deadline = Date.now() + 300000;
    while (task.status === 'PENDING' || task.status === 'IN_PROGRESS') {
      const wait = Math.max(3000, Number(response.headers.get('Retry-After')) * 1000 || 0);
      if (Date.now() + wait >= deadline) throw new Error('Image task timed out');
      await delay(wait);
      response = await fetch(url, { headers });
      if (!response.ok) throw new Error('Image task status unavailable');
      task = await response.json();
    }
    if (task.status !== 'SUCCEEDED' || !task.output?.model_urls?.glb) {
      throw new Error('Image task did not return a model');
    }
    return { modelUrl: task.output.model_urls.glb, thumbnailUrl: task.output.thumbnail_url || '' };
  }

  async function meshy(apiKey, input) {
    if (input.image) return meshyImage(apiKey, input.image);
    const endpoint = 'https://api.meshy.ai/openapi/v2/text-to-3d';
    var body = {
      mode: 'preview',
      prompt: input.prompt,
      ai_model: 'meshy-6',
      target_formats: ['glb']
    };
    var createResp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify(body)
    });
    var createData = await createResp.json();
    if (createData.code) throw new Error(createData.message || 'Preview creation failed');
    var taskId = createData.result;
    if (!taskId) throw new Error('No task ID returned');

    var pollStart = Date.now();
    var pollMaxMs = 180000;
    var previewResult = null;
    while (Date.now() - pollStart < pollMaxMs) {
      await delay(3000);
      var pollResp = await fetch(endpoint + '/' + taskId, {
        headers: { 'Authorization': 'Bearer ' + apiKey }
      });
      var pollData = await pollResp.json();
      if (pollData.status === 'SUCCEEDED') {
        previewResult = pollData;
        break;
      } else if (pollData.status === 'FAILED') {
        throw new Error(pollData.task_error && pollData.task_error.message || 'Preview failed');
      }
    }
    if (!previewResult) throw new Error('Preview timed out');

    var refineResp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        mode: 'refine',
        preview_task_id: taskId,
        enable_pbr: true,
        ai_model: 'meshy-6',
        target_formats: ['glb']
      })
    });
    var refineData = await refineResp.json();
    if (refineData.code) throw new Error(refineData.message || 'Refine creation failed');
    var refineTaskId = refineData.result;

    var refineStart = Date.now();
    var refineResult = null;
    while (Date.now() - refineStart < pollMaxMs) {
      await delay(3000);
      var rPollResp = await fetch(endpoint + '/' + refineTaskId, {
        headers: { 'Authorization': 'Bearer ' + apiKey }
      });
      var rPollData = await rPollResp.json();
      if (rPollData.status === 'SUCCEEDED') {
        refineResult = rPollData;
        break;
      } else if (rPollData.status === 'FAILED') {
        throw new Error(rPollData.task_error && rPollData.task_error.message || 'Refine failed');
      }
    }
    if (!refineResult) throw new Error('Refine timed out');

    return {
      modelUrl: refineResult.model_urls && refineResult.model_urls.glb || previewResult.model_urls && previewResult.model_urls.glb || '',
      thumbnailUrl: refineResult.thumbnail_url || previewResult.thumbnail_url || ''
    };
  }

  async function hunyuan3d(apiKey, { image: imageUrl }) {
    var submitBody = { ImageUrl: { Url: imageUrl } };

    var submitResp = await fetch('https://api.ai3d.cloud.tencent.com/v1/ai3d/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': apiKey
      },
      body: JSON.stringify(submitBody)
    });
    var submitData = await submitResp.json();
    var jobId = submitData.JobId;
    if (!jobId) throw new Error(submitData.message || 'No JobId returned');

    var pollStart = Date.now();
    var pollMaxMs = 300000;
    while (Date.now() - pollStart < pollMaxMs) {
      await delay(5000);
      var queryResp = await fetch('https://api.ai3d.cloud.tencent.com/v1/ai3d/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': apiKey
        },
        body: JSON.stringify({ JobId: jobId })
      });
      var queryData = await queryResp.json();
      var status = queryData.Status;
      if (status === 'Succeeded' || status === 'SUCCEEDED') {
        var output = queryData.Output;
        var modelUrl = '';
        var thumbUrl = '';
        if (output && output.ModelUrl) modelUrl = output.ModelUrl;
        if (output && output.ThumbnailUrl) thumbUrl = output.ThumbnailUrl;
        if (output && output.Models && output.Models.length > 0) {
          modelUrl = output.Models[0].Url || modelUrl;
        }
        if (output && output.Images && output.Images.length > 0) {
          thumbUrl = output.Images[0].Url || thumbUrl;
        }
        return { modelUrl: modelUrl, thumbnailUrl: thumbUrl };
      } else if (status === 'Failed' || status === 'FAILED') {
        throw new Error(queryData.ErrorMessage || 'Generation failed');
      }
    }
    throw new Error('Generation timed out');
  }

  async function rodin(apiKey, { image: imageUrl }) {
    var submitBody = {
      images: [imageUrl],
      tier: 'Smooth',
      geometry_file_format: 'glb',
      quality: 'medium',
      material: 'PBR',
      mesh_mode: 'Quad'
    };

    var submitResp = await fetch('https://api.hyper3d.com/api/v2/rodin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify(submitBody)
    });
    var submitData = await submitResp.json();
    if (submitData.code) throw new Error(submitData.message || 'Rodin task creation failed');
    var taskUuid = submitData.uuid;
    if (!taskUuid) throw new Error('No task UUID returned');

    var pollStart = Date.now();
    var pollMaxMs = 300000;
    while (Date.now() - pollStart < pollMaxMs) {
      await delay(5000);
      var statusResp = await fetch('https://api.hyper3d.com/api/v2/status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + apiKey
        },
        body: JSON.stringify({ uuid: taskUuid })
      });
      var statusData = await statusResp.json();
      if (statusData.status === 'Done' || statusData.status === 'done' || statusData.status === 'SUCCEEDED') {
        var dlResp = await fetch('https://api.hyper3d.com/api/v2/download', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + apiKey
          },
          body: JSON.stringify({ uuid: taskUuid })
        });
        var dlData = await dlResp.json();
        var modelUrl = '';
        var thumbUrl = '';
        if (dlData.model && dlData.model.glb) modelUrl = dlData.model.glb;
        else if (dlData.urls && dlData.urls.glb) modelUrl = dlData.urls.glb;
        else if (dlData.download_url) modelUrl = dlData.download_url;
        if (dlData.thumbnail) thumbUrl = dlData.thumbnail;
        else if (dlData.preview) thumbUrl = dlData.preview;
        return { modelUrl: modelUrl, thumbnailUrl: thumbUrl };
      } else if (statusData.status === 'Failed' || statusData.status === 'failed') {
        throw new Error(statusData.error || 'Rodin generation failed');
      }
    }
    throw new Error('Generation timed out');
  }

  window.studioProviders = { tripo, meshy, hunyuan3d, rodin };
})();
