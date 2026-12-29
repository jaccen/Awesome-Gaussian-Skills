(() => {
  const repo = 'https://github.com/jaccen/Awesome-Gaussian-Skills';
  const paper = 'https://arxiv.org/html/2610.05289v2#S5.T4';
  const $ = id => document.getElementById(id);
  const label = (zh, en) => window.AGS_LANG === 'en' ? en : zh;
  const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const external = icon('M6 18 18 6M6 6h12v12');
  const copy = icon('M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5q0-2-2-2H5q-2 0-2 2v8q0 2 2 2');
  const check = icon('m4 12 5 5L20 6');

  // Pack membership mirrors .claude-plugin/marketplace.json.
  const packs = {
    research: ['论文与实验', 'Research'],
    engineering: ['工程与调试', 'Engineering'],
    domain: ['空间与应用', 'Applications']
  };
  const skills = [
    {
      id: '3dgs-paper-reader', pack: 'research', name: ['论文精读', 'Paper reader'],
      icon: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
      desc: ['从论文中提取方法、实验结果和适用边界。', 'Extract the method, results and limitations from a paper.'],
      source: paper,
      prompt: ['精读 Mobile-4DGS 的表 IV 和实验设置。作者如何测量动态场景帧率？哪些结论不能直接推广到手机网页？', 'Read Table IV and the experimental setup in Mobile-4DGS. How did the authors measure dynamic scene FPS? Which findings may not carry over to a mobile browser?']
    },
    {
      id: '3dgs-method-compare', pack: 'research', name: ['方法对比', 'Method comparison'],
      icon: 'M3 20h18M5 16V8h5v8m4 0V4h5v12',
      desc: ['对照不同方法的表示、训练成本和评测条件。', 'Compare representations, training costs and evaluation settings.'],
      source: paper,
      prompt: ['依据 Mobile-4DGS 表 IV，对比三种方法在 N3DV 上的 SSIM、存储和帧率。请标明设备和离屏测试条件，解释画质与速度的取舍。', 'Use Table IV in Mobile-4DGS to compare all three methods on N3DV by SSIM, storage and FPS. Specify the device and offscreen setup, then explain the quality and speed trade-off.']
    },
    {
      id: '3dgs-experiment-planner', pack: 'research', name: ['实验规划', 'Experiment planner'],
      icon: 'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
      desc: ['为研究问题选择基线、数据集和消融实验。', 'Choose baselines, datasets and ablations for a research question.'],
      prompt: ['我想检验高斯剪枝对细线结构的影响。请在单卡 24 GB 的预算内设计基线、指标和最小消融实验。', 'Design a minimal ablation to test how Gaussian pruning affects fine lines. Pick baselines and metrics for one 24 GB GPU.']
    },
    {
      id: 'cg-paper-writing', pack: 'research', name: ['图形学论文写作', 'Graphics paper writing'],
      icon: 'M5 4h7M5 9h4M5 20h14M9 16l1-4 8-8a2 2 0 0 1 3 3l-8 8-4 1Zm7-10 3 3',
      desc: ['整理文章结构，核对摘要主张和实验依据。', 'Outline a paper and check abstract claims against the experiments.'],
      prompt: ['请对照我的结果表审阅摘要。逐条指出缺乏证据的主张，再给出保留适用条件的改写。', 'Check the abstract against my results table. Flag unsupported claims and rewrite them with the relevant conditions.']
    },
    {
      id: 'cg-chinesepaper-writting', pack: 'research', name: ['中文论文写作', 'Chinese manuscripts'],
      icon: 'M3 5h18v10H3zM12 2v20',
      desc: ['对照实验记录修改中文论文，核对论断的适用范围。', 'Revise Chinese manuscripts and check claims against experimental records.'],
      prompt: ['请根据实验表修改中文摘要，保留测试条件并标出缺少依据的结论。', 'Revise my Chinese abstract using the results table. Keep test conditions and flag unsupported conclusions.']
    },
    {
      id: 'cg-englishpaper-writting', pack: 'research', name: ['英文论文写作', 'English manuscripts'],
      icon: 'M3 20 10 4h4l7 16M6 14h12',
      desc: ['从中英文材料起草英文论文，明确贡献与局限。', 'Draft English papers from Chinese or English notes and explain contributions and limits.'],
      prompt: ['请把我的研究笔记改成英文引言，区分已有成果、本研究贡献和待验证假设。', 'Draft an English introduction from my notes. Separate prior work, contributions and open hypotheses.']
    },
    {
      id: 'research-expert-team', pack: 'research', name: ['科研评审', 'Research review'],
      icon: 'M3 6h12v10H8l-5 4V6Zm15 3h3v11l-5-2M7 10h4m-4 3h2',
      desc: ['从选题、实验与审稿视角找出论证缺口。', 'Find gaps in a proposal, experiment or manuscript before review.'],
      prompt: ['请从作者和审稿人两个视角评估我的 3DGS 选题，找出最接近的工作和一个能推翻核心假设的实验。', 'Evaluate my 3DGS proposal as both author and reviewer. Identify the closest work and a test that could falsify the main hypothesis.']
    },
    {
      id: '3dgs-training-debugger', pack: 'engineering', name: ['训练排障', 'Training debugger'],
      icon: 'M2 12h5l3-9 4 18 3-9h5',
      desc: ['根据日志排查显存溢出、NaN 和漂浮伪影。', 'Trace out-of-memory errors, NaNs and floating artifacts.'],
      prompt: ['训练在第一次增密后 OOM。请根据日志和显存曲线列出可能原因，并说明每次只改一个变量时如何验证。', 'Training ran out of memory after the first densification pass. Use the logs and VRAM trace to rank causes and test one variable at a time.']
    },
    {
      id: '3dgs-code-reviewer', pack: 'engineering', name: ['代码审查', 'Code review'],
      icon: 'M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18',
      desc: ['检查光栅化、CUDA 内核和训练循环中的错误。', 'Check rasterization, CUDA kernels and training loops for errors.'],
      prompt: ['检查这段光栅化代码中的透明度累积和提前终止条件。请标明有风险的行，并给出最小回归测试。', 'Review this rasterizer for alpha accumulation and early termination errors. Point to the relevant lines and give a minimal regression test.']
    },
    {
      id: '3dgs-compression-deploy', pack: 'engineering', name: ['压缩与部署', 'Compression and deployment'],
      icon: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
      desc: ['按设备预算权衡剪枝、量化和渐进加载。', 'Weigh pruning, quantization and streaming against device limits.'],
      source: paper,
      prompt: ['参考 Mobile-4DGS 表 IV，为我的手机网页设计验证方案。区分作者在 N3DV 上的离屏帧率和网页实测值，说明如何测量首屏时间、持续帧率与画质。', 'Use Table IV in Mobile-4DGS to plan a mobile web test. Separate reported offscreen FPS on N3DV from browser measurements. Include time to first render, sustained FPS and image quality.']
    },
    {
      id: '3dgs-engineering-guide', pack: 'engineering', name: ['工程实施', 'Engineering guide'],
      icon: 'M4 5h16v14H4zM4 10h16M9 10v9',
      desc: ['规划现场采集、重建、交付与验收流程。', 'Plan capture, reconstruction, delivery and acceptance checks.'],
      prompt: ['为室内展厅规划从现场采集到网页展示的流程，列出每一步的输入、工具、验收指标和返工条件。', 'Plan a gallery tour from capture to web delivery. List inputs, tools, acceptance criteria and reasons to repeat each step.']
    },
    {
      id: '3dgs-visualizer', pack: 'engineering', name: ['结果可视化', 'Research visualization'],
      icon: 'M3 3v18h18M6 14l5-5 4 3 5-7M16 5h4v4',
      desc: ['把实验数据整理成对比图、表格和时间线。', 'Turn experiment results into comparison plots, tables and timelines.'],
      prompt: ['使用这份 CSV 绘制 PSNR 与模型体积的散点图，按方法标注，分别展示各场景，并注明缺失值。', 'Plot PSNR against model size from this CSV. Label methods, separate scenes and flag missing values.']
    },
    {
      id: 'cad-mesh-3dgs', pack: 'domain', name: ['CAD 与网格转换', 'CAD and mesh conversion'],
      icon: 'M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5m-9 5v10',
      desc: ['选择 CAD、网格和高斯场景之间的转换路径。', 'Choose conversion paths between CAD, meshes and Gaussian scenes.'],
      prompt: ['我有一个带孔的机械零件网格。如何保留尺寸和孔位生成 3DGS 展示模型？请说明转换损失与验证方法。', 'How can I preserve dimensions and hole placement when turning a mechanical mesh into a 3DGS preview? Describe losses and checks.']
    },
    {
      id: 'nerf-to-3dgs-migrator', pack: 'domain', name: ['NeRF 迁移', 'NeRF migration'],
      icon: 'M3 7h17m-5-5 5 5-5 5m6 5H4m5-5-5 5 5 5',
      desc: ['分析 NeRF 组件，规划向 3DGS 迁移的步骤。', 'Map NeRF components to a step-by-step 3DGS migration plan.'],
      prompt: ['我的 NeRF 使用形变场和外观编码。改成 3DGS 时哪些模块可以保留？请给出替代方案和验证顺序。', 'My NeRF uses a deformation field and appearance codes. What can I keep in 3DGS? Suggest replacements and a validation sequence.']
    },
    {
      id: '3dgs-mcp-renderer', pack: 'domain', name: ['MCP 渲染', 'MCP rendering'],
      icon: 'M3 4h18v13H3zM8 21h8m-4 0v-4m-2-4V8l5 2.5-5 2.5Z',
      desc: ['通过 MCP 服务控制相机、加载场景和渲染。', 'Use an MCP server to load scenes, position cameras and render frames.'],
      prompt: ['检查可用的 MCP 渲染工具，列出加载本地 PLY、设置相机和渲染一帧的调用顺序与必需参数。', 'Check the available MCP rendering tools. List the calls and parameters to load a local PLY, set the camera and render a frame.']
    },
    {
      id: '3dgs-spatial-agent', pack: 'domain', name: ['空间场景分析', 'Spatial reasoning'],
      icon: 'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
      desc: ['分析场景中的物体关系与可提取的几何参数。', 'Identify spatial relationships and recoverable geometric parameters.'],
      prompt: ['根据这组室内场景视图，列出桌椅的相对位置、遮挡关系，以及还需要哪些视角才能判断实际尺寸。', 'From these indoor views, identify relative positions and occlusions of the furniture. Which extra views would help estimate dimensions?']
    },
    {
      id: '3dgs-articulated-reasoner', pack: 'domain', name: ['关节结构推理', 'Articulated objects'],
      icon: 'M7 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm8-11a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm8 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 14l4-5m4 0 4 5',
      desc: ['推断可动部件的关节类型、运动轴和约束。', 'Infer joint types, motion axes and constraints for moving parts.'],
      prompt: ['根据柜门开合前后的视图，推断铰链轴和活动范围。列出支持判断的观察，并说明如何在数字孪生中验证。', 'Infer the hinge axis and range from views of a cabinet door before and after opening. List supporting observations and checks for a digital twin.']
    },
    {
      id: 'ontology', pack: 'domain', name: ['场景图与本体', 'Scene graphs and ontologies'],
      icon: 'M9 3h6v6H9zM2 16h6v5H2zM16 16h6v5h-6zM12 9v3H5v4m7-4h7v4',
      desc: ['将物体、属性和位置关系组织成可查询的图。', 'Organize objects, properties and spatial relations into a queryable graph.'],
      prompt: ['为这间厨房建立场景图，定义支撑、容纳和邻接关系，并写出查询杯子所在位置的示例。', 'Build a graph of this kitchen with support, containment and adjacency relations. Show how to query the location of a cup.']
    },
    {
      id: 'super-agent', pack: 'domain', name: ['多智能体协作', 'Agent orchestration'],
      icon: 'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm14 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 6l8 5m0 2-8 5',
      desc: ['设计智能体分工、任务交接与失败恢复流程。', 'Define agent roles, handoffs and recovery steps for failed tasks.'],
      prompt: ['把论文检索、方法对比和实验规划分给三个智能体。请定义交接格式、证据检查和检索失败时的处理方法。', 'Assign literature search, method comparison and experiment planning to three agents. Define handoffs, evidence checks and recovery when search fails.']
    },
    {
      id: 'patent-software-ip', pack: 'domain', name: ['专利与软著材料', 'Patent and software documents'],
      icon: 'M5 2h9l5 5v15H5V2Zm9 0v6h5M9 12h6m-6 5h4',
      desc: ['根据项目文档整理技术交底书与软著材料。', 'Draft invention disclosures and software descriptions from project files.'],
      prompt: ['依据我的重建工具文档，整理软件功能、模块和运行环境。请标明每项的来源和待补充信息。', 'From my reconstruction tool documentation, summarize features, modules and runtime requirements. Cite each source and flag missing details.']
    }
  ];

  const topics = [
    ['Mobile-4DGS', '移动端动态渲染', 'Dynamic scenes on mobile'],
    ['Z-Order GS', '三维空间排序', 'Spatial ordering'],
    ['AGSR', '高斯超分辨率', 'Gaussian super-resolution'],
    ['BlitzGS', '城市级分布式重建', 'Distributed city reconstruction'],
    ['Real2Sim', '物理仿真与动态场景', 'Physics and dynamic scenes'],
    ['GuardMarkGS', '水印与版权追踪', 'Watermarks and ownership'],
    ['RoSplat', '前馈式高斯重建', 'Feed-forward reconstruction'],
    ['SCOUP', '三维语言表示', '3D language features'],
    ['SparseOIT', '顺序无关的透明渲染', 'Order-independent transparency'],
    ['View-Dependent Splatting', '视角相关的溅射核', 'View-dependent kernels'],
    ['HeadsUp', '三维头部重建', '3D head reconstruction'],
    ['DéjàView', '推理计算量调节', 'Inference-time scaling']
  ];

  let activePack = 'all';
  const dialog = $('skillDialog');
  const search = $('skillSearch');
  const filters = $('skillFilters');
  const installMethod = $('installMethod');
  const installPlugin = $('installPlugin');
  const grid = $('skillsGrid');

  function filterSkills() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.pack === activePack);
    });
    for (const skill of skills) {
      const matches = (activePack === 'all' || skill.pack === activePack)
        && [skill.id, ...skill.name, ...skill.desc, ...skill.prompt].join(' ').toLowerCase().includes(query);
      $(skill.id).hidden = !matches;
      if (matches) count++;
    }
    $('skillsEmpty').hidden = count > 0;
    $('skillsCount').textContent = label(`找到 ${count} 项技能`, `Matching skills: ${count}`);
  }

  window.renderSkills = () => {
    const hint = label('搜索技能或关键词', 'Search skills or keywords');
    search.placeholder = hint;
    search.setAttribute('aria-label', hint);
    filters.setAttribute('aria-label', label('按任务筛选', 'Filter by task'));
    filters.innerHTML = Object.entries({ all: ['全部', 'All'], ...packs }).map(([pack, name]) => {
      const count = skills.filter(s => pack === 'all' || s.pack === pack).length;
      return `<button type="button" data-pack="${pack}">${label(...name)} <span>${count}</span></button>`;
    }).join('');

    grid.innerHTML = skills.map(skill => {
      const { id } = skill;
      const name = label(...skill.name);
      return `<article id="${id}">
        <h2><span class="skill-icon">${icon(skill.icon)}</span>${name}</h2>
        <p>${label(...skill.desc)}</p>
        <div class="skill-actions">
          <a href="#${id}" aria-haspopup="dialog" aria-label="${name} · ${label('示例提问', 'Example prompt')}">
            ${label('示例提问', 'Example prompt')} ${icon('M4 12h16m-6-6 6 6-6 6')}
          </a>
          <a class="skill-source" href="${repo}/blob/main/skills/${id}/SKILL.md"
             aria-label="${name} · SKILL.md" target="_blank" rel="noopener">SKILL.md ${external}</a>
        </div>
      </article>`;
    }).join('');
    filterSkills();
  };

  window.renderInstall = () => {
    const method = installMethod.value;
    const isPlugin = method === 'plugin';
    $('pluginChoice').hidden = !isPlugin;
    const pack = installPlugin.value || 'research';
    installPlugin.innerHTML = Object.entries(packs).map(([id, name]) =>
      `<option value="${id}">${label(...name)} · gaussian-${id}</option>`).join('');
    installPlugin.value = pack;

    const source = $('installSource');
    source.href = `${repo}/blob/main/${isPlugin ? '.claude-plugin/marketplace.json' : 'scripts/setup.sh'}`;
    source.innerHTML = `${isPlugin ? 'marketplace.json' : 'setup.sh'} ${external}`;
    $('installContext').textContent = isPlugin ? 'Claude Code' : 'Bash';
    $('installCode').textContent = isPlugin
      ? `/plugin marketplace add jaccen/Awesome-Gaussian-Skills\n/plugin install gaussian-${pack}@awesome-gaussian-skills`
      : `git clone ${repo}.git &&\nbash Awesome-Gaussian-Skills/scripts/setup.sh ${method}`;
    $('installNote').textContent = isPlugin
      ? label('在 Claude Code 中依次执行两条命令。已添加插件市场时，只需执行第二条。', 'Run each line separately in Claude Code. If you already added the marketplace, run only the second line.')
      : label('在项目目录中运行，脚本会复制全部技能至 ', 'Run from your project directory. The script copies all skills into ')
        + { claude: '~/.claude/skills/', openclaw: '~/.openclaw/skills/', cursor: '.cursor/rules/' }[method]
        + label('。如有同名文件，请先备份。', '. Back up files with matching names first.');
    const button = document.querySelector('[data-copy="installCode"]');
    button.disabled = false;
    button.innerHTML = `${copy} ${label('复制命令', 'Copy commands')}`;
  };

  window.renderTrends = () => {
    $('trendsGrid').innerHTML = topics.map(([method, zh, en]) =>
      `<a href="methods.html?lang=${AGS_LANG}&amp;q=${encodeURIComponent(method)}"><strong>${label(zh, en)}</strong>
        <span>${method}</span>${icon('M4 12h16m-6-6 6 6-6 6')}</a>`).join('');
  };

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-pack]');
    if (!button) return;
    activePack = button.dataset.pack;
    filterSkills();
  });
  search.addEventListener('input', filterSkills);
  $('skillsEmpty').querySelector('button').addEventListener('click', () => {
    activePack = 'all';
    search.value = '';
    filterSkills();
    search.focus();
  });
  installMethod.addEventListener('change', renderInstall);
  installPlugin.addEventListener('change', renderInstall);

  document.querySelector('.skills-page').addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button || button.disabled) return;
    const target = $(button.dataset.copy);
    const text = target ? target.textContent + (target.dataset.source || '') : agsShareURL('skills.html', [], location.hash).href;
    const initial = button.innerHTML;
    button.disabled = true;
    const ok = await window.agsCopy(text);
    if (!button.disabled) return;
    if (ok) {
      button.innerHTML = `${check} ${label('已复制', 'Copied')}`;
    } else if (target && !target.dataset.source) {
      window.getSelection().selectAllChildren(target);
      button.textContent = label('请手动复制', 'Copy manually');
    } else {
      window.prompt(label('请手动复制', 'Copy manually'), text);
    }
    setTimeout(() => {
      if (button.disabled) button.innerHTML = initial;
      button.disabled = false;
    }, 1800);
  });

  function openLinkedSkill() {
    const skill = skills.find(s => s.id === location.hash.slice(1));
    if (!skill) {
      dialog.close();
      return;
    }
    dialog.innerHTML = `
      <div class="skill-actions">
        <button type="button" data-copy="url" aria-live="polite">
          ${icon('M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2')}
          ${label('复制技能链接', 'Copy skill link')}
        </button>
        <button type="button" id="closeExample" aria-label="${label('关闭', 'Close')}">×</button>
      </div>
      <div class="skill-example">
        <a class="skill-id" href="${repo}/blob/main/skills/${skill.id}/SKILL.md" target="_blank" rel="noopener">${skill.id} ${external}</a>
        <h2 id="exampleTitle">${label(...skill.name)}</h2>
        <p>${label(...skill.desc)}</p>
        <div class="prompt">
          <h3>${label('示例提问', 'Example prompt')}</h3>
          <p id="examplePrompt" data-source="${skill.source ? ' ' + skill.source : ''}">${label(...skill.prompt)}</p>
          ${skill.source ? `<div class="example-links">
            <a href="${skill.source}" target="_blank" rel="noopener">${label('论文表 IV', 'Table IV')} ${external}</a>
            <a href="studio.html?lang=${AGS_LANG}#showcase">${label('动态高斯原理示意', 'Dynamic Gaussian illustration')} ${icon('M4 12h16m-6-6 6 6-6 6')}</a>
          </div>` : ''}
        </div>
        <div class="skill-actions">
          <button type="button" class="copy-prompt" data-copy="examplePrompt" aria-live="polite">${copy} ${label('复制示例', 'Copy prompt')}</button>
          <a href="#install" id="installPack">${label('安装此技能包', 'Install pack')} ${icon('M5 12h14m-6-6 6 6-6 6')}</a>
        </div>
      </div>`;
    $('installPack').onclick = () => {
      installMethod.value = 'plugin';
      installPlugin.value = skill.pack;
      renderInstall();
      dialog.close();
    };
    $('closeExample').onclick = closeExample;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function closeExample() {
    if (history.state?.skillDialog) history.back();
    else {
      const url = new URL(location.href);
      url.hash = '';
      history.replaceState(null, '', url);
      dialog.close();
    }
  }

  grid.addEventListener('click', event => {
    const link = event.target.closest('[aria-haspopup="dialog"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({ skillDialog: true }, '', link.hash);
    openLinkedSkill();
  });
  dialog.oncancel = event => { event.preventDefault(); closeExample(); };
  dialog.onclick = event => { if (event.target === dialog) closeExample(); };

  renderSkills();
  renderInstall();
  renderTrends();
  window.addEventListener('hashchange', openLinkedSkill);
  window.addEventListener('DOMContentLoaded', openLinkedSkill);
})();
