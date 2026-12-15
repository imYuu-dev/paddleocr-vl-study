// Real headless Chromium (Edge) CDP verification for PaddleOCR-VL V4 (Desktop 1440x900 + Mobile 390x844).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REVIEW = path.join(REPO, 'review');
const URL = process.argv[2] || 'http://127.0.0.1:8766/';
const SAVE_FILES = !process.argv.includes('--no-save');
const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9233;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'v4-qa-'));

const sleep = ms => new Promise(r => setTimeout(r, ms));

const proc = spawn(EDGE, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  'about:blank',
], { stdio: 'ignore' });

async function waitForCDP() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const t = list.find(x => x.type === 'page' && x.webSocketDebuggerUrl);
      if (t) return t.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('CDP timeout');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.errors = [];
    this.ready = new Promise((res, rej) => {
      this.ws.onopen = res;
      this.ws.onerror = rej;
    });
    this.ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.errors.push('exception: ' + (msg.params?.exceptionDetails?.text || 'unknown'));
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
        this.errors.push('console.error: ' + (msg.params.args || []).map(a => a.value || a.description).join(' '));
      } else if (msg.method === 'Log.entryAdded' && msg.params?.entry?.level === 'error') {
        this.errors.push('log.error: ' + msg.params.entry.text);
      }
    };
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalJS(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
    return r.result?.value;
  }
  async shot(filename) {
    if (!SAVE_FILES) return;
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(REVIEW, filename), Buffer.from(data, 'base64'));
  }
  close() { this.ws.close(); }
}

