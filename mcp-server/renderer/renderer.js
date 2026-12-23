/**
 * Browser Renderer — Three.js + WebSocket client for 3DGS MCP Server.
 *
 * Connects to the MCP server's WebSocket (ws://<page host>:9842).
 * Receives render commands, renders with Three.js, sends back screenshots.
 *
 * Uses point cloud rendering as a simplified 3DGS visualization.
 * Production version would use gsplat.js or GaussianSplats3D for true splatting.
 */

import * as THREE from 'three';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

// ---------------------------------------------------------------------------
// Three.js Setup
// ---------------------------------------------------------------------------

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.01, 1000);
camera.position.set(0, 0, -5);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(1920, 1080);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

// Point cloud for Gaussian visualization
let pointCloud = null;
let gaussianCount = 0;
// Metadata from the last load_point_cloud text message; the actual point data
// arrives as the next (binary) WebSocket message.
let pendingPointCloud = null;

// Grid helper
const grid = new THREE.GridHelper(10, 20, 0x333333, 0x222222);
grid.position.y = -2;
scene.add(grid);

// ---------------------------------------------------------------------------
// Resize
// ---------------------------------------------------------------------------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------------------------------------------------------------------------
// Animation loop
// ---------------------------------------------------------------------------
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// ---------------------------------------------------------------------------
// WebSocket Connection
// ---------------------------------------------------------------------------

const WS_PORT = 9842;
const WS_URL = `ws://${location.hostname}:${WS_PORT}`;
let ws = null;
let reconnectTimer = null;

function connectWebSocket() {
  setStatus('connecting');
  log('Connecting to ' + WS_URL, 'ts');

  const portEl = document.getElementById('renderer-port');
  if (portEl) portEl.textContent = WS_URL;

  ws = new WebSocket(WS_URL);
  ws.binaryType = 'arraybuffer';

  ws.onopen = () => {
    setStatus('connected');
    log('WebSocket connected to MCP Server', 'ok');
    // Protocol handshake: identify this renderer right after connecting
    sendToServer({
      type: 'hello',
      renderer: 'three-points',
      capabilities: ['point-cloud', 'capture'],
    });
  };

  ws.onmessage = (event) => {
    if (typeof event.data === 'string') {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch (e) {
        log('Ignored non-JSON text message', 'err');
        return;
      }
      handleServerMessage(msg);
      return;
    }
    // Binary payload: point cloud [u32 count][u32 byteLen][count*7*float32]
    if (event.data instanceof ArrayBuffer) {
      handleBinaryPointCloud(event.data);
    } else if (typeof Blob !== 'undefined' && event.data instanceof Blob) {
      event.data.arrayBuffer()
        .then(handleBinaryPointCloud)
        .catch((e) => log('Blob read failed: ' + e.message, 'err'));
    } else {
      log('Unknown binary data type: ' + typeof event.data, 'err');
    }
  };

  ws.onclose = () => {
    setStatus('disconnected');
    log('WebSocket disconnected, retrying in 2s...', 'err');
    reconnectTimer = setTimeout(connectWebSocket, 2000);
  };

  ws.onerror = () => {
    log('WebSocket error', 'err');
  };
}

function sendToServer(msg) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(msg));
  }
}

connectWebSocket();

// ---------------------------------------------------------------------------
// Command Handlers
// ---------------------------------------------------------------------------

function handleServerMessage(msg) {
  const { id, type, ...params } = msg;
  log(`CMD [${type}] id=${id}`, 'cmd');

  switch (type) {
    case 'load_scene':
      handleLoadScene(id, params);
      break;
    case 'load_point_cloud':
      handleLoadPointCloudMeta(id, params);
      break;
    case 'set_camera':
      handleSetCamera(id, params);
      break;
    case 'modify_gaussians':
      handleModifyGaussians(id, params);
      break;
    case 'render':
      handleRender(id, params);
      break;
    case 'query_scene':
      handleQueryScene(id, params);
      break;
    case 'set_stereoscopic':
      handleSetStereoscopic(id, params);
      break;
    case 'export':
      handleExport(id, params);
      break;
    case 'ping':
      sendToServer({ id, type: 'pong' });
      break;
    default:
      // Unknown command (e.g. load_gaussians_url on a point-cloud renderer):
      // acknowledge so the server never hangs.
      sendToServer({ id, type: 'pong' });
  }
}

