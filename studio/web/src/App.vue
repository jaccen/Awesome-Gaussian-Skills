<template>
  <div class="studio-layout">
    <a class="skip" href="#workspace">{{ t('nav.skip') }}</a>
    <header class="studio-header">
      <div class="top-nav">
        <router-link class="nav-brand" to="/">
          <img src="../../../docs/mark.svg" alt="" width="32" height="32">
          <span>SplatVerse <span>Studio</span></span>
        </router-link>
        <nav class="nav-links" :aria-label="t('nav.label')">
          <router-link v-for="item in navigation" :key="item.path" :to="item.path">
            {{ t('nav.' + item.label) }}
          </router-link>
        </nav>
        <div class="nav-right">
          <span class="nav-status" :class="{ online: mcpConnected }" role="status">
            {{ t(mcpConnected === null ? 'nav.checking' : mcpConnected ? 'nav.connected' : 'nav.offline') }}
          </span>
          <button class="lang-toggle" @click="toggleLocale" :aria-label="locale === 'zh' ? 'Switch to English' : '切换为中文'">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>
            </svg>
            {{ locale === 'zh' ? 'EN' : '中文' }}
          </button>
        </div>
      </div>
    </header>

    <main ref="main" class="main-content" id="workspace" tabindex="-1">
      <router-view />
    </main>

    <div class="toast-stack" aria-live="polite">
      <div v-for="toast in toasts" :key="toast.id" class="sse-toast" :class="[toast.type, { leaving: toast.leaving }]">
        <span>{{ toast.message }}</span>
        <button class="toast-close" :aria-label="t('nav.dismiss')" @click="dismissToast(toast.id)">&times;</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, readonly, provide, watch, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useSSE } from './composables/useSSE';
import { useI18n } from './composables/useI18n';
import * as api from './composables/useApi';

const { locale, t, toggleLocale } = useI18n();
const { latestEvent, connect } = useSSE();
const main = ref<HTMLElement>();
const route = useRoute();
const navigation = [
  { path: '/', label: 'dashboard' },
  { path: '/render', label: 'render' },
  { path: '/pipeline', label: 'pipeline' },
  { path: '/projects', label: 'projects' },
  { path: '/mcp', label: 'mcpTools' },
];

watch(() => route.path, () => {
  main.value?.scrollTo(0, 0);
  main.value?.focus({ preventScroll: true });
});

// Share one status poll with the dashboard. A failed connect can still return HTTP 200.
const mcpConnected = ref<boolean | null>(null);
const connecting = ref(false);
let statusPollTimer: ReturnType<typeof setInterval>;
let requestId = 0;
let checking = false;

async function checkMcpStatus() {
  if (connecting.value || checking) return;
  checking = true;
  const id = ++requestId;
  try {
    const status = await api.getMcpStatus();
    if (id === requestId) mcpConnected.value = status.connected === true;
  } catch {
    if (id === requestId) mcpConnected.value = false;
  } finally {
    checking = false;
  }
}

async function connectMcp() {
  if (connecting.value) return;
  ++requestId;
  connecting.value = true;
  try {
    mcpConnected.value = (await api.connectMcp()).connected === true;
  } catch {
    mcpConnected.value = false;
  } finally {
    connecting.value = false;
  }
  if (!mcpConnected.value) addToast('error', t('dashboard.connectError'), 7000);
}

provide('mcpConnected', readonly(mcpConnected));
provide('mcpConnecting', readonly(connecting));
provide('connectMcp', connectMcp);
provide('refreshMcp', checkMcpStatus);

// --- Toast system ---
interface Toast {
  id: number;
  type: string;
  message: string;
  leaving: boolean;
}

const toasts = ref<Toast[]>([]);
let toastSeq = 0;

function addToast(type: string, message: string, duration = 4000) {
  const id = ++toastSeq;
  toasts.value.push({ id, type, message, leaving: false });
  // Auto-dismiss after duration
  setTimeout(() => dismissToast(id), duration);
}

