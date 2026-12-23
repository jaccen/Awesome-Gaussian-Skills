(() => {
  const oldPages = {methods:'methods', text2word:'studio', img2gs:'studio', showcase:'studio', skills:'skills', install:'skills', trends:'skills'};
  const target = location.hash.slice(1).split('=')[0].toLowerCase();
  if (Object.hasOwn(oldPages,target)) {
    location.replace(oldPages[target] + '.html' + location.search + location.hash);
    return;
  }
  Object.assign(AGS_I18N.zh, {
    'cloud.label':'三维点云示意图。拖动或使用方向键旋转，按 Home 复位。',
    'cloud.reset':'重置视角和形态', 'home.search':'搜索方法、关键词或 arXiv ID',
    'home.go':'搜索方法库', 'home.share':'复制链接', 'home.shared':'已复制', 'home.manual':'复制项目链接'
  });
  Object.assign(AGS_I18N.en, {
    'cloud.label':'Illustrative 3D point cloud. Drag or use arrow keys to rotate, Home to reset.',
    'cloud.reset':'Reset view and shape', 'home.search':'Method or arXiv ID',
    'home.go':'Search methods', 'home.share':'Copy link', 'home.shared':'Copied', 'home.manual':'Copy the project link'
  });
  const share = document.getElementById('share');
  let timeout;
  share.addEventListener('click',async () => {
    const link = agsShareURL('').href;
    if (!await agsCopy(link)) return window.prompt(AGS_T('home.manual'),link);
    share.textContent = AGS_T('home.shared');
    clearTimeout(timeout);
    timeout = setTimeout(() => {share.textContent = AGS_T('home.share');},2200);
  });
})();