try {
  const wsUrl = await waitForCDP();
  const cdp = new CDP(wsUrl);
  await cdp.ready;
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');

  async function gotoAndWait(url) {
    await cdp.send('Page.navigate', { url });
    for (let i = 0; i < 40; i++) {
      await sleep(150);
      const ready = await cdp.evalJS(`document.readyState === 'complete' && typeof modules !== 'undefined' && document.querySelectorAll('.module').length === 12`);
      if (ready) break;
    }
    await sleep(300);
  }

  async function auditViewport(w, h) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
    await gotoAndWait(URL);
    const brokenImages = [];
    const overflows = [];
    const checked = [];
    const modCount = await cdp.evalJS(`modules.length`);
    for (let i = 0; i < modCount; i++) {
      await cdp.evalJS(`go(${i}, false)`);
      await sleep(260);
      // Verify EVERY img in active module & reference panel (including inside <details> / lazy-loaded)
      const info = await cdp.evalJS(`(async () => {
        const m = document.querySelector('.module.active');
        const imgs = [...m.querySelectorAll('img'), ...document.querySelectorAll('#reference img')];
        const broken = [];
        for (const im of imgs) {
          const src = im.getAttribute('src');
          if (!src || src.startsWith('data:')) continue;
          const r = await fetch(src);
          if (!r.ok) { broken.push(src + ' (HTTP ' + r.status + ')'); continue; }
          if (im.offsetParent !== null && im.loading !== 'lazy' && (!im.complete || im.naturalWidth === 0)) {
            broken.push(src + ' (not decoded)');
          }
        }
        const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
        return { id: m.id, imgs: imgs.length, broken, overflow: sw > cw + 1, sw, cw };
      })()`);
      checked.push(info);
      if (info.broken.length) brokenImages.push({ module: info.id, broken: info.broken });
      if (info.overflow) overflows.push({ module: info.id, sw: info.sw, cw: info.cw });
    }
    return { viewport: `${w}x${h}`, modulesChecked: checked.length, totalVisibleImgs: checked.reduce((a, b) => a + b.imgs, 0), brokenImages, overflows };
  }

  const desktop = await auditViewport(1440, 900);

  // Desktop Screenshots & Deep Interactive Checks
  await cdp.evalJS(`go(0, false); window.scrollTo(0, 0);`);
  await sleep(300);
  await cdp.shot('v4-desktop-home.png');

  // PPT Page Quick Jump check (P06 -> m0b)
  await cdp.evalJS(`go(0, false);`);
  const pptJumpP06 = await cdp.evalJS(`(() => { const b = [...document.querySelectorAll('#reference .ppt-pill')].find(x => x.textContent === 'P06'); b && b.click(); return modules[current].id; })()`);

  // M10 Real Pipeline Interactive
  await cdp.evalJS(`go(modules.findIndex(m => m.id === 'm10'), false)`);
  await sleep(250);
  const m10_b15 = await cdp.evalJS(`(() => { document.querySelector('[data-widget="real-pipeline"] button[data-rp-block="15"]').click(); return document.querySelector('[data-widget="real-pipeline"] .rp-inspector').innerText; })()`);
  await sleep(150);
  const m10_b3_hasTable = await cdp.evalJS(`(() => { document.querySelector('[data-widget="real-pipeline"] button[data-rp-block="3"]').click(); return document.querySelectorAll('[data-widget="real-pipeline"] .rendered-html-table table td').length; })()`);
  await cdp.evalJS(`document.querySelector('[data-widget="real-pipeline"]').scrollIntoView({block:'start'})`);
  await sleep(250);
  await cdp.shot('v4-desktop-m10-pipeline.png');

  // M11 8-Sample Gallery + Scatter + PP-OCRv5 Compare
  await cdp.evalJS(`go(modules.findIndex(m => m.id === 'm11'), false)`);
  await sleep(300);
  const m11_s5 = await cdp.evalJS(`(() => { document.querySelector('[data-widget="exp-gallery"] button[data-eg-idx="4"]').click(); return document.querySelector('[data-widget="exp-gallery"] .eg-head').innerText; })()`);
  const m11_scatter = await cdp.evalJS(`(() => { document.querySelector('[data-widget="latency-scatter"] button[data-ls-mode="blocks"]').click(); return document.querySelector('[data-widget="latency-scatter"] .ls-detail').innerText; })()`);
  await sleep(250);
  await cdp.evalJS(`(() => { const el = document.querySelector('[data-widget="ocr-compare"]'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 88); })()`);
  await sleep(350);
  await cdp.shot('v4-desktop-m11-compare.png');

  // M12 Error Inspector + Defense Trainer + Challenge + Rehearsal Dual PPT
  await cdp.evalJS(`go(modules.findIndex(m => m.id === 'm12'), false)`);
  await sleep(300);
  const m12_latex = await cdp.evalJS(`(() => { document.querySelector('[data-widget="error-inspector"] button[data-ei-case="latex"]').click(); return document.querySelector('[data-widget="error-inspector"] h4').innerText; })()`);
  await cdp.evalJS(`(() => { document.querySelector('[data-widget="error-inspector"] button[data-ei-case="formula"]').click(); const el = document.querySelector('[data-widget="error-inspector"]'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 88); })()`);
  await sleep(350);
  await cdp.shot('v4-desktop-m12-errors.png');

  const challengeCount = await cdp.evalJS(`document.querySelectorAll('#challenge .challenge-questions > li').length`);
  const defenseCount = await cdp.evalJS(`document.querySelectorAll('[data-widget="defense-trainer"] .defense-item').length`);

  // Rehearsal Modal & Dual Deck Switcher
  await cdp.evalJS(`document.querySelector('#rehearsalToggle').click()`);
  await sleep(300);
  const rehIs = await cdp.evalJS(`document.querySelector('#rehearsalContent .eyebrow').innerText + ' | coach=' + (document.querySelectorAll('.rehearsal-slide-coach').length)`);
  await cdp.shot('v4-desktop-rehearsal.png');
  await cdp.evalJS(`document.querySelector('#rehearsalContent button[data-deck="ml"]').click()`);
  await sleep(200);
  const rehMl = await cdp.evalJS(`document.querySelector('#rehearsalContent .eyebrow').innerText`);
  await cdp.evalJS(`document.querySelector('#rehearsalContent button[data-deck="is"]').click(); document.querySelector('button[data-close-rehearsal]').click();`);

  // Persistence check: answer quiz + mark done + reload
  await cdp.evalJS(`go(0, false); document.querySelector('.module.active .option').click(); document.querySelector('.module.active .complete-btn').click();`);
  await sleep(150);
  await gotoAndWait(URL);
  const persistedDone = await cdp.evalJS(`document.querySelector('#progressText').innerText`);
  // Clean reset
  await cdp.evalJS(`localStorage.removeItem('paddleocr-vl-study-progress-v2')`);

  // Mobile 390x844 full 12-module audit + screenshot
  const mobile = await auditViewport(390, 844);
  await cdp.evalJS(`go(modules.findIndex(m => m.id === 'm10'), false); window.scrollTo(0, 0);`);
  await sleep(250);
  await cdp.shot('v4-mobile-390.png');

  const report = {
    url: URL,
    timestamp: new Date().toISOString(),
    consoleOrRuntimeErrors: cdp.errors,
    desktop,
    mobile,
    interactions: {
      ppt_jump_p06_to: pptJumpP06,
      m10_formula_has_xl: m10_b15.includes('l+l'),
      m10_table_rendered_cells: m10_b3_hasTable,
      m11_sample5_has_2650_and_14019: m11_s5.includes('26.50') && m11_s5.includes('14,019'),
      m11_scatter_blocks_mode_ok: m11_scatter.includes('23.48') && m11_scatter.includes('27'),
      m12_error_latex_title: m12_latex,
      m12_defense_questions: defenseCount,
      challenge_questions: challengeCount,
      rehearsal_is: rehIs,
      rehearsal_ml: rehMl,
      localStorage_persisted_progress: persistedDone,
    },
    screenshots: [
      'review/v4-desktop-home.png',
      'review/v4-desktop-m10-pipeline.png',
      'review/v4-desktop-m11-compare.png',
      'review/v4-desktop-m12-errors.png',
      'review/v4-desktop-rehearsal.png',
      'review/v4-mobile-390.png',
    ],
  };
  if (SAVE_FILES) {
    fs.writeFileSync(path.join(REVIEW, 'browser-v4.json'), JSON.stringify(report, null, 2), 'utf8');
  }
  console.log(JSON.stringify(report, null, 2));
  cdp.close();
} finally {
  proc.kill();
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}