function dismissToast(id: number) {
  const target = toasts.value.find(item => item.id === id);
  if (!target) return;
  target.leaving = true;
  setTimeout(() => {
    toasts.value = toasts.value.filter(x => x.id !== id);
  }, 300);
}

// Watch SSE events and convert to toasts
let lastEventKey = '';
onMounted(() => {
  connect();
  checkMcpStatus();
  statusPollTimer = setInterval(checkMcpStatus, 5000);
});

onUnmounted(() => {
  clearInterval(statusPollTimer);
});

// React to latestEvent changes (watch-like)
watch(latestEvent, (evt) => {
  if (!evt) return;
  const key = `${evt.type}-${evt.timestamp}`;
  if (key === lastEventKey) return;
  lastEventKey = key;

  const data = evt.data || {};
  // P1修复：data 可能是对象，避免显示 [object Object]
  let message: string;
  if (typeof data === 'string') {
    message = data;
  } else if (data.status) {
    message = String(data.status);
  } else if (data.action) {
    message = String(data.action);
  } else if (data.source && data.stepName) {
    message = `${data.source}: ${data.stepName}`;
  } else if (data.source && data.message) {
    message = `${data.source}: ${data.message}`;
  } else {
    message = evt.type;
  }

  // Skip heartbeat and pure connect events
  if (evt.type === 'connected') return;
  if (message === 'heartbeat') return;

  addToast(evt.type, message.slice(0, 100));
});
</script>

<style>
@font-face {
  font-family: Inter;
  src: url('../../../docs/fonts/inter-latin.woff2') format('woff2');
  font-weight: 100 900;
  font-display: swap;
}
#app {
  --ink: #f2f5fc;
  --muted: #a4aec0;
  --line: #28313f;
  --panel: #121923;
  --accent: #87acff;
  --blue: #325ff2;
  --good: #65dbb7;
  --warning: #ffb884;
  --gutter: clamp(18px, 4vw, 48px);
  height: 100dvh;
  color-scheme: dark;
  color: var(--ink);
  background: #0b1018;
  font: 14px/1.5 Inter, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.studio-layout { height: 100%; display: flex; flex-direction: column; }