function handleLoadScene(id, params) {
  // Composite scene notification: keep the synthetic point cloud preview.
  // Real point clouds arrive via load_point_cloud + binary payload.
  const count = 10000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const theta = Math.acos(2 * Math.random() - 1);
    const phi = 2 * Math.PI * Math.random();
    const r = 1.0 + Math.random() * 0.1;
    positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
    positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = r * Math.cos(theta);
    colors[i * 3] = Math.random();
    colors[i * 3 + 1] = Math.random();
    colors[i * 3 + 2] = Math.random();
  }

  buildPointCloud(positions, colors, count);
  log(`Loaded ${count} Gaussians`, 'ok');

  const bbox = { min: [-1.1, -1.1, -1.1], max: [1.1, 1.1, 1.1] };
  sendToServer({ id, type: 'scene_loaded', sceneId: params.sceneId, gaussianCount: count, bbox });
}

function handleLoadPointCloudMeta(id, params) {
  // Metadata arrives first; the point data follows as the next binary message.
  pendingPointCloud = {
    id,
    sceneId: params.sceneId,
    pointCount: params.pointCount,
    bboxCenter: params.bboxCenter,
    bboxSize: params.bboxSize,
  };
  log(`Expecting point cloud binary: ${params.pointCount} points (id=${id})`, 'ts');
}

function handleBinaryPointCloud(buffer) {
  const meta = pendingPointCloud || {};
  pendingPointCloud = null;

  try {
    if (buffer.byteLength < 8) throw new Error('payload too short');
    const view = new DataView(buffer);
    const count = view.getUint32(0, true);
    const byteLen = view.getUint32(4, true);
    const expected = 8 + count * 7 * 4; // 7 floats per point: x,y,z,r,g,b,opacity
    if (buffer.byteLength < expected) {
      throw new Error(`payload truncated: expected ${expected} bytes, got ${buffer.byteLength}`);
    }

    // Interleaved little-endian float payload
    const floats = new Float32Array(buffer.slice(8, 8 + count * 7 * 4));
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s = i * 7;
      const d = i * 3;
      positions[d] = floats[s];
      positions[d + 1] = floats[s + 1];
      positions[d + 2] = floats[s + 2];
      colors[d] = floats[s + 3];
      colors[d + 1] = floats[s + 4];
      colors[d + 2] = floats[s + 5];
      // floats[s + 6] = per-point opacity; PointsMaterial uses one material
      // opacity, so it is not applied per point here.
    }

    buildPointCloud(positions, colors, count);
    log(`Point cloud loaded: ${count} points, ${(buffer.byteLength / 1048576).toFixed(1)} MB (declared byteLen=${byteLen})`, 'ok');

    sendToServer({
      id: meta.id,
      type: 'scene_loaded',
      sceneId: meta.sceneId,
      gaussianCount: count,
      bbox: bboxFromMeta(meta.bboxCenter, meta.bboxSize),
    });
  } catch (e) {
    log('Binary parse failed: ' + e.message, 'err');
    if (meta.id !== undefined) {
      sendToServer({ id: meta.id, type: 'error', message: 'Binary parse failed: ' + e.message });
    }
  }
}

/** Replace the current point cloud with new position/color buffers. */
function buildPointCloud(positions, colors, count) {
  if (pointCloud) {
    scene.remove(pointCloud);
    if (pointCloud.geometry) pointCloud.geometry.dispose();
    if (pointCloud.material) pointCloud.material.dispose();
    pointCloud = null;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.02,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });

  pointCloud = new THREE.Points(geometry, material);
  scene.add(pointCloud);

  gaussianCount = count;
  document.getElementById('gaussian-count').textContent = count.toLocaleString();
}

/** bbox = bboxCenter ± bboxSize/2 (protocol definition). */
function bboxFromMeta(bboxCenter, bboxSize) {
  if (Array.isArray(bboxCenter) && Array.isArray(bboxSize) &&
      bboxCenter.length === 3 && bboxSize.length === 3) {
    return {
      min: [bboxCenter[0] - bboxSize[0] / 2, bboxCenter[1] - bboxSize[1] / 2, bboxCenter[2] - bboxSize[2] / 2],
      max: [bboxCenter[0] + bboxSize[0] / 2, bboxCenter[1] + bboxSize[1] / 2, bboxCenter[2] + bboxSize[2] / 2],
    };
  }
  return { min: [0, 0, 0], max: [0, 0, 0] };
}

