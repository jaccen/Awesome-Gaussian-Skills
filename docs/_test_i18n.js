// Run from any working directory with node docs/_test_i18n.js.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const load = file => readFileSync(path.join(__dirname, file), 'utf8');

function loadSite(search, hash, stored) {
  const context = {
    URL, URLSearchParams,
    location: {search, hash},
    localStorage: {getItem: () => stored, setItem() {}},
    document: {addEventListener() {}}
  };
  context.window = context;
  vm.runInNewContext(load('app-common.js'), context);
  return context;
}

const site = loadSite('?lang=en&q=Mobile-4DGS&extra=no', '#m=Mobile-4DGS', 'zh');
assert.equal(site.AGS_LANG, 'en');
assert.equal(loadSite('', '#lang=en', 'zh').AGS_LANG, 'en');
assert.equal(loadSite('?lang=zh', '#install', 'en').AGS_LANG, 'zh');
assert.equal(loadSite('', '#img2gs', 'en').AGS_LANG, 'en');
assert.equal(loadSite('', '', null).AGS_LANG, 'zh');
assert.deepEqual(Object.keys(site.AGS_I18N.en).sort(), Object.keys(site.AGS_I18N.zh).sort());
const link = site.agsShareURL('methods.html', ['q'], site.location.hash);
assert.equal(link.href, 'https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=en&q=Mobile-4DGS#m=Mobile-4DGS');

const stats = JSON.parse(load('../data/catalog-stats.json'));
const home = load('index.html');
for (const value of [stats.methods, stats.skills, stats.categories]) {
  assert(home.includes('<b>' + value.toLocaleString('en-US') + '</b>'), 'Homepage count ' + value);
}
console.log('PASS: language selection, translation keys, public deep links and homepage counts');