.studio-layout button { font-family: inherit; cursor: pointer; }
.studio-layout button:disabled { cursor: default; }
.studio-layout a { color: inherit; text-decoration: none; }
.studio-layout :is(a,button,input,select,textarea,summary):focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.skip { position: fixed; z-index: 10; top: -120px; left: 16px; padding: 8px 12px; background: var(--panel); }
.skip:focus { top: 8px; }
.studio-header { border-bottom: 1px solid var(--line); background: #0f151f; }
.top-nav, .nav-brand, .nav-links, .nav-right, .nav-status, .lang-toggle { display: flex; align-items: center; }
.top-nav { justify-content: space-between; gap: 22px; padding: 0 var(--gutter); max-width: 1480px; margin: auto; }
.nav-brand { gap: 10px; font-weight: 680; font-size: 17px; letter-spacing: -.035em; }
.nav-brand img { filter: brightness(1.45) saturate(.88); }
.nav-brand span span { color: var(--muted); font-weight: 480; }
.nav-links { gap: clamp(16px, 2.5vw, 38px); color: var(--muted); font-weight: 520; }
.nav-links a { position: relative; display: grid; align-items: center; min-height: 68px; transition: color .15s; }
.nav-links a:hover, .nav-links a[aria-current] { color: var(--ink); }
.nav-links a[aria-current]::after { content: ""; position: absolute; inset: auto 0 -1px; height: 3px; background: #537fff; }
.nav-right { gap: 16px; }
.nav-status { font-size: 12px; color: var(--muted); gap: 8px; }
.nav-status::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.nav-status.online::before { color: var(--good); }
.lang-toggle { gap: 7px; padding: 0 10px; min-height: 38px; border: 1px solid var(--line); border-radius: 9px; color: var(--ink); font-size: 13px; background: transparent; }
.lang-toggle svg { width: 17px; height: 17px; stroke: currentColor; stroke-width: 1.6; fill: none; }
.lang-toggle:hover { background: var(--panel); border-color: var(--muted); }
.main-content { flex: 1; min-height: 0; overflow: auto; padding: clamp(24px, 4vw, 46px) var(--gutter) 50px; outline: none; }
.toast-stack { position: fixed; bottom: 18px; right: 18px; max-width: min(360px, 100% - 36px); display: flex; flex-direction: column-reverse; gap: 8px; z-index: 1000; }
.sse-toast { display: flex; align-items: center; justify-content: space-between; padding: 6px 6px 6px 14px; gap: 10px; border: 1px solid var(--line); border-left: 3px solid var(--accent); border-radius: 10px; background: #1c2637; box-shadow: 0 8px 32px #05081455; overflow-wrap: anywhere; transition: opacity .2s; }
.sse-toast.leaving { opacity: 0; }
.sse-toast.error { border-left-color: #ff7d83; }
.sse-toast.batch_update { border-left-color: var(--good); }
.toast-close { flex: none; height: 36px; width: 36px; border: 0; background: none; font-size: 21px; color: var(--muted); }
.toast-close:hover { color: var(--ink); }

/* Shared form legibility and responsive behavior for the other workspaces. */
.main-content :is(.render-studio,.pipeline-view,.project-browser,.mcp-tools) :is(.panel-desc,.tool-desc,.hint,.subtitle,.empty-state,.call-desc,.config-provider-hint,.project-meta,.project-id,.sb-meta) { color: var(--muted); }
.main-content .pipeline-view { padding: 0; }
.main-content :is(.render-studio,.pipeline-view,.mcp-tools) :is(.btn-primary,.toggle-btn.active,.generate-btn,.save-config-btn) { background: var(--blue); border-color: var(--blue); }
@media (max-width: 940px) {
  .top-nav { flex-wrap: wrap; row-gap: 0; padding-top: 9px; }
  .nav-links { order: 3; width: 100%; justify-content: space-between; font-size: 13px; }
  .nav-links a { min-height: 48px; }
}
@media (max-width: 720px) {
  .top-nav { column-gap: 8px; }
  .nav-brand { font-size: 15px; gap: 6px; }
  .nav-brand img { width: 27px; height: 27px; }
  .nav-links { font-size: clamp(12px, 3.4vw, 14px); gap: 5px; }
  .nav-right { gap: 10px; }
  .nav-status { font-size: 11px; gap: 5px; }
  .lang-toggle { height: 40px; min-width: 42px; padding: 0 6px; justify-content: center; }
  .main-content :is(.render-studio,.pipeline-view,.mcp-tools,.project-browser) :is(.panel,.config-section,.input-section,.call-panel,.empty-state) { padding: 15px; }
  .main-content :is(.render-studio,.pipeline-view,.mcp-tools) :is(.form-row-inline,.panel-header,.renderer-controls,.config-toggle,.config-actions,.form-row,.toolbar,.toggle-row,.mpt-task-header,.config-group-header) { flex-wrap: wrap; }
  .main-content :is(.render-studio,.pipeline-view) :is(.form-group,.config-row,.form-row) { min-width: 0; flex-basis: 100%; }
  .main-content .pipeline-view .config-row { flex-direction: column; align-items: stretch; gap: 4px; }
  .main-content .pipeline-view .config-provider-hint { margin-left: 0; }
  .main-content .render-studio .coord-inputs input { min-width: 0; flex: 1; }
  .main-content .render-studio .scene-select { min-width: 0; }
  .main-content .render-studio .renderer-toggle { max-width: 100%; }
  .main-content .renderer-toggle .toggle-btn { padding: 6px 10px; white-space: normal; }
  .main-content :is(.render-studio,.pipeline-view,.mcp-tools,.project-browser) button { min-height: 42px; }
}
@media (max-width: 460px) {
  .lang-toggle svg { display: none; }
}
@media (max-width: 370px) {
  .nav-brand span span { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .studio-layout *, .studio-layout *::before, .studio-layout *::after { transition: none !important; animation: none !important; }
}
</style>
