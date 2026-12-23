<template>
  <div class="dashboard">
    <header class="overview">
      <canvas ref="illustration" width="1080" height="520" aria-hidden="true" />
      <div class="overview-copy">
        <div class="eyebrow">3D Gaussian Splatting</div>
        <h1>{{ t('dashboard.title') }}</h1>
        <p>{{ t('dashboard.subtitle') }}</p>
        <div class="primary-actions">
          <router-link to="/render" class="primary">
            {{ t('dashboard.renderScene') }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
          </router-link>
          <router-link to="/pipeline">{{ t('dashboard.video') }}</router-link>
        </div>
      </div>
    </header>
    <section>
      <h2>{{ t('dashboard.quickActions') }}</h2>
      <div class="action-grid">
        <component
          v-for="link in shortcuts"
          :key="link.title"
          :is="link.to ? RouterLink : 'a'"
          v-bind="link.to ? { to: link.to } : { href: link.url, target: '_blank', rel: 'noopener noreferrer' }"
          class="shortcut"
        >
          <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="link.icon"/></svg>
          <span class="action-label">{{ link.title }}</span>
          <span class="action-hint">{{ link.description }}</span>
          <svg class="action-arrow" viewBox="0 0 24 24" aria-hidden="true">
            <path :d="link.url ? 'M5 19 19 5M6 5h13v13' : 'm9 6 6 6-6 6'"/>
          </svg>
        </component>
      </div>
    </section>
    <section>
      <div class="section-header">
        <h2>{{ t('dashboard.services') }}</h2>
        <button class="refresh" :disabled="refreshing" @click="refresh(true)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10a8 8 0 1 0-1 7m1-13v6h-6"/></svg>
          {{ t(refreshing ? 'dashboard.checking' : 'dashboard.retry') }}
        </button>
      </div>
      <div class="services">
        <div v-for="service in services" :key="service.title" class="service">
          <div>
            <h3>{{ t('dashboard.' + service.title) }}</h3>
            <p>{{ t('dashboard.' + service.desc) }} <span class="port">:{{ service.port }}</span></p>
          </div>
          <span class="service-state" :class="{ ready: service.ready, offline: service.ready === false }" role="status">
            {{ t('dashboard.' + (service.ready === null ? 'checking' : service.ready ? service.ok : service.down)) }}
          </span>
          <button v-if="service.title === 'mcpServer' && !mcpConnected" class="connect" @click="connectMcp" :disabled="connecting">
            {{ t(connecting ? 'dashboard.taskStatus.connecting' : 'dashboard.connect') }}
          </button>
        </div>
      </div>
    </section>
    <section v-if="tasks.length">
      <h2>{{ t('dashboard.recentRenders') }}</h2>
      <div class="task-list">
        <div v-for="task in tasks" :key="task.id" class="task-row" :class="task.status">
          <span class="task-id" :title="task.id">{{ task.id.slice(0, 8) }}</span>
          <span>{{ t('dashboard.taskStatus.' + task.status) }}</span>
          <progress :aria-label="task.id" max="100" :value="task.progress || 0"/>
          <span>{{ task.outputType }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, onMounted, onUnmounted, type Ref } from 'vue';
import { RouterLink } from 'vue-router';
import * as api from '../composables/useApi';
import { useI18n } from '../composables/useI18n';
import catalog from '../../../../data/catalog-stats.json';
import text2wordUrl from '../../../../Text2Word/index.html?url';

const { t, locale } = useI18n();
const mcpConnected = inject<Readonly<Ref<boolean | null>>>('mcpConnected')!;
const connecting = inject<Readonly<Ref<boolean>>>('mcpConnecting')!;
const connectMcp = inject<() => Promise<void>>('connectMcp')!;
const refreshMcp = inject<() => Promise<void>>('refreshMcp')!;
const bridgeOk = ref<boolean | null>(null);
const toonflowOk = ref<boolean | null>(null);
const tasks = ref<api.RenderTaskInfo[]>([]);
const refreshing = ref(false);
const illustration = ref<HTMLCanvasElement>();
let refreshTimer: ReturnType<typeof setInterval>;
const docs = import.meta.env.DEV ? '/docs/' : 'https://jaccen.github.io/Awesome-Gaussian-Skills/';

const shortcuts = computed(() => [
  {
    to: '/projects', title: t('dashboard.browseProjects'), description: t('dashboard.projectHint'),
    icon: 'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
  },
  {
    to: '/mcp', title: t('dashboard.mcpTools'), description: t('dashboard.toolsHint'),
    icon: 'M3 7h5m5 0h8M3 17h10m5 0h3M8 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  },
  {
    url: text2wordUrl, title: 'Text2Word', description: t('dashboard.textHint'),
    icon: 'M4 8V4h16v4M12 4v16M8 20h8',
  },
  {
    url: docs + 'methods.html?lang=' + locale.value, title: t('dashboard.methodsDb'),
    description: t('dashboard.methodsDesc').replace('{methods}', catalog.methods.toLocaleString('en')).replace('{categories}', String(catalog.categories)),
    icon: 'M3 4h5v16H3ZM11 4v16m3-15 4-1 4 15-4 1Z',
  },
]);

const services = computed(() => [
  { title: 'mcpServer', desc: 'mcpDesc', port: 9842, ready: mcpConnected.value, ok: 'connected', down: 'offline' },
  { title: 'bridgeServer', desc: 'bridgeDesc', port: 10590, ready: bridgeOk.value, ok: 'running', down: 'offline' },
  { title: 'toonflowEngine', desc: 'toonflowDesc', port: 10588, ready: toonflowOk.value, ok: 'connected', down: 'notDetected' },
]);

async function refresh(manual = false) {
  if (refreshing.value) return;
  refreshing.value = true;
  const [health, toonflow, renders] = await Promise.allSettled([
    api.getHealth(),
    fetch('/api/toonflow/health').then(async response => response.ok && (await response.json()).connected === true),
    api.listTasks(),
    manual && refreshMcp(),
  ]);
  bridgeOk.value = health.status === 'fulfilled' && health.value.status === 'ok';
  toonflowOk.value = toonflow.status === 'fulfilled' && toonflow.value;
  // The bridge returns render tasks in insertion order.
  tasks.value = renders.status === 'fulfilled' ? (renders.value.tasks || []).slice(-5).reverse() : [];
  refreshing.value = false;
}

// Project a trefoil of translucent splats once, without loading a 3D engine.
function drawSplats() {
  const ctx = illustration.value?.getContext('2d');
  if (!ctx) return;
  ctx.translate(540, 260);
  for (let i = 0; i < 12000; i++) {
    const t = i * 2.399963;
    const a = i * 1.19037;
    const r = 57 * Math.sqrt(i / 12000);
    const z = Math.sin(3 * t);
    const x = 131 * (Math.sin(t) + 2 * Math.sin(2 * t));
    const y = 70 * (Math.cos(t) - 2 * Math.cos(2 * t));
    ctx.fillStyle = 'hsla(' + (218 + 14 * z + 12 * Math.cos(a)) + ',95%,' + (69 + 16 * Math.sin(a)) + '%,.7)';
    ctx.beginPath();
    ctx.ellipse(x + r * Math.cos(a), y + r * Math.sin(a), 3.8 + 1.8 * z, 1.8 + z, a, 0, Math.PI * 2);
    ctx.fill();
  }
}

onMounted(() => {
  drawSplats();
  refresh();
  refreshTimer = setInterval(refresh, 10000);
});
onUnmounted(() => clearInterval(refreshTimer));
</script>

<style scoped>
.dashboard { width: min(100%, 1110px); margin: 0 auto; }
.overview { padding: clamp(26px, 4vw, 48px) 0; position: relative; isolation: isolate; }
.overview-copy { max-width: 56%; }
.overview canvas { position: absolute; top: 0; right: 0; width: 47%; height: 100%; object-fit: contain; pointer-events: none; z-index: -1; }
.eyebrow { color: var(--accent); font: 600 11px/1.5 Inter, sans-serif; letter-spacing: .15em; text-transform: uppercase; }
h1 { margin: 10px 0; line-height: 1.2; font-size: clamp(32px, 4.1vw, 48px); letter-spacing: -.04em; font-weight: 650; }
.overview p { color: var(--muted); font-size: 15px; line-height: 1.7; max-width: 47ch; }
.primary-actions { display: flex; gap: 12px; margin-top: 26px; flex-wrap: wrap; }
.primary-actions a, button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: var(--panel); border: 1px solid var(--line); color: var(--ink); font: inherit; font-weight: 550; border-radius: 9px; min-height: 44px; padding: 0 18px; transition: background .16s, border-color .16s; }
.primary-actions a:hover, button:not(:disabled):hover { background: #1c293e; border-color: #425672; }
.primary-actions .primary { color: white; background: var(--blue); border-color: var(--blue); }
.primary-actions .primary:hover { background: #456eee; border-color: #456eee; }
svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
section { margin-top: 28px; }
h2 { margin-bottom: 16px; font-size: 18px; font-weight: 620; letter-spacing: -.02em; }
.action-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 14px; }
.shortcut { display: grid; grid-template-columns: 1fr auto; padding: 21px 22px; background: var(--panel); border: 1px solid var(--line); border-radius: 13px; transition: border-color .18s, background .18s; }
.shortcut:hover { border-color: #4568aa; background: #172237; }
.action-icon { width: 23px; height: 23px; color: var(--accent); }
.action-arrow { grid-area: 1/2; width: 16px; color: var(--muted); }
.action-label { font-size: 16px; font-weight: 600; margin: 18px 0 3px; grid-column: span 2; }
.action-hint { color: var(--muted); font-size: 13px; grid-column: span 2; }
.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.section-header h2 { margin: 0; }
.refresh, .connect { min-height: 36px; gap: 6px; font-size: 13px; border-radius: 8px; padding: 0 12px; }
.refresh { color: var(--muted); border-color: transparent; background: transparent; }
.refresh svg { width: 16px; }
.connect { color: var(--accent); }
.services, .task-list { border-block: 1px solid var(--line); }
.service { display: flex; align-items: center; gap: 18px; padding: 16px 0; }
.service + .service, .task-row + .task-row { border-top: 1px solid var(--line); }
.service > div { flex: 1; display: grid; grid-template-columns: minmax(160px, 33%) 1fr; gap: 12px; align-items: baseline; }
.service h3 { font-size: 14px; font-weight: 530; }
.service p, .task-id { font-size: 13px; color: var(--muted); }
.port { margin-left: .5em; color: #91a1b9; }
.port, .task-id { font-family: Consolas, monospace; }
.service-state { display: inline-flex; gap: 8px; align-items: center; font-size: 13px; color: var(--muted); }
.service-state::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.service-state.ready { color: var(--good); }
.service-state.offline::before { color: var(--warning); }
.task-row { display: grid; grid-template-columns: 96px 130px 1fr 66px; align-items: center; gap: 14px; padding: 12px 0; font-size: 13px; }
.task-row span:last-child { text-align: right; color: var(--muted); }
.task-row progress { width: 100%; height: 8px; accent-color: var(--accent); }
.task-row.completed { color: var(--good); }
.task-row.failed { color: var(--warning); }
@media (max-width: 960px) {
  .shortcut { padding: 16px; }
  .action-grid { gap: 10px; }
}
@media (max-width: 810px) {
  .action-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .primary-actions a { padding: 0 12px; font-size: 13px; }
  .overview { padding-block: 18px; }
  .service > div { display: block; }
  .service p { margin-top: 3px; }
}
@media (max-width: 640px) {
  .overview-copy { max-width: none; }
  .overview canvas { right: -12px; width: 32%; height: 76px; }
  .overview h1 { max-width: 70%; font-size: 29px; }
  .overview p { font-size: 14px; margin-top: 16px; }
  .primary-actions { margin-top: 18px; gap: 8px; }
  .action-label { font-size: 15px; margin-top: 10px; }
  .action-hint { font-size: 12px; }
  .service { gap: 10px; flex-wrap: wrap; }
  .service p, .service-state { font-size: 12px; }
  .connect { min-height: 40px; }
  .task-row { grid-template-columns: 1fr auto 56px; gap: 5px; }
  .task-row progress { grid-area: 2/1/3/-1; }
}
@media (max-width: 420px) {
  .primary-actions a { flex: 1; gap: 4px; padding: 0 6px; font-size: 12px; }
  .primary-actions svg { width: 14px; }
  .shortcut { padding: 13px; }
  .service > div { flex-basis: 44%; }
}
</style>
