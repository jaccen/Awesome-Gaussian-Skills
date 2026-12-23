(() => {
  'use strict';
  const lang = (zh, en) => AGS_LANG === 'zh' ? zh : en;
  const keyLinks = {
    tripo: 'https://bailian.console.aliyun.com/cn-beijing/?tab=model#/api-key',
    meshy: 'https://www.meshy.ai/settings/api',
    hunyuan3d: 'https://console.cloud.tencent.com/hunyuan/start',
    rodin: 'https://hyper3d.ai/api-dashboard'
  };

  // Only local keyword matches. No image analysis, training, or asset generation.
  const matches = [
    [/dynamic|moving|deform|flow|flame|火焰|动态|运动|形变|流动/i, 'Mobile-4DGS', '动态场景与移动渲染', 'Dynamic scenes on mobile'],
    [/mocap|motion capture|danc|舞者|动作捕捉|动捕/i, 'GauHuman', '单目视频中的人体运动建模', 'Human motion from monocular video'],
    [/avatar|human|person|face|body|character|人物|人像|虚拟人/i, 'HumanSplat', '单幅图像人体重建', 'Single-image human reconstruction'],
    [/gear|bolt|bracket|shaft|flange|bore|chamfer|mechanical|cad|step|stl|齿轮|机械|零件/i, 'BrepGaussian', 'CAD 与边界表示', 'CAD and boundary representations'],
    [/room|interior|sofa|table|lamp|kitchen|office|biological|cell|micro|室内|客厅|家具|细胞/i, 'Mip-Splatting', '多尺度渲染与抗锯齿', 'Multiscale rendering and anti-aliasing'],
    [/architecture|building|house|castle|tower|bridge|mountain|lake|forest|city|street|landscape|建筑|城堡|塔楼|山|湖|户外|城市/i, 'Scaffold-GS', '建筑与户外场景', 'Architecture and outdoor scenes'],
    [/sculpt|statue|product|shoe|car|vehicle|plane|robot|wheel|watch|bottle|雕塑|产品|车|物件/i, '2DGS', '物体表面重建', 'Object surfaces'],
    [/.*/, '3DGS', '通用场景基线', 'General scene baseline']
  ];

  const features = [
    [/glass|transparen|玻璃|透明/i, '透明材质', 'Transparent surfaces'],
    [/metal|steel|iron|chrom|reflect|金属|钢|铁|反光/i, '金属或反光', 'Metal or reflections'],
    [/textur|wood|stone|brick|fabric|纹理|木|石|砖|布/i, '表面纹理', 'Surface texture'],
    [/light|sun|shadow|hdr|illumin|火焰|flame|阳光|灯|照明/i, '光照变化', 'Lighting changes']
  ];

  const libraries = new Map();
  function loadScript(url, type = 'text/javascript') {
    if (!libraries.has(url)) {
      const script = document.createElement('script');
      script.src = url;
      script.type = type;
      libraries.set(url, new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = () => { libraries.delete(url); script.remove(); reject(new Error('Load failed')); };
      }));
      document.head.append(script);
    }
    return libraries.get(url);
  }

  function setup(panel, isImage) {
    const prefix = isImage ? 'i2g' : 't2w';
    const find = selector => panel.querySelector(selector);
    const controls = find('fieldset');
    controls.insertAdjacentHTML('beforeend', `
      <div class="maker-mode">
        <label for="${prefix}Mode" data-alt-en="Mode">运行方式</label>
        <select id="${prefix}Mode">
          <option value="local" data-alt-en="Local demo · No key required">本地演示 · 无需密钥</option>
          <option value="tripo">Tripo · DashScope</option>
          <option value="meshy">Meshy AI</option>
          <option value="hunyuan3d">Hunyuan3D · Tencent</option>
          ${isImage ? '<option value="rodin">Rodin · Hyper3D</option>' : ''}
        </select>
        <div class="maker-key" hidden>
          <input type="password" autocomplete="off" aria-label="API Key" placeholder="API Key">
          <a target="_blank" rel="noopener" data-alt-en="Get a key ↗">获取密钥 ↗</a>
        </div>
        <p class="maker-note"></p>
      </div>
      <button type="button" id="${prefix}GenBtn" class="maker-run"></button>`);
    find('.maker-layout').insertAdjacentHTML('beforeend', `
      <div class="maker-output" tabindex="-1">
        <h2 data-alt-en="Results">运行结果</h2>
        <p role="status"></p>
        <div class="maker-result" id="${prefix}Result" hidden>
          <strong></strong><p></p>
          <div class="sample-actions">
            <a data-alt-en="View in the method library →">在方法库中查看 →</a>
            <a href="#showcase" data-alt-en="View demo →" hidden>体验动态场景 →</a>
          </div>
          <details>
            <summary data-alt-en="Scene brief">场景简报</summary>
            <p></p>
          </details>
        </div>
        <div class="maker-assets" id="${prefix}3DResult" hidden>
          <model-viewer camera-controls shadow-intensity="1" exposure="1.1" alt="3D model"></model-viewer>
          <a download="model.glb" target="_blank" rel="noopener" data-alt-en="Download model ↗">下载模型 ↗</a>
          <small></small>
        </div>
        <div class="maker-samples">
          <h3 data-alt-en="Sample models">预设模型</h3>
          <p data-alt-en="These fixed examples from PlayCanvas and modelviewer.dev load on demand. They are independent of your input.">示例来自 PlayCanvas 和 modelviewer.dev，按需联网加载，与输入内容无关。</p>
          <div class="sample-actions">
            <button data-scene="https://developer.playcanvas.com/assets/toy-cat.sog" data-alt-en="Toy cat · SOG">玩具猫 · SOG</button>
            <button data-scene="https://modelviewer.dev/shared-assets/models/Astronaut/Astronaut.glb" data-alt-en="Astronaut · GLB">宇航员 · GLB</button>
            <a href="https://superspl.at/editor" target="_blank" rel="noopener">SuperSplat ↗</a>
          </div>
          <div class="maker-viewer" hidden>
            <span role="status"></span>
            <button type="button">×</button>
          </div>
          <small hidden data-alt-en="Drag to orbit and pinch or scroll to zoom. Keyboard controls use the arrow keys and + / −.">拖动旋转，双指或滚轮缩放。也可使用方向键和加减键。</small>
        </div>
      </div>`);

    const mode = find('select');
    const key = find('input[type=password]');
    const run = find('.maker-run');
    const output = find('.maker-output');
    const status = output.querySelector('[role=status]');
    const result = find('.maker-result');
    const assets = find('.maker-assets');
    const viewer = find('model-viewer');
    const input = find('textarea');
    const demo = () => mode.value === 'local';
    const external = () => !isImage && mode.value === 'hunyuan3d';
    const presets = [...panel.querySelectorAll('.maker-presets button')];
    let image = null;
    let chosen = isImage ? null : presets[0];
    let suggestion = null;
    let problem = null;
    let busy = false;

    function refresh() {
      const isAPI = !demo() && !external();
      find('.maker-key').hidden = !isAPI;
      if (isAPI) find('.maker-key a').href = keyLinks[mode.value];
      find('.maker-note').textContent = demo()
        ? (isImage
          ? lang('仅根据文件名或示例标签匹配参考方法。图片留在浏览器中，不进行重建。', 'Matches methods by file name or preset label. Your image stays in the browser. No reconstruction runs.')
          : lang('在浏览器内按关键词匹配参考方法，不上传文字或生成模型。', 'Match a method by keyword in your browser. No upload or model generation.'))
        : external()
          ? lang('前往腾讯云使用文生 3D，请在新窗口中输入描述。', 'Open Hunyuan3D and enter your prompt there.')
          : lang('提交后，浏览器将输入内容与密钥发给所选服务，可能产生费用。模型格式和可用性取决于服务商。', 'Submitting sends your input and key to the selected provider. Fees may apply. Model formats and availability vary by provider.');
      run.textContent = busy ? lang('正在请求模型…', 'Requesting model…')
        : demo() ? lang('查找参考方法', 'Find a method')
        : external() ? lang('打开 Hunyuan3D ↗', 'Open Hunyuan3D ↗') : lang('提交生成请求', 'Request a model');
      run.disabled = busy || (!external() && (isImage ? !image : !input.value.trim())) || (isAPI && !key.value.trim());
      presets.forEach(button => button.setAttribute('aria-pressed', button === chosen));
      if (isImage) {
        find('#i2gClearBtn').disabled = !image && !problem;
        find('#img2gsDropZone').setAttribute('aria-label', lang('选择图片', 'Choose an image'));
      }
      if (suggestion) {
        const [, method, zh, en] = suggestion;
        result.querySelector('strong').textContent = method;
        result.querySelector('p').textContent = lang(zh, en);
        result.querySelector('a').href = 'methods.html?lang=' + AGS_LANG + '#m=' + encodeURIComponent(method);
        result.querySelector('a[href="#showcase"]').hidden = method !== 'Mobile-4DGS';
        const source = isImage ? image.name : input.value.trim();
        const details = features.filter(([re]) => re.test(source)).map(([,cn,us]) => lang(cn, us));
        const formats = method === 'BrepGaussian' ? 'STEP / STL' : method === 'GauHuman' ? 'FBX / PLY' : 'GLB / PLY';
        result.querySelector('details p').textContent = [
          source,
          details.join(lang('、', ', ')),
          lang(`后续可评估 ${formats} 格式，转换与导出需另行完成。`,
            `Consider ${formats} for delivery. Conversion and export are separate steps.`)
        ].filter(Boolean).join('\n');
      }
      status.classList.toggle('maker-error', !!problem);
      status.textContent = problem ? lang(...problem)
        : busy ? lang('已向服务商发送请求，等待返回模型…', 'Waiting for the provider to return a model…')
        : !assets.hidden ? lang('模型来自所选服务，以下方法仅供延伸阅读。', 'The provider returned this model. The method below is for further reading.')
        : suggestion ? lang('本地匹配结果，仅供选型参考。', 'A local keyword match for further reading.')
        : demo() ? lang('选择示例或输入自己的内容，查看匹配的方法与论文。', 'Choose a preset or add your own input to find a relevant method and paper.')
        : external() ? lang('生成结果将在服务商页面展示。', 'The output will appear on the provider’s site.')
        : lang('填写 API 密钥并提交后，可在这里查看返回的模型。', 'Enter an API key and submit to view the returned model here.');
    }

    function reset(error = null) {
      problem = error;
      suggestion = null;
      result.hidden = assets.hidden = true;
      viewer.removeAttribute('src');
      viewer.removeAttribute('poster');
      assets.querySelector('a').removeAttribute('href');
      refresh();
    }

    function updateLanguage() {
      if (input && chosen) input.value = lang(chosen.dataset.zh, chosen.dataset.prompt);
      find('.maker-viewer button').setAttribute('aria-label', lang('关闭预设模型', 'Close sample viewer'));
      refresh();
    }

    mode.addEventListener('change', () => { key.value = ''; reset(); });
    key.addEventListener('input', refresh);
    document.addEventListener('ags-language', updateLanguage);
    if (isImage) {
      const picker = find('#img2gsFileInput');
      const drop = find('#img2gsDropZone');
      const preview = find('#img2gsPreview');
      let reading = null;
      function select(next, preset, error) {
        reading?.abort();
        reading = null;
        image = next;
        chosen = preset;
        picker.value = '';
        preview.hidden = !image;
        find('#img2gsPlaceholder').hidden = !!image;
        if (image) preview.src = image.url;
        else preview.removeAttribute('src');
        reset(error);
      }
      function read(file) {
        if (!file || busy) return;
        select(null, null);
        if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
          reset(['请使用 PNG、JPEG 或 WebP 图片。', 'Choose a PNG, JPEG or WebP image.']);
          return;
        }
        reading = new FileReader();
        reading.onload = () => select({ url: reading.result, name: file.name }, null);
        reading.onerror = () => select(null, null, ['无法读取文件。', 'Could not read this file.']);
        reading.readAsDataURL(file);
      }
      preview.onerror = () => {
        if (!busy && image) select(null, null, ['图片加载失败，请选择本地文件。', 'Could not load the image. Choose a local file.']);
      };
      drop.onclick = () => picker.click();
      picker.onchange = () => read(picker.files[0]);
      drop.ondragover = e => { e.preventDefault(); drop.classList.add('is-dragging'); };
      drop.ondragleave = () => drop.classList.remove('is-dragging');
      drop.ondrop = e => { e.preventDefault(); drop.classList.remove('is-dragging'); read(e.dataTransfer.files[0]); };
      presets.forEach(btn => {
        btn.onclick = () => select({ url: btn.dataset.url, name: btn.dataset.type }, btn);
      });
      find('#i2gClearBtn').onclick = () => select(null, null);
    } else {
      input.oninput = () => { chosen = null; reset(); };
      input.onkeydown = e => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run.click(); }
      };
      presets.forEach(btn => {
        btn.onclick = () => {
          chosen = btn;
          input.value = lang(btn.dataset.zh, btn.dataset.prompt);
          reset();
        };
      });
    }

    run.onclick = async () => {
      if (busy) return;
      if (external()) {
        window.open('https://3d.hunyuan.tencent.com/', '_blank', 'noopener');
        return;
      }
      reset();
      const source = isImage ? image.name : input.value.trim();
      suggestion = matches.find(([pattern]) => pattern.test(source));
      result.hidden = false;
      if (matchMedia('(max-width:840px)').matches) output.focus();
      if (demo()) { refresh(); return; }
      controls.disabled = busy = true;
      refresh();
      try {
        const payload = isImage ? { image: image.url } : { prompt: source };
        const { modelUrl, thumbnailUrl } = await window.studioProviders[mode.value](key.value.trim(), payload);
        if (!/^https:\/\//i.test(modelUrl)) throw new Error('Missing model URL');
        assets.querySelector('a').href = modelUrl;
        assets.hidden = false;
        if (/^https:\/\//i.test(thumbnailUrl)) viewer.setAttribute('poster', thumbnailUrl);
        viewer.setAttribute('src', modelUrl);
        viewer.hidden = false;
        const notice = assets.querySelector('small');
        notice.hidden = true;
        const fallback = () => {
          viewer.hidden = true;
          notice.hidden = false;
          notice.textContent = lang('无法预览此格式，可下载后查看。', 'Preview unavailable. Download the model to inspect it.');
        };
        viewer.onerror = fallback;
        loadScript('https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js', 'module').catch(fallback);
      } catch (_) {
        reset(['服务未返回可用模型，请检查密钥、网络及服务端任务状态。', 'No model returned. Check your key, network and job status with the provider.']);
      } finally {
        controls.disabled = busy = false;
        refresh();
      }
    };
    updateLanguage();
    setupSamples(panel);
  }
// External presets load only after an explicit selection. Dispose the WebGL
  // context on close or tab switch so hidden samples do not compete with the demo.
  function setupSamples(panel) {
    const viewer = panel.querySelector('.maker-viewer');
    const notice = viewer.querySelector('span');
    const hint = viewer.nextElementSibling;
    let dispose;
    let generation = 0;
    function close() {
      generation++;
      dispose?.();
      dispose = null;
      viewer.hidden = hint.hidden = true;
    }
    viewer.querySelector('button').onclick = close;
    new MutationObserver(() => { if (panel.hidden) close(); }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    panel.querySelectorAll('[data-scene]').forEach(button => {
      button.onclick = async () => {
        close();
        const current = generation;
        const url = button.dataset.scene;
        viewer.hidden = notice.hidden = false;
        notice.textContent = lang('正在加载示例…', 'Loading sample…');
        function fail() {
          if (current !== generation) return;
          close();
          viewer.hidden = notice.hidden = false;
          notice.textContent = lang('无法加载示例，请检查网络和 WebGL 支持。', 'Sample unavailable. Check your connection and WebGL support.');
        }
        try {
          await loadScript('https://cdn.jsdelivr.net/npm/playcanvas@2.18.1/build/playcanvas.min.js');
          if (current !== generation) return;
          const pc = window.pc;
          const canvas = document.createElement('canvas');
          canvas.tabIndex = 0;
          canvas.setAttribute('aria-label', button.textContent);
          viewer.prepend(canvas);
          dispose = () => canvas.remove();
          const app = new pc.Application(canvas, { graphicsDeviceOptions: { antialias: false } });
          const resize = new ResizeObserver(() => app.resizeCanvas(canvas.clientWidth, canvas.clientHeight));
          resize.observe(canvas);
          dispose = () => { resize.disconnect(); app.destroy(); canvas.remove(); };
          app.setCanvasResolution(pc.RESOLUTION_AUTO);
          app.start();
          const camera = new pc.Entity('Camera');
          camera.addComponent('camera', { clearColor: new pc.Color(.08, .10, .14) });
          app.root.addChild(camera);
          const splat = url.endsWith('.sog');
          const asset = new pc.Asset('sample', splat ? 'gsplat' : 'container', { url });
          asset.on('error', fail);
          asset.ready(() => {
            if (current !== generation) return;
            try {
              if (splat) {
                const entity = new pc.Entity('Splat');
                entity.addComponent('gsplat', { asset });
                app.root.addChild(entity);
              } else {
                const light = new pc.Entity('Directional light');
                light.addComponent('light', { type: 'directional' });
                light.setEulerAngles(45, 30, 0);
                app.root.addChild(light);
                app.scene.ambientLight = new pc.Color(.45, .45, .50);
                app.root.addChild(asset.resource.instantiateRenderEntity());
              }
              notice.hidden = true;
              hint.hidden = false;
            } catch (_) { fail(); }
          });
          app.assets.add(asset);
          app.assets.load(asset);
          let angle = 0, elevation = .2, distance = splat ? 3 : 4;
          const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
          const zoom = by => { distance = clamp(distance + by, .5, 20); };
          const points = new Map();
          const separation = () => {
            const [a,b] = [...points.values()];
            return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          };
          canvas.onpointerdown = e => {
            canvas.setPointerCapture(e.pointerId);
            points.set(e.pointerId, e);
          };
          canvas.onpointermove = e => {
            const last = points.get(e.pointerId);
            if (!last) return;
            const before = points.size === 2 && separation();
            points.set(e.pointerId, e);
            if (points.size === 2) zoom((before - separation()) * .01);
            else {
              angle -= (e.clientX - last.clientX) * .008;
              elevation += (e.clientY - last.clientY) * .008;
            }
          };
          canvas.onlostpointercapture = e => points.delete(e.pointerId);
          canvas.onwheel = e => { e.preventDefault(); zoom(e.deltaY * .005); };
          canvas.onkeydown = e => {
            if (e.key === 'ArrowLeft') angle += .1;
            else if (e.key === 'ArrowRight') angle -= .1;
            else if (e.key === 'ArrowUp') elevation += .1;
            else if (e.key === 'ArrowDown') elevation -= .1;
            else if (e.key === '+') zoom(-.2);
            else if (e.key === '-') zoom(.2);
            else return;
            e.preventDefault();
          };
          app.on('update', () => {
            elevation = clamp(elevation, -1.4, 1.4);
            const radius = distance * Math.cos(elevation);
            const center = splat ? .5 : 1;
            camera.setPosition(radius * Math.sin(angle), center + distance * Math.sin(elevation), radius * Math.cos(angle));
            camera.lookAt(0, center, 0);
          });
        } catch (_) { fail(); }
      };
    });
  }

  setup(document.getElementById('text2word'), false);
  setup(document.getElementById('img2gs'), true);
})();