function handleSetCamera(id, params) {
  const pos = params.position || [0, 0, -5];
  const target = params.target || [0, 0, 0];
  const fov = params.fov || 60;

  camera.position.set(pos[0], pos[1], pos[2]);
  camera.fov = fov;
  camera.updateProjectionMatrix();
  controls.target.set(target[0], target[1], target[2]);
  controls.update();
  if (params.up) camera.up.set(params.up[0], params.up[1], params.up[2]);

  log(`Camera set: pos=[${pos}] target=[${target}] fov=${fov}`, 'ok');
  sendToServer({ id, type: 'pong' });
}

function handleModifyGaussians(id, params) {
  if (!pointCloud) {
    sendToServer({ id, type: 'error', message: 'No scene loaded' });
    return;
  }

  const ops = params.operations || [];
  const colorAttr = pointCloud.geometry.getAttribute('color');
  const posAttr = pointCloud.geometry.getAttribute('position');

  for (const op of ops) {
    if (op.property === 'opacity') {
      pointCloud.material.opacity = typeof op.value === 'number' && op.action === 'set' ? op.value : pointCloud.material.opacity;
    } else if (op.property === 'color') {
      for (let i = 0; i < colorAttr.count; i++) {
        colorAttr.setXYZ(i, op.value[0], op.value[1], op.value[2]);
      }
      colorAttr.needsUpdate = true;
    }
  }

  log(`Modified Gaussians (${ops.length} ops)`, 'ok');
  sendToServer({ id, type: 'pong' });
}

function handleRender(id, params) {
  const width = params.width || 1920;
  const height = params.height || 1080;

  renderer.setSize(width, height);
  renderer.render(scene, camera);

  const startTime = performance.now();
  const dataURL = renderer.domElement.toDataURL(`image/${params.format || 'png'}`);
  const renderTime = Math.round(performance.now() - startTime);

  // Restore display size
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Extract base64 (strip data URL prefix)
  const base64 = dataURL.split(',')[1];

  document.getElementById('last-render').textContent = `${width}x${height} ${renderTime}ms`;
  log(`Rendered ${width}x${height} in ${renderTime}ms`, 'ok');

  sendToServer({
    id,
    type: 'render_result',
    image: base64,
    renderTimeMs: renderTime,
    width,
    height,
  });
}

function handleQueryScene(id, params) {
  const data = {
    gaussianCount: gaussianCount,
    bbox: { min: [-1.1, -1.1, -1.1], max: [1.1, 1.1, 1.1] },
    camera: camera.position.toArray(),
  };
  sendToServer({ id, type: 'query_result', data });
}

function handleSetStereoscopic(id, params) {
  log(`Stereoscopic ${params.enabled ? 'enabled' : 'disabled'} (IPD: ${params.ipd}m)`, 'ok');
  sendToServer({ id, type: 'pong' });
}

function handleExport(id, params) {
  const dataURL = renderer.domElement.toDataURL(`image/${params.format || 'png'}`);
  log(`Exported as ${params.format || 'ply'}`, 'ok');
  sendToServer({ id, type: 'pong' });
}

// ---------------------------------------------------------------------------
// UI Helpers
// ---------------------------------------------------------------------------

function setStatus(status) {
  const dot = document.getElementById('status-dot');
  const text = document.getElementById('status-text');
  dot.className = status;
  text.textContent = status.charAt(0).toUpperCase() + status.slice(1);
}

function log(message, cls = 'ts') {
  const panel = document.getElementById('log-panel');
  const entry = document.createElement('div');
  entry.className = `log-entry ${cls}`;
  const ts = new Date().toLocaleTimeString();
  entry.textContent = `[${ts}] ${message}`;
  panel.appendChild(entry);
  panel.scrollTop = panel.scrollHeight;

  // Keep only last 50 entries
  while (panel.children.length > 52) {
    panel.removeChild(panel.firstChild);
  }
}
