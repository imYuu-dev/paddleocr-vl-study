/* Course router, independent homepage, tree navigation, chapter intros/outros,
 * independent classroom presentation mode, PPT reference drawer, and interactive widgets.
 * Preserves localStorage key 'paddleocr-vl-study-progress-v2' and all legacy anchors. */
'use strict';

const KEY = 'paddleocr-vl-study-progress-v2';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CORE_MODULES = modules.filter(m => m.kind === 'core');
const APPENDIX_MODULES = modules.filter(m => m.kind === 'appendix');
const CORE_IDS = new Set(CORE_MODULES.map(m => m.id));
const ALL_IDS = new Set(modules.map(m => m.id));
const MODULE_BY_ID = new Map(modules.map((m, idx) => [m.id, { module: m, index: idx }]));
const CHAPTER_BY_ID = new Map(COURSE_CHAPTERS.map(ch => [ch.id, ch]));

let state = { done: [], notes: {}, answers: {}, checks: {}, lastModule: 'm0a', deckVersion: 'is' };
try {
  const old = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (old && typeof old === 'object') Object.assign(state, old);
} catch (e) {}
window.__getStudyNotes = () => state.notes;

function normalize() {
  if (state.deckVersion !== 'ml') state.deckVersion = 'is';
  // Preserve ALL valid historical completion IDs (including legacy 'm9') without deleting history,
  // while computing core course progress strictly against CORE_IDS (15 units).
  state.done = Array.isArray(state.done) ? [...new Set(state.done.filter(x => ALL_IDS.has(x)))] : [];
  if (!CORE_IDS.has(state.lastModule)) state.lastModule = 'm0a';
  for (const key of ['notes', 'answers', 'checks']) {
    if (!state[key] || typeof state[key] !== 'object' || Array.isArray(state[key])) state[key] = {};
  }
}
normalize();

let activeView = 'home'; // 'home' | 'report' | 'module'
let current = 0;         // index in modules[]
let zoom = 1;
let modalMinWidth = 0;
let lastZoomTrigger = null;
let toastTimer;

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4000);
}

function coreDoneIds() {
  return state.done.filter(id => CORE_IDS.has(id));
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    toast('浏览器未允许保存。可从学习工具导出记录。');
  }
  updateProgress();
}

function getDeckSlides(m) {
  return state.deckVersion === 'ml' ? (m.slidesMl || m.slidesData || []) : (m.slidesIs || []);
}

function moduleLabel(m) {
  return m.num;
}

function pageLabel(n) {
  return 'P' + String(n).padStart(2, '0');
}

function getDeckLabel(m) {
  const slides = getDeckSlides(m);
  if (slides.length) return slides.map(s => pageLabel(s.n)).join('、');
  if (m.kind === 'appendix') return m.pptIs || m.num;
  return '无对应课件页';
}

function deckTitle() {
  return state.deckVersion === 'ml' ? '机器学习方法（14 页）' : '智能信息系统（上台版）';
}

function updateDeckLabels() {
  document.querySelectorAll('[data-module-pages]').forEach(el => {
    const entry = MODULE_BY_ID.get(el.dataset.modulePages);
    if (entry) el.textContent = getDeckLabel(entry.module);
  });
}

function nextRecommendedUnit() {
  const doneSet = new Set(coreDoneIds());
  if (CORE_IDS.has(state.lastModule) && !doneSet.has(state.lastModule)) {
    return MODULE_BY_ID.get(state.lastModule).module;
  }
  const firstUndone = CORE_MODULES.find(m => !doneSet.has(m.id));
  return firstUndone || CORE_MODULES[CORE_MODULES.length - 1];
}

function updateProgress() {
  const total = CORE_MODULES.length;
  const doneList = coreDoneIds();
  const n = doneList.length;
  const pct = Math.round((n / total) * 100);
  $('#progressText').textContent = `${n} / ${total} 核心单元`;
  $('#progressPercent').textContent = `${pct}%`;
  $('#progressFill').style.width = `${pct}%`;
  const track = $('.progress-track');
  track.setAttribute('aria-valuemax', total);
  track.setAttribute('aria-valuenow', n);

  // Update tree nav items & per-chapter progress badges
  document.querySelectorAll('.nav-item[data-unit-id]').forEach(btn => {
    const id = btn.dataset.unitId;
    btn.classList.toggle('done', state.done.includes(id));
  });
  COURSE_CHAPTERS.forEach(ch => {
    const badge = document.querySelector(`[data-ch-progress="${ch.id}"]`);
    if (badge) {
      const chDone = ch.unitIds.filter(id => state.done.includes(id)).length;
      badge.textContent = `${chDone}/${ch.unitIds.length}`;
      badge.classList.toggle('complete', chDone === ch.unitIds.length);
    }
  });

  // Update homepage progress if rendered
  const homeCount = $('#homeProgressCount');
  if (homeCount) {
    homeCount.textContent = `${n} / ${total} 核心单元已完成（${pct}%）`;
    const homeFill = $('#homeProgressFill');
    if (homeFill) homeFill.style.width = `${pct}%`;
    const resumeBtn = $('#homeResumeBtn');
    const startBtn = $('#homeStartBtn');
    if (resumeBtn) {
      const target = nextRecommendedUnit();
      resumeBtn.href = '#' + target.id;
      if (n === total) {
        resumeBtn.textContent = '已完成全部核心单元 · 复习结课与最终挑战 →';
      } else if (n > 0 || state.lastModule !== 'm0a') {
        resumeBtn.textContent = `继续学习：${target.num} ${target.shortTitle} →`;
      } else {
        resumeBtn.textContent = `开始学习：${target.num} ${target.shortTitle} →`;
      }
      if (startBtn) startBtn.hidden = (target.id === 'm0a');
    }
    document.querySelectorAll('[data-home-unit]').forEach(a => {
      a.classList.toggle('done', state.done.includes(a.dataset.homeUnit));
    });
    COURSE_CHAPTERS.forEach(ch => {
      const el = document.querySelector(`[data-home-ch-status="${ch.id}"]`);
      if (el) {
        const c = ch.unitIds.filter(id => state.done.includes(id)).length;
        el.textContent = c === ch.unitIds.length ? `已完成 ${c}/${ch.unitIds.length}` : `${c}/${ch.unitIds.length} 节`;
        el.classList.toggle('complete', c === ch.unitIds.length);
      }
    });
  }
}

/* ==================== Tree Navigation ==================== */
function renderNav() {
  const topLinks = `
    <div class="nav-special">
      <a class="nav-special-link" href="#home" data-nav-view="home"><span>课程首页</span><small>六章路线总览</small></a>
      <a class="nav-special-link" href="#report-plan" data-nav-view="report"><span>课堂汇报模式</span><small>双课件与控时</small></a>
    </div>`;

  const chapterTrees = COURSE_CHAPTERS.map((ch, ci) => `
    <details class="nav-chapter" data-chapter="${ch.id}" ${ci === 0 ? 'open' : ''}>
      <summary class="nav-chapter-summary">
        <span class="nav-chapter-title"><b>${esc(ch.num)}</b> ${esc(ch.shortName)}</span>
        <span class="nav-chapter-badge" data-ch-progress="${ch.id}">0/${ch.unitIds.length}</span>
      </summary>
      <div class="nav-chapter-units">
        ${ch.unitIds.map(id => {
          const { module: m, index } = MODULE_BY_ID.get(id);
          return `<button type="button" class="nav-item" data-go="${index}" data-unit-id="${m.id}">
            <span class="nav-num">${m.num}</span>
            <span class="nav-name">${esc(m.shortTitle)}</span>
          </button>`;
        }).join('')}
      </div>
    </details>`).join('');

  const appendixTree = `
    <details class="nav-chapter nav-appendix" data-chapter="appendix">
      <summary class="nav-chapter-summary">
        <span class="nav-chapter-title"><b>附录区</b> 延伸与复现</span>
        <span class="nav-chapter-badge appendix-tag">不计进度</span>
      </summary>
      <div class="nav-chapter-units">
        ${APPENDIX_GROUP.unitIds.map(id => {
          const { module: m, index } = MODULE_BY_ID.get(id);
          return `<button type="button" class="nav-item nav-item-appendix" data-go="${index}" data-unit-id="${m.id}">
            <span class="nav-num">${m.num}</span>
            <span class="nav-name">${esc(m.shortTitle.replace(/^B\d\s*·\s*/, ''))}</span>
          </button>`;
        }).join('')}
      </div>
    </details>`;

  $('#sideNav').innerHTML = topLinks + '<div class="nav-tree-label">核心课程 · 六章十五节</div>' + chapterTrees + appendixTree;
}

function syncNavHighlight() {
  document.querySelectorAll('[data-nav-view]').forEach(el => {
    const active = activeView === el.dataset.navView;
    el.classList.toggle('active', active);
    if (active) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  document.querySelectorAll('[data-top-view]').forEach(el => {
    el.classList.toggle('active', activeView === el.dataset.topView);
  });
  document.querySelectorAll('.nav-item').forEach(btn => {
    const idx = Number(btn.dataset.go);
    const active = activeView === 'module' && current === idx;
    btn.classList.toggle('active', active);
    if (active) btn.setAttribute('aria-current', 'step');
    else btn.removeAttribute('aria-current');
  });
  if (activeView === 'module') {
    const m = modules[current];
    const targetChapter = m.kind === 'appendix' ? 'appendix' : m.chapterId;
    const det = document.querySelector(`.nav-chapter[data-chapter="${targetChapter}"]`);
    if (det) det.open = true;
  }
}

/* ==================== Course Homepage ==================== */
function homeHTML() {
  const doneList = coreDoneIds();
  const total = CORE_MODULES.length;
  const pct = Math.round((doneList.length / total) * 100);
  const target = nextRecommendedUnit();
  const resumeLabel = doneList.length === total
    ? '已完成全部核心单元 · 复习结课与最终挑战 →'
    : (doneList.length > 0 || state.lastModule !== 'm0a'
      ? `继续学习：${target.num} ${target.shortTitle} →`
      : `开始学习：${target.num} ${target.shortTitle} →`);

  return `<section class="view-panel home-view" id="view-home" aria-labelledby="home-heading">
    <div class="home-hero">
      <div class="eyebrow">PAPER READING COURSE · CVPR 2026</div>
      <h2 id="home-heading">${esc(COURSE_META.title)}</h2>
      <p class="home-question">${esc(COURSE_META.question)}</p>
      <p class="home-lead">${esc(COURSE_META.lead)}</p>
      <div class="home-tags">${COURSE_META.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="home-actions">
        <a class="primary-cta" id="homeResumeBtn" href="#${target.id}">${esc(resumeLabel)}</a>
        <a class="secondary-cta" id="homeStartBtn" href="#m0a" ${target.id === 'm0a' ? 'hidden' : ''}>从第 01 节重头看</a>
        <a class="secondary-cta" href="#report-plan">课堂汇报模式 →</a>
      </div>
      <div class="home-progress-card">
        <div class="home-progress-top">
          <strong id="homeProgressCount">${doneList.length} / ${total} 核心单元已完成（${pct}%）</strong>
          <span>仅统计六章 15 节核心课程，附录不计入进度</span>
        </div>
        <div class="progress-track"><div id="homeProgressFill" style="width:${pct}%"></div></div>
      </div>
    </div>

    <div class="home-body">
      <div class="home-section-head">
        <h3>六章完整学习路线</h3>
        <p>每一章围绕一个核心问题展开，前文引出后文，沿同一页真实论文（样本 08）从零读懂整套算法与实验。</p>
      </div>
      <div class="chapter-grid">
        ${COURSE_CHAPTERS.map(ch => {
          const chDone = ch.unitIds.filter(id => state.done.includes(id)).length;
          return `<section class="chapter-card" aria-labelledby="card-${ch.id}">
            <div class="chapter-card-top">
              <span class="chapter-card-num">${esc(ch.num)}</span>
              <span class="chapter-card-status ${chDone === ch.unitIds.length ? 'complete' : ''}" data-home-ch-status="${ch.id}">${chDone}/${ch.unitIds.length} 节</span>
            </div>
            <h4 id="card-${ch.id}"><a href="#${ch.unitIds[0]}">${esc(ch.title)}</a></h4>
            <p class="chapter-card-q">${esc(ch.question)}</p>
            <p class="chapter-card-goal"><b>本章目标：</b>${esc(ch.outcomes[0])}</p>
            <ul class="chapter-card-units">
              ${ch.unitIds.map(id => {
                const { module: m } = MODULE_BY_ID.get(id);
                return `<li><a href="#${m.id}" data-home-unit="${m.id}" class="${state.done.includes(m.id) ? 'done' : ''}"><span>${m.num}</span>${esc(m.title)}</a></li>`;
              }).join('')}
            </ul>
          </section>`;
        }).join('')}
      </div>

      <div class="home-appendix-block">
        <div class="home-section-head">
          <h3>${esc(APPENDIX_GROUP.title)}</h3>
          <p>${esc(APPENDIX_GROUP.description)}</p>
        </div>
        <div class="appendix-cards">
          ${APPENDIX_GROUP.unitIds.map(id => {
            const { module: m } = MODULE_BY_ID.get(id);
            return `<a class="appendix-card" href="#${m.id}">
              <span>${m.num}</span>
              <b>${esc(m.shortTitle.replace(/^B\d\s*·\s*/, ''))}</b>
              <small>${esc(m.lead)}</small>
            </a>`;
          }).join('')}
        </div>
      </div>

      <div class="home-guide">
        <h3>怎样使用这门论文精读课？</h3>
        <p>如果你第一次接触 PaddleOCR-VL，建议直接按左侧目录从<b>第一章第 01 节</b>顺序阅读：每章开头先看研究问题与目标，每节对照论文原图、样本 08 实测与交互小实验，做完小测并标记「已完成」。如果你正在准备 20 分钟课堂演讲或答辩，点击顶栏或上方的<a href="#report-plan">课堂汇报模式</a>即可切换双课件讲述路线与脱稿演练。</p>
        <div class="source-legend"><span class="tag fact">论文事实</span><span class="tag real-exp">RTX 3090 实测</span><span class="tag implementation">官方实现</span><span class="tag teaching">教学简化</span><span class="tag analysis">分析判断</span></div>
      </div>
    </div>
  </section>`;
}

/* ==================== Independent Classroom Presentation Mode ==================== */
function reportModeHTML() {
  const deck = REPORT_DECKS[state.deckVersion] || REPORT_DECKS.is;
  // Build slide list for current deck across modules
  const slideMap = new Map();
  modules.forEach((m, idx) => {
    getDeckSlides(m).forEach(s => {
      if (!slideMap.has(s.n)) slideMap.set(s.n, { slide: s, targets: [] });
      slideMap.get(s.n).targets.push({ module: m, index: idx });
    });
  });
  const sortedSlides = [...slideMap.entries()].sort((a, b) => a[0] - b[0]);

  return `<div class="report-head">
      <div class="eyebrow">CLASSROOM PRESENTATION MODE · 独立于核心精读主线</div>
      <h2>课堂汇报模式</h2>
      <p class="module-sub">这里专门服务课堂演讲、双课件切换、控时串讲和脱稿演练，不会打乱六章十五节的完整论文学习顺序。点击任意阶段或课件页码，均可一键跳回对应的精读学习单元。</p>
      <div class="report-toolbar">
        <div class="deck-switch" role="group" aria-label="切换汇报课件">
          <button type="button" data-deck="is" aria-pressed="${state.deckVersion === 'is'}">上台版 20 页</button>
          <button type="button" data-deck="ml" aria-pressed="${state.deckVersion === 'ml'}">机器学习 14 页</button>
        </div>
        <button type="button" class="primary-btn-sm" data-rehearse aria-haspopup="dialog" aria-controls="rehearsalModal">启动脱稿演练</button>
        <a class="quiet-link-btn" href="#home">返回课程首页</a>
      </div>
    </div>
    <div class="report-body">
      <div class="report-deck-banner">
        <div><b>当前课件：</b>${esc(deck.name)}</div>
        <div><b>建议时长：</b>${esc(deck.duration)}</div>
        <p>${esc(deck.note)}</p>
      </div>

      <h3>一、分阶段讲述路线（点击单元直达正课）</h3>
      <ol class="report-stage-list">
        ${deck.stages.map((st, idx) => `<li class="report-stage-card">
          <div class="report-stage-top">
            <strong>${idx + 1}. ${esc(st.label)}</strong>
            <span class="report-meta-pill">${esc(st.time)} · ${esc(st.slides)}</span>
          </div>
          <p>${esc(st.goal)}</p>
          <div class="report-unit-links">
            ${st.units.map(uid => {
              const entry = MODULE_BY_ID.get(uid);
              if (!entry) return '';
              return `<a href="#${uid}">${entry.module.num} ${esc(entry.module.shortTitle)}</a>`;
            }).join('')}
          </div>
        </li>`).join('')}
      </ol>

      <h3>二、按课件页码对照知识点与口述提示</h3>
      <div class="report-slide-grid">
        ${sortedSlides.map(([n, info]) => {
          const primary = info.targets[0];
          return `<div class="report-slide-card">
            <div class="report-slide-card-head">
              <b>${pageLabel(n)}</b>
              <span>${esc(info.slide.title || primary.module.shortTitle)}</span>
            </div>
            ${info.slide.img ? `<button type="button" class="zoom-image report-slide-thumb" data-zoom="${info.slide.img}" data-caption="${esc(pageLabel(n) + ' · ' + (info.slide.title || primary.module.shortTitle))}"><img src="${info.slide.img}" alt="${esc(pageLabel(n))}" loading="lazy"></button>` : ''}
            ${info.slide.cue ? `<p class="report-slide-cue">${esc(info.slide.cue)}</p>` : ''}
            <div class="report-slide-actions">
              ${info.targets.map(t => `<a href="#${t.module.id}">学习 ${t.module.num} ${esc(t.module.shortTitle)}</a>`).join('')}
              <button type="button" data-rehearse-module="${primary.index}" aria-haspopup="dialog" aria-controls="rehearsalModal">练这一页</button>
            </div>
          </div>`;
        }).join('')}
      </div>

      <h3>三、答辩隐藏备用页与附录速查</h3>
      <div class="appendix-cards">
        ${BACKUP_PAGES.map(([code, title, url]) => `<a class="appendix-card" href="${url}"><span>${esc(code)}</span><b>${esc(title)}</b></a>`).join('')}
      </div>
    </div>`;
}

function renderReportView() {
  const el = $('#view-report');
  if (el) el.innerHTML = reportModeHTML();
}

/* ==================== Chapter Intro / Outro & Unit Renderer ==================== */
function chapterIntroHTML(ch, currentId) {
  return `<section class="chapter-intro" aria-label="${esc(ch.num)}导读">
    <div class="chapter-intro-kicker">${esc(ch.num)}导读 · 共 ${ch.unitIds.length} 节</div>
    <h2 class="chapter-intro-title">${esc(ch.title)}</h2>
    <p class="chapter-intro-q"><b>本章核心问题：</b>${esc(ch.question)}</p>
    <p class="chapter-intro-bridge"><b>承接脉络：</b>${esc(ch.bridgeFrom)}</p>
    <div class="chapter-roadmap" aria-label="本章知识路线">
      ${ch.unitIds.map(id => {
        const { module: u } = MODULE_BY_ID.get(id);
        return `<a href="#${u.id}" class="${u.id === currentId ? 'current' : ''}"><span>${u.num}</span>${esc(u.shortTitle)}</a>`;
      }).join('')}
    </div>
    <div class="chapter-outcomes">
      <b>学完本章应该掌握：</b>
      <ul>${ch.outcomes.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
    </div>
  </section>`;
}

function chapterOutroHTML(ch) {
  const nextCh = ch.nextChapterId ? CHAPTER_BY_ID.get(ch.nextChapterId) : null;
  const nextUnitId = nextCh ? nextCh.unitIds[0] : '';
  return `<section class="chapter-outro" aria-label="${esc(ch.num)}总结">
    <div class="chapter-outro-kicker">${esc(ch.num)}结束 · 知识小结</div>
    <p>${esc(ch.summary)}</p>
    ${nextCh
      ? `<p class="chapter-outro-next"><b>下一章预告（${esc(nextCh.num)} · ${esc(nextCh.shortName)}）：</b>${esc(ch.nextBridge)}</p>
         <a class="chapter-next-btn" href="#${nextUnitId}">进入${esc(nextCh.num)}：${esc(nextCh.title)} →</a>`
      : `<div class="course-finale-actions">
           <a class="primary-cta" href="#challenge">开始最终挑战（8 题） →</a>
           <a class="secondary-cta" href="#report-plan">进入课堂汇报模式</a>
           <a class="secondary-cta" href="#home">返回课程首页</a>
         </div>`}
  </section>`;
}

function quizOrder(q) {
  return q.displayOrder || q.opts.map((_, i) => i);
}

function quizHTML(m, mi) {
  return (m.quiz || []).map((q, qi) => `
    <div class="question" data-question="${qi}">
      <p>${qi + 1}. ${esc(q.q)}</p>
      ${quizOrder(q).map((oi, di) => `<button type="button" class="option" data-answer="${oi}" data-module="${mi}" data-quiz="${qi}">${String.fromCharCode(65 + di)}. ${esc(q.opts[oi])}</button>`).join('')}
      <div class="feedback" id="fb-${mi}-${qi}" aria-live="polite"></div>
    </div>`).join('');
}

const challengePage = 'assets/course/challenge-page.svg';
const challengeRegions = [
  [40, 33, 580, 52, '1'],
  [40, 103, 271, 123, '2'],
  [132, 231, 101, 60, '3'],
  [342, 103, 279, 146, '4'],
  [40, 322, 580, 188, '5'],
  [40, 541, 276, 126, '6'],
  [343, 568, 266, 149, '7'],
  [343, 725, 266, 35, '8'],
];

function challengeHTML(items) {
  return `<section id="challenge" class="final-challenge" aria-labelledby="challenge-title">
    <h3 id="challenge-title" tabindex="-1">最终挑战：独立解析一张陌生文档（8 题）</h3>
    <p>把全课学过的定位、排序、识别、JSON 排错和实验口径用在一张没见过的双栏跨表文档上。每做完一题勾选「已独立完成」，再对照参考要点检查有没有遗漏。</p>
    <figure class="challenge-figure">
      <div class="challenge-page">
        <button type="button" class="zoom-image" data-zoom="${challengePage}" data-caption="最终挑战 · 合成练习页" aria-label="放大挑战文档">
          <img src="${challengePage}" alt="双栏练习文档，标题为 Reading Across a Wide Table" loading="lazy">
        </button>
        <svg class="challenge-overlay" viewBox="0 0 660 810" aria-hidden="true" hidden>
          ${challengeRegions.map(([x, y, w, h, label]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><circle cx="${x + 5}" cy="${y + 5}" r="14"/><text x="${x + 5}" y="${y + 10}">${label}</text>`).join('')}
        </svg>
      </div>
      <figcaption>课程合成练习页，表中分数为教学虚构数据。点击图片可放大查看。</figcaption>
    </figure>
    <details class="optional-detail">
      <summary>查看文档文字描述</summary>
      <p>页顶是标题。上半页分两栏：左边介绍评分方法，文后有公式；右边说明怎样比较页面，并提示看 Table 1。页面中部有一张横跨两栏的表，Page score 表头盖住两列。下半页左边接着讨论表中结果，右边有柱状图和下方的图注。</p>
    </details>
    <details class="optional-detail">
      <summary>圈好以后，对照参考区域和路径</summary>
      <button type="button" data-challenge-overlay aria-pressed="false">在图上显示参考框</button>
      <p>参考路径从 1 到 8：1 标题 → 2 左上正文 → 3 公式 → 4 右上正文 → 5 跨栏表格 → 6 左下正文 → 7 图表 → 8 图注。</p>
    </details>
    <p class="challenge-count" aria-live="polite"><b data-challenge-count>0 / ${items.length}</b> 已独立完成。</p>
    <ol class="challenge-questions">${items.map((item, i) => {
      const id = `challenge-${i + 1}`;
      const [modId, label] = item.review;
      return `<li>
        <h4>${esc(item.prompt)}</h4>
        <textarea data-note="${id}" aria-label="第 ${i + 1} 题的作答" rows="2" placeholder="记下你的判断或排查要点">${esc(state.notes[id] || '')}</textarea>
        <label class="challenge-check"><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}> 已独立完成</label>
        <details class="optional-detail"><summary>查看参考要点</summary><p>${esc(item.answer)}</p><a href="#${modId}">${esc(label)} →</a></details>
      </li>`;
    }).join('')}</ol>
  </section>`;
}

function moduleHTML(m, i) {
  const isCore = m.kind === 'core';
  const ch = isCore ? CHAPTER_BY_ID.get(m.chapterId) : null;
  const isFirstInChapter = ch && ch.unitIds[0] === m.id;
  const isLastInChapter = ch && ch.unitIds[ch.unitIds.length - 1] === m.id;
  const done = state.done.includes(m.id);

  // Core previous / next indices strictly stay within CORE_MODULES (so Unit 15 NEVER links forward to Appendix B4!)
  const corePos = isCore ? CORE_MODULES.findIndex(u => u.id === m.id) : -1;
  const prevCore = corePos > 0 ? MODULE_BY_ID.get(CORE_MODULES[corePos - 1].id) : null;
  const nextCore = corePos >= 0 && corePos < CORE_MODULES.length - 1 ? MODULE_BY_ID.get(CORE_MODULES[corePos + 1].id) : null;

  const appPos = !isCore ? APPENDIX_MODULES.findIndex(u => u.id === m.id) : -1;
  const nextApp = appPos >= 0 && appPos < APPENDIX_MODULES.length - 1 ? APPENDIX_MODULES[appPos + 1] : null;

  const controlsHTML = isCore
    ? `<div class="module-controls">
        ${prevCore ? `<button type="button" data-go="${prevCore.index}">← 上一节：${prevCore.module.num} ${esc(prevCore.module.shortTitle)}</button>` : '<a class="control-link" href="#home">← 返回课程首页</a>'}
        <button type="button" class="complete-btn ${done ? 'done' : ''}" data-done="${m.id}">${done ? '✓ 已掌握本节' : '标记本节已完成'}</button>
        ${nextCore ? `<button type="button" data-go="${nextCore.index}">下一节：${nextCore.module.num} ${esc(nextCore.module.shortTitle)} →</button>` : '<a class="control-link accent" href="#challenge">前往最终挑战 →</a>'}
      </div>`
    : `<div class="module-controls appendix-controls">
        ${m.returnTo ? `<a class="control-link accent" href="#${m.returnTo[0]}">← ${esc(m.returnTo[1])}</a>` : '<a class="control-link" href="#home">← 返回课程首页</a>'}
        <a class="control-link" href="#home">课程首页</a>
        ${nextApp ? `<a class="control-link" href="#${nextApp.id}">下一篇附录：${nextApp.num} →</a>` : '<a class="control-link" href="#report-plan">课堂汇报模式 →</a>'}
      </div>`;

  return `<article class="module ${isCore ? 'core-module' : 'appendix-module'}" id="${m.id}" aria-labelledby="title-${m.id}" hidden>
    ${isFirstInChapter ? chapterIntroHTML(ch, m.id) : ''}
    <header class="module-head">
      <div class="module-kicker">
        <span class="unit-badge">${isCore ? `第 ${m.num} 节 / 共 15 节` : `独立附录 ${m.num} · 不计进度`}</span>
        <span aria-hidden="true">·</span>
        <span>${esc(m.part)}</span>
        <span aria-hidden="true">·</span>
        <button type="button" class="page-link" data-open-reference aria-label="打开本节课件对照"><span data-module-pages="${m.id}">${esc(getDeckLabel(m))}</span> ↗</button>
        ${!isCore && m.returnTo ? `<a class="appendix-back-pill" href="#${m.returnTo[0]}">← ${esc(m.returnTo[1])}</a>` : ''}
      </div>
      <h2 id="title-${m.id}">${esc(m.title)}</h2>
      ${m.question ? `<div class="unit-question"><b>本节问题</b><p>${esc(m.question)}</p></div>` : ''}
      ${m.contextBridge ? `<p class="unit-bridge"><b>前置与承接：</b>${esc(m.contextBridge)}</p>` : `<p class="module-sub">${esc(m.lead)}</p>`}
    </header>

    <div class="article">
      ${m.sections.map((s, si) => `<section class="lesson-section"${s.anchor ? ` id="${esc(s.anchor)}"` : ''}>
        <h3><span class="section-num">${String(si + 1).padStart(2, '0')}</span>${esc(s.title)}</h3>
        ${s.body}
      </section>`).join('')}

      ${m.takeaway ? `<div class="takeaway"><span class="takeaway-label">一句话总结</span><p>${esc(m.takeaway)}</p></div>` : ''}

      ${(isCore || (m.quiz && m.quiz.length)) ? `<section class="practice-band" aria-label="自测与脱稿复述">
        ${m.quiz && m.quiz.length ? `<div class="quiz-card"><h3>自测：检查核心理解</h3>${quizHTML(m, i)}</div>` : ''}
        <div class="practice-card">
          <h3>脱稿复述与个人笔记</h3>
          <p>${esc(m.practice)}</p>
          <details class="optional-detail"><summary>查看参考讲述要点</summary><p>${esc(m.talk)}</p></details>
          <textarea data-note="${m.id}" aria-label="${esc(m.shortTitle)}的练习笔记" placeholder="用自己的话记下这一节最关键的逻辑，或者卡壳的地方">${esc(state.notes[m.id] || '')}</textarea>
          <div class="practice-actions">
            <button type="button" data-rehearse aria-haspopup="dialog" aria-controls="rehearsalModal">进入脱稿演练</button>
            <button type="button" data-clear="${m.id}">清空本节笔记</button>
          </div>
          <div class="self-check">${['不看参考能讲清', '能说清输入与输出', '能回答一个追问'].map((s, j) => `<label><input type="checkbox" data-check="${m.id}-${j}" ${state.checks[m.id + '-' + j] ? 'checked' : ''}>${s}</label>`).join('')}</div>
        </div>
      </section>` : ''}

      ${m.bridge ? `<div class="bridge-box"><b>下一节问题：</b>${esc(m.bridge)}</div>` : ''}
      ${isLastInChapter ? chapterOutroHTML(ch) : ''}
      ${controlsHTML}
      ${m.challenge ? challengeHTML(m.challenge) : ''}
    </div>
  </article>`;
}

/* ==================== Right PPT Reference Drawer ==================== */
function slideLabel(slide) {
  return pageLabel(slide.n) + (slide.title ? ' · ' + slide.title : '');
}

function slideFigure(slide) {
  if (!slide.img) return '';
  const label = slide.title ? '配套课程图 · ' + slideLabel(slide) : '原课件 · ' + pageLabel(slide.n);
  return `<figure><button type="button" class="zoom-image" data-zoom="${slide.img}" data-caption="${esc(label)}" aria-label="放大${esc(label)}"><img src="${slide.img}" alt="${esc(label)}" loading="lazy"></button><figcaption>${esc(label)}</figcaption></figure>`;
}

function backupLinks() {
  return `<details><summary>附录与隐藏备用（5 篇）</summary><ul class="backup-links">${BACKUP_PAGES.map(([number, title, url]) => `<li><a href="${url}">${number} · ${esc(title)}</a></li>`).join('')}</ul></details>`;
}

function renderReference(m) {
  const root = $('#reference');
  if (!m) m = modules[current] || CORE_MODULES[0];
  const keepPagesOpen = root.querySelector('.reference-pages')?.open;
  const slides = getDeckSlides(m);
  const pageTargets = new Map();
  modules.forEach((mod, index) => getDeckSlides(mod).forEach(slide => {
    const targets = pageTargets.get(slide.n) || [];
    targets.push({ mod, index });
    pageTargets.set(slide.n, targets);
  }));
  const pages = [...pageTargets.keys()].sort((a, b) => a - b);
  const pageButtons = pages.map(n => {
    const targets = pageTargets.get(n);
    const links = targets.map(({ mod, index }) => `<button type="button" class="ppt-pill ${mod === m ? 'active' : ''}" data-ppt-jump="${index}" data-ppt-page="${n}">${targets.length === 1 ? pageLabel(n) : moduleLabel(mod) + ' ' + esc(mod.shortTitle)}</button>`).join('');
    return targets.length === 1 ? links : `<details class="ppt-overlap"><summary>${pageLabel(n)} · ${targets.length} 节</summary>${links}</details>`;
  }).join('');

  root.innerHTML = `<div class="reference-header"><h3>PPT 对照</h3><button type="button" class="quiet-button" data-close-ref aria-label="收起 PPT 对照">×</button></div>
    <div class="deck-switch" role="group" aria-label="选择课件">
      <button type="button" data-deck="is" aria-pressed="${state.deckVersion === 'is'}">上台版 20 页</button>
      <button type="button" data-deck="ml" aria-pressed="${state.deckVersion === 'ml'}">机器学习 14 页</button>
    </div>
    <p class="muted">${moduleLabel(m)} ${esc(m.shortTitle)} · ${esc(getDeckLabel(m))}</p>
    <details class="reference-pages" ${keepPagesOpen ? 'open' : ''}><summary>按页码找知识点</summary><div class="ppt-jump-grid">${pageButtons}</div></details>
    ${slides.map(s => `<section id="reference-page-${s.n}" class="reference-slide"><h4>${esc(slideLabel(s))}</h4>${slideFigure(s)}${s.cue ? `<details><summary>本页怎么讲</summary><p>${esc(s.cue)}</p></details>` : ''}</section>`).join('')}
    ${backupLinks()}
    <details><summary>本节事实依据</summary><ul>${(m.refs || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <a class="ref-report-shortcut" href="#report-plan">打开完整课堂汇报模式 →</a>`;
}

/* ==================== View Switching & Hash Router ==================== */
function hideAllPanels() {
  $('#view-home').hidden = true;
  $('#view-home').classList.remove('active');
  $('#view-report').hidden = true;
  $('#view-report').classList.remove('active');
  document.querySelectorAll('.module').forEach(el => {
    el.hidden = true;
    el.classList.remove('active');
  });
}

function showHome(scroll = true, pushHash = true) {
  activeView = 'home';
  hideAllPanels();
  $('#view-home').hidden = false;
  $('#view-home').classList.add('active');
  $('#layout').classList.add('is-home-view');
  $('#layout').classList.remove('is-report-view');
  syncNavHighlight();
  updateProgress();
  renderReference(modules[current]);
  if (pushHash) history.replaceState(null, '', '#home');
  closeDrawers();
  if (scroll) window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function showReport(scroll = true, pushHash = true) {
  activeView = 'report';
  hideAllPanels();
  renderReportView();
  $('#view-report').hidden = false;
  $('#view-report').classList.add('active');
  $('#layout').classList.remove('is-home-view');
  $('#layout').classList.add('is-report-view');
  syncNavHighlight();
  renderReference(modules[current]);
  if (pushHash) history.replaceState(null, '', '#report-plan');
  closeDrawers();
  if (scroll) window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function go(i, scroll = true, hash) {
  i = Math.min(modules.length - 1, Math.max(0, Number(i) || 0));
  activeView = 'module';
  current = i;
  const m = modules[i];
  hideAllPanels();
  const target = document.getElementById(m.id);
  if (target) {
    target.hidden = false;
    target.classList.add('active');
  }
  $('#layout').classList.remove('is-home-view', 'is-report-view');
  syncNavHighlight();
  renderReference(m);
  if (m.kind === 'core') state.lastModule = m.id;
  save();
  history.replaceState(null, '', hash || '#' + m.id);
  closeDrawers();
  if (scroll) $('#main').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

function showChallenge() {
  const idx = modules.findIndex(m => m.challenge);
  if (idx < 0) return;
  go(idx, false, '#challenge');
  const title = $('#challenge-title');
  if (title) title.focus();
  $('#challenge')?.scrollIntoView({ block: 'start' });
}

function goToHash(scroll = true) {
  const rawHash = location.hash.slice(1);
  if (!rawHash || rawHash === 'home') {
    showHome(scroll, rawHash === 'home');
    return;
  }
  if (rawHash === 'report-plan') {
    showReport(scroll, true);
    return;
  }
  if (rawHash === 'challenge') {
    showChallenge();
    return;
  }
  const resolved = LEGACY_ALIASES[rawHash] || rawHash;
  if (MODULE_BY_ID.has(resolved)) {
    const { index, module: m } = MODULE_BY_ID.get(resolved);
    go(index, scroll, '#' + m.id);
    return;
  }
  const innerEl = document.getElementById(rawHash);
  const parentMod = innerEl?.closest('.module');
  if (parentMod && MODULE_BY_ID.has(parentMod.id)) {
    const { index } = MODULE_BY_ID.get(parentMod.id);
    go(index, false, '#' + rawHash);
    if (innerEl instanceof HTMLDetailsElement) innerEl.open = true;
    innerEl.scrollIntoView({ block: 'start' });
    return;
  }
  showHome(false, false);
}

/* ==================== Actions, Quiz, Rehearsal & Modals ==================== */
function setDeckVersion(ver) {
  if (ver !== 'is' && ver !== 'ml') return;
  state.deckVersion = ver;
  document.querySelectorAll('[data-deck]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.deck === ver)));
  updateDeckLabels();
  save();
  renderReference(modules[current]);
  if (activeView === 'report') renderReportView();
  if ($('#rehearsalModal').open) renderRehearsal();
  toast(`已切换至：${deckTitle()}`);
}

function toggleDone(id) {
  if (!CORE_IDS.has(id)) return;
  state.done = state.done.includes(id) ? state.done.filter(x => x !== id) : [...state.done, id];
  save();
  const b = document.querySelector(`[data-done="${id}"]`);
  if (b) {
    const isDone = state.done.includes(id);
    b.classList.toggle('done', isDone);
    b.textContent = isDone ? '✓ 已掌握本节' : '标记本节已完成';
  }
}

function answer(moduleIndex, questionIndex, selected, saveAnswer = true) {
  const m = modules[moduleIndex];
  const q = m.quiz[questionIndex];
  const feedback = document.getElementById(`fb-${moduleIndex}-${questionIndex}`);
  if (!feedback || !q) return;
  feedback.parentElement.querySelectorAll('.option').forEach(button => {
    const index = Number(button.dataset.answer);
    button.classList.toggle('correct', index === q.a);
    button.classList.toggle('wrong', index === selected && selected !== q.a);
    button.setAttribute('aria-pressed', index === selected);
  });
  const outcome = selected === q.a ? '答对了。' : '再对照下面的解析看一眼。';
  const otherOptions = quizOrder(q).flatMap((index, displayIndex) => {
    const reason = q.wrongReasons[index];
    return reason ? [`<p><b>${String.fromCharCode(65 + displayIndex)}.</b> ${esc(reason)}</p>`] : [];
  });
  feedback.innerHTML = `<p><b>${outcome}</b> ${esc(q.why)}</p>${otherOptions.join('')}`;
  feedback.classList.add('show');
  if (saveAnswer) {
    state.answers[`${m.id}-${questionIndex}`] = selected;
    save();
  }
}

function updateChallengeCount() {
  const checks = [...document.querySelectorAll('#challenge input[data-check]')];
  const el = $('#challenge [data-challenge-count]');
  if (el) el.textContent = `${checks.filter(box => box.checked).length} / ${checks.length}`;
}

function closeDrawers() {
  const l = $('#layout');
  l.classList.remove('nav-open');
  if (window.innerWidth <= 1450) l.classList.remove('reference-open');
  $('#drawerShade').hidden = true;
  $('#navToggle').setAttribute('aria-expanded', 'false');
  if (window.innerWidth <= 1450) $('#referenceToggle').setAttribute('aria-expanded', 'false');
}

function toggleReference() {
  const l = $('#layout');
  if (window.innerWidth > 1450) {
    l.classList.toggle('reference-closed');
    $('#referenceToggle').setAttribute('aria-expanded', String(!l.classList.contains('reference-closed')));
  } else {
    const open = !l.classList.contains('reference-open');
    closeDrawers();
    l.classList.toggle('reference-open', open);
    $('#drawerShade').hidden = !open;
    $('#referenceToggle').setAttribute('aria-expanded', String(open));
  }
}

function openModal(src, caption, trigger) {
  lastZoomTrigger = trigger;
  zoom = 1;
  modalMinWidth = trigger?.matches('[data-doc-zoom], .challenge-page [data-zoom]') ? 600 : trigger?.closest('#rehearsalModal') ? 720 : 0;
  $('#modalImg').src = src;
  $('#modalImg').alt = caption;
  $('#modalCaption').textContent = caption;
  $('#imageModal').showModal();
  document.body.classList.add('no-scroll');
  $('#modalImg').onload = applyZoom;
  if ($('#modalImg').complete) applyZoom();
}

function applyZoom() {
  const img = $('#modalImg'), can = $('#modalCanvas');
  if (!img.naturalWidth) return;
  const fit = Math.max(modalMinWidth, Math.min(can.clientWidth - 40, img.naturalWidth));
  img.style.width = Math.round(fit * zoom) + 'px';
  $('#zoomLevel').textContent = Math.round(zoom * 100) + '%';
}

function closeModal() {
  if ($('#imageModal').open) $('#imageModal').close();
  if (!$('#rehearsalModal').open) document.body.classList.remove('no-scroll');
  lastZoomTrigger?.focus();
}

function exportProgress() {
  const blob = new Blob([JSON.stringify({ format: 'paddleocr-vl-study-progress', version: 4, ...state }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'PaddleOCR-VL-学习进度.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('已导出学习记录。');
}

let rehearsalModule = 0, rehearsalTrigger = null;

function rehearsalRubricHTML(m) {
  const list = m.rehearsalRubric || [];
  const score = list.filter((_, i) => state.checks[`${m.id}-rubric-${i}`]).length;
  return `<details class="rehearsal-hints">
    <summary>讲完后逐项自评</summary>
    <p>讲清一项记 1 分。自评 <output data-rubric-score aria-live="polite">${score} / ${list.length}</output>。</p>
    <ul class="rehearsal-rubric">${list.map((line, i) => {
      const id = `${m.id}-rubric-${i}`;
      return `<li><label><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}> ${esc(line)}</label></li>`;
    }).join('')}</ul>
  </details>`;
}

function rehearsalSlideHTML(slide) {
  if (!slide) return '<p>本节当前课件无独立截图页，可结合右侧复述任务与自评清单练习口述。</p>';
  return `<h3>${esc(slideLabel(slide))}</h3>${slideFigure(slide)}${slide.cue ? `<details class="optional-detail"><summary>讲完再看提示</summary><p>${esc(slide.cue)}</p></details>` : ''}`;
}

function renderRehearsal() {
  const m = modules[rehearsalModule] || CORE_MODULES[0];
  const slides = getDeckSlides(m);
  $('#rehearsalContent').innerHTML = `<header class="rehearsal-header">
    <div><div class="eyebrow">${deckTitle()} · ${esc(m.num)} ${esc(m.shortTitle)} · ${esc(getDeckLabel(m))}</div><h2 id="rehearsalTitle">脱稿演练</h2></div>
    <div class="rehearsal-actions">
      <div class="deck-switch" role="group" aria-label="选择演练课件">
        <button type="button" data-deck="is" aria-pressed="${state.deckVersion === 'is'}">上台版 20 页</button>
        <button type="button" data-deck="ml" aria-pressed="${state.deckVersion === 'ml'}">机器学习 14 页</button>
      </div>
      <button type="button" data-close-rehearsal aria-label="结束脱稿演练">返回学习 ×</button>
    </div>
  </header>
  <div class="rehearsal-grid">
    <section class="rehearsal-slides" aria-label="练习页">
      <div class="rehearsal-slide-nav">
        ${slides.map((x, i) => `<button type="button" data-rehearsal-slide="${i}" aria-pressed="${i === 0}">${pageLabel(x.n)}</button>`).join('')}
      </div>
      <div id="rehearsalSlide" aria-live="polite">${rehearsalSlideHTML(slides[0])}</div>
    </section>
    <section class="rehearsal-coach">
      <h3>复述任务</h3>
      <p class="rehearsal-task">${esc(m.practice)}</p>
      <details class="rehearsal-hints"><summary>查看本节讲述参考</summary><p>${esc(m.talk)}</p></details>
      ${rehearsalRubricHTML(m)}
      <label for="rehearsalNote">刚才在哪一步卡住了？</label>
      <textarea id="rehearsalNote" data-rehearsal-note="${m.id}">${esc(state.notes[m.id] || '')}</textarea>
      <p class="rehearsal-save" id="rehearsalSave" aria-live="polite"></p>
    </section>
  </div>`;
}

function switchRehearsalSlide(index) {
  const slide = getDeckSlides(modules[rehearsalModule])[index];
  if (!slide) return;
  $('#rehearsalSlide').innerHTML = rehearsalSlideHTML(slide);
  document.querySelectorAll('[data-rehearsal-slide]').forEach(b => {
    b.setAttribute('aria-pressed', Number(b.dataset.rehearsalSlide) === index);
  });
}

function openRehearsal(trigger, overrideIdx) {
  rehearsalModule = Number.isInteger(overrideIdx) ? overrideIdx : (activeView === 'module' ? current : (MODULE_BY_ID.get(state.lastModule)?.index || 0));
  rehearsalTrigger = trigger;
  closeDrawers();
  $('#studyTools').hidden = true;
  $('#toolsToggle').setAttribute('aria-expanded', 'false');
  renderRehearsal();
  $('#rehearsalModal').showModal();
  document.body.classList.add('no-scroll');
}

function closeRehearsal() {
  if ($('#rehearsalModal').open) $('#rehearsalModal').close();
  if (!$('#imageModal').open) document.body.classList.remove('no-scroll');
  (rehearsalTrigger?.getClientRects().length ? rehearsalTrigger : $('#toolsToggle')).focus();
}

/* ==================== Built-in Interactive Widgets ==================== */
const pipeline = [
  ['整页输入', [17, 16, 327, 560], '左侧 Documents 就是真实样本 08。先盯住页顶上方那张小表；程序保留高清原图，稍后还要回来裁剪像素。'],
  ['布局与顺序', [367, 28, 216, 256], '粗阶段布局模块 VRFM 在整页上找框、判类别、排顺序（看 Position & category）。此时只知道这里有一张表，里面的数字还没读。'],
  ['裁图和指令', [370, 324, 474, 90], '按坐标回原图裁出整张表，同时根据 table 类别选中右下的 Table Recognition 指令，两者一起交给 0.9B 识别模型。'],
  ['区域识别', [645, 28, 475, 256], '上方 NaViT 视觉编码器看裁图，经 2 层 MLP 投影给下方 ERNIE-4.5-0.3B 按指令写出表格。外框下方的 0.9B 指这一整套区域识别模型。'],
  ['按序拼回', [1144, 17, 327, 558], '最右侧上半部是带坐标与类别的 JSON，下半部是排好阅读顺序的 Markdown。找回原表，核对第一行跨三列表头是否保真。'],
];

function renderPipeline(root) {
  const index = Number(root.dataset.selected || 0);
  const [name, box, explanation] = pipeline[index];
  const [x, y, w, h] = box;
  const instruction = index === 2 ? '<rect x="877" y="411" width="219" height="42"/>' : '';
  root.innerHTML = `<figure class="widget figure-guide">
    <div class="widget-toolbar"><div class="widget-controls" role="group" aria-label="定位架构图区域">
      ${pipeline.map(([title], i) => `<button type="button" data-pipeline="${i}" aria-pressed="${i === index}">${title}</button>`).join('')}
    </div><span class="widget-label">论文原图 · Figure 3</span></div>
    <button type="button" class="zoom-image" data-zoom="assets/paper/figure-3.png" data-caption="论文 Figure 3 · 完整架构图" aria-label="放大论文架构原图">
      <img src="assets/paper/figure-3.png" width="1488" height="633" alt="左侧整页，上方布局与识别模块，下方裁图和指令，右侧结构化结果" loading="lazy">
      <svg viewBox="0 0 1488 633" aria-hidden="true"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${instruction}</svg>
    </button>
    <div class="guide-copy" aria-live="polite"><b>${name}</b>　${explanation}</div>
    <figcaption>论文 Figure 3 · 橙框为教学定位高亮，点击图片查看高清原图。</figcaption>
  </figure>`;
}

function renderTokens(root) {
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>整页高清 vs 先聚焦有效区域</b><span class="widget-label">教学网格 · 非实测 Token</span></div>
    <div class="widget-body token-demo">${['整页缩小：8 × 8 网格', '整页高清：宽高各翻倍', '先框有效区域再细读'].map((x, j) => `
      <div>
        <div class="token-grid ${j === 2 ? 'focused' : ''}" style="grid-template-columns:repeat(${j === 1 ? 16 : 8},1fr)">
          ${Array.from({ length: j === 1 ? 256 : 64 }, (_, i) => `<i class="${(i % (j === 1 ? 16 : 8)) < (j === 1 ? 10 : 5) && i > (j === 1 ? 32 : 8) && i < (j === 1 ? 190 : 48) ? 'useful' : ''}"></i>`).join('')}
        </div>
        <b>${x}</b>
        <p>${['总格数少，但小字和下标笔画容易糊掉，且外围全是白边。', '清晰度加倍，但方格从 64 暴增至 256（4 倍），白边也跟着暴涨 4 倍。', '浅色格示意可跳过的空白背景；把高分辨率预算集中给有内容的蓝色区域。'][j]}</p>
      </div>`).join('')}
    </div>
  </div>`;
}

const paragraphParts = {
  A: '先找到表格，',
  B: '如果漏掉了表头，',
  C: '再回原图裁剪。',
  D: '后面就读不到列名。',
};

function renderOrder(root) {
  const cross = root.dataset.bad !== 'false';
  const path = cross ? 'ABCD' : 'ACBD';
  const sentences = [...path].map(id => paragraphParts[id]);
  root.innerHTML = `<div class="widget reading-demo">
    <div class="widget-body order-workspace">
      <div class="column-paper" role="img" aria-label="双栏示意，左栏 A、C，右栏 B、D">
        ${Object.entries(paragraphParts).map(([id, words]) => `<div class="paragraph-block"><b>${id}</b>${words}<span>${path.indexOf(id) + 1}</span></div>`).join('')}
      </div>
      <div class="order-summary">
        <div class="widget-controls" role="group" aria-label="切换双栏读法">
          <button type="button" data-order="true" aria-pressed="${cross}">按行横扫</button>
          <button type="button" data-order="false" aria-pressed="${!cross}">按栏阅读</button>
        </div>
        <div aria-live="polite">
          <div class="order-sequence">${[...path].join(' → ')}</div>
          <p>${sentences.slice(0, 2).join('')}<br>${sentences.slice(2).join('')}</p>
          <p class="reading-hint">${cross ? '读到「表格」就跳去了右栏，两句话都断了。切换成按栏阅读试试。' : '先读完左栏操作，再读右栏后果。框和文字一字没改，只纠正了顺序。'}</p>
        </div>
      </div>
    </div>
    <div class="widget-caption">教学示例 · 字母标记固定区域，圆圈数字表示这一读法的先后次序。</div>
  </div>`;
}

function renderComponentMap(root) {
  root.innerHTML = `<figure class="widget component-map">
    <div class="widget-toolbar"><b>论文概念与官方开源 v1 组件对照</b><span class="widget-label">官方实现映射</span></div>
    <div class="widget-body">
      <div class="component-flow">
        <section class="component-stage">
          <p class="muted">整页图像 → 框、类别、阅读顺序</p>
          <h4>粗阶段：找区域并排顺序</h4>
          <dl><dt>论文命名</dt><dd>VRFM · RT-DETR + 6 层 Pointer Network</dd>
            <dt>官方 v1 组件</dt><dd>PP-DocLayoutV2 · PP-DocLayout_plus-L（基于 RT-DETR-L）+ 6 层 Transformer 指针网络</dd></dl>
        </section>
        <div class="component-connector">按框裁图<br>按类别选指令</div>
        <section class="component-stage">
          <p class="muted">局部裁图 + 指令 → 区域内容</p>
          <h4>细阶段：按指令读内容</h4>
          <dl><dt>论文与官方 v1</dt><dd>PaddleOCR-VL-0.9B（NaViT + 2 层 MLP + ERNIE-4.5-0.3B）</dd></dl>
        </section>
      </div>
      <p class="component-merge">将各区域识别结果按粗阶段给出的逻辑顺序拼装，输出整页 JSON 与 Markdown。</p>
    </div>
    <figcaption class="widget-caption">单独加载 0.9B 识别器时，裁图和指令须由调用方提供；评测整页解析需把布局、裁剪、识别与重建全部串联。</figcaption>
  </figure>`;
}

const beforeScores = { AB: 0.82, AC: 0.95, AD: 0.94, BC: 0.14, BD: 0.96, CD: 0.91 };

function renderMatrix(root) {
  const stage = Number(root.dataset.selected || 0);
  const continuous = stage > 0;
  const selected = root.dataset.column || 'B';
  const shuffled = root.dataset.shuffled === 'true';
  const ids = [...(shuffled ? 'DBAC' : 'ABCD')];
  const format = n => continuous ? n.toFixed(2) : String(n);
  function score(row, col) {
    if (row === col) return 0;
    const value = beforeScores[row + col] ?? 1 - beforeScores[col + row];
    return continuous ? value : Number(value > 0.5);
  }
  const sum = col => ids.reduce((total, row) => total + score(row, col), 0);
  const order = [...ids].sort((a, b) => sum(a) - sum(b));
  const others = ids.filter(id => id !== selected);
  const before = others.filter(id => score(id, selected) === 1);
  const count = before.length ? before.join('、') + ' 在它前面' : '它前面没有区域';
  const phases = ['先数 0 和 1', '连续概率', '按列和排序'];
  const explanation = continuous
    ? '每对区域保留连续概率把握：A 先于 B 是 0.82，反过来 B 先于 A 就是 0.18。列和允许小数。'
    : `${count}。所以 ${selected} 前面有 ${before.length} 块，排第 ${before.length + 1}。`;

  root.innerHTML = `<div class="widget score-demo">
    <div class="widget-toolbar">
      <div class="widget-controls" role="group" aria-label="排序计算方式">
        ${phases.map((name, i) => `<button type="button" data-matrix-phase="${i}" aria-pressed="${i === stage}">${name}</button>`).join('')}
      </div>
      <span class="widget-label">教学算例</span>
    </div>
    <div class="widget-body matrix-layout">
      <table class="matrix-table order-scores">
        <caption>点列名，查看谁排在它前面</caption>
        <thead><tr><th scope="col">行／列</th>${ids.map(id => `<th scope="col"><button type="button" data-column="${id}" aria-pressed="${id === selected}">${id}</button></th>`).join('')}</tr></thead>
        <tbody>${ids.map(row => `<tr><th scope="row">${row}</th>${ids.map(col => `<td class="${col === selected ? 'one' : ''}">${row === col ? '—' : format(score(row, col))}</td>`).join('')}</tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">列和</th>${ids.map(col => `<td class="${col === selected ? 'one' : ''}">${format(sum(col))}</td>`).join('')}</tr></tfoot>
      </table>
      <div aria-live="polite">
        <h4>${selected} 列怎么算？</h4>
        <p class="column-sum">${others.map(row => format(score(row, selected))).join(' + ')} = ${format(sum(selected))}</p>
        <p>${explanation}</p>
        ${stage === 2 ? `<p>按列和从小到大排列</p><strong class="order-sequence">${order.join(' → ')}</strong>` : ''}
      </div>
    </div>
    <div class="widget-caption"><button type="button" data-matrix-shuffle>${shuffled ? '恢复输入顺序' : '打乱输入顺序'}</button> 观察打乱输入次序后，各块列和与最终顺序保持不变。</div>
  </div>`;
}

function renderTraining(root) {
  const infer = root.dataset.inference === 'true';
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>${infer ? '推理阶段：参数固定不动，逐页出结果' : '训练阶段：对照真值算损失、更新权重'}</b>
      <div class="widget-controls">
        <button type="button" data-training="false" class="${!infer ? 'active' : ''}" aria-pressed="${!infer}">训练</button>
        <button type="button" data-training="true" class="${infer ? 'active' : ''}" aria-pressed="${infer}">推理</button>
      </div>
    </div>
    <div class="widget-body training-flow">
      <div class="training-lane"><h4>粗阶段：VRFM（定位 + 排序）</h4>
        <div class="flow-step">整页图像 → 边界框、类别、阅读顺序</div>
        ${infer ? '<p>直接输出坐标、类别和顺序，交给裁图和拼装使用。</p><b>全部参数固定</b>' : '<div class="flow-step">预测 ↔ 标注框、类别、成对顺序<small>分别计算检测与 GCE 排序损失</small></div><div class="flow-step">分两阶段更新权重<small>训排序时冻结 RT-DETR 检测核心</small></div>'}
      </div>
      <div class="training-lane"><h4>细阶段：0.9B VLM（区域识别）</h4>
        <div class="flow-step">局部裁图 + 任务指令 → 内容序列</div>
        ${infer ? '<p>按指令生成文本、LaTeX 或 OTSL→HTML，再按序拼回整页。</p><b>全部参数固定</b>' : '<div class="flow-step">生成序列 ↔ 精修参考答案<small>按交叉熵损失逐 Token 纠正错字与结构</small></div><div class="flow-step">29M 预适配 → 2.7M 指令微调<small>Table 1 两阶段均训练全部组件</small></div>'}
      </div>
    </div>
    <div class="widget-caption">教学简化图 · 两条训练线解耦进行，推理时才通过坐标、类别和裁图衔接。</div>
  </div>`;
}

const metricContent = [
  ['文字（Text Edit ↓）', '参考：区域识别', '预测：区域别', '漏了「识」字。Text Edit 计算改对所需最少编辑次数除以较长串长度（此处 1/4 = 0.25），越低越好。'],
  ['公式（Formula CDM ↑）', '参考：x²', '预测：x₂', '符号相近但空间位置不同。CDM 先把公式渲染出来再比对字符与二维位置，避免死比 LaTeX 字符串。'],
  ['表格（TEDS / TEDS-S ↑）', '参考：表头跨两列', '预测：表头拆成两格', 'TEDS 同时考核结构与文字；TEDS-S 专考纯表格结构。即使字全对，拆坏跨列也会掉分。'],
  ['阅读顺序（Order Edit ↓）', '参考：A → C → B → D', '预测：A → B → C → D', '左右栏接错导致块序列重排。注意：Reading Order Edit 单独报告，不计入 v1.5 Overall。'],
];

function renderMetrics(root) {
  const i = Number(root.dataset.selected || 0), x = metricContent[i];
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>同一页可能发生的四类错误</b><span class="widget-label">教学示例 · 理解扣分口径</span></div>
    <div class="widget-body">
      <div class="metric-tabs">${metricContent.map((it, j) => `<button type="button" data-metric="${j}" class="${i === j ? 'active' : ''}" aria-pressed="${i === j}">${it[0]}</button>`).join('')}</div>
      <div class="metric-example"><div><span>参考答案</span><p>${x[1].replace(/^参考：/, '')}</p></div><div><span>错误预测</span><p>${x[2].replace(/^预测：/, '')}</p></div></div>
      <p class="metric-explanation">${x[3]}</p>
    </div>
  </div>`;
}

const resultMetrics = [
  ['Overall ↑', 100, [86.73, 87.02, 90.67, 92.62]],
  ['Text Edit ↓', 0.1, [0.073, 0.094, 0.047, 0.035]],
  ['Formula CDM ↑', 100, [85.79, 88.27, 88.46, 90.90]],
  ['Table TEDS ↑', 100, [81.68, 82.15, 88.22, 90.48]],
  ['Table TEDS-S ↑', 100, [89.48, 86.22, 92.38, 94.19]],
  ['Reading Order Edit ↓', 0.12, [0.073, 0.102, 0.044, 0.043]],
];

function bars(names, values, max, format = x => String(x)) {
  return `<div class="bars">${names.map((n, j) => `<div class="bar-row ${j === names.length - 1 ? 'ours' : ''}"><span>${n}</span><div class="bar-track"><div class="bar-fill" style="width:${(values[j] / max) * 100}%"></div></div><strong>${format(values[j])}</strong></div>`).join('')}</div>`;
}

function renderResults(root) {
  const i = Number(root.dataset.selected || 0), x = resultMetrics[i];
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>主实验 · OmniDocBench v1.5（1,355 页）</b><span class="widget-label">论文真实数据 · Table 2</span></div>
    <div class="widget-body">
      <div class="metric-tabs">${resultMetrics.map((it, j) => `<button type="button" data-result="${j}" class="${i === j ? 'active' : ''}" aria-pressed="${i === j}">${it[0]}</button>`).join('')}</div>
      ${bars(['PP-StructureV3', 'Qwen2.5-VL-72B', 'MinerU2.5', 'PaddleOCR-VL-L'], x[2], x[1], n => n.toFixed(i === 1 || i === 5 ? 3 : 2))}
      <div class="bar-scale">横轴从 0 起，满格 ${x[1]}。${x[0].includes('↓') ? '误差类指标越低越好，短柱更优。' : '质量类指标越高越好。'}</div>
    </div>
    <div class="widget-caption">论文官方基准结果（非本地 8 页实测）。</div>
  </div>`;
}

function renderAblation(root) {
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>固定同一套 0.9B 识别器，替换布局模块</b><span class="widget-label">论文真实数据 · Table S2</span></div>
    <div class="widget-body comparison-grid">
      <div class="comparison-cell"><h4>PP-DocLayout（旧布局）</h4><strong>89.96</strong><p>Acc.(%) · 页均 2,347 视觉 Token</p></div>
      <div class="comparison-cell"><h4>VRFM（本文布局排序模块）</h4><strong>92.62</strong><p>Acc.(%) · 页均 2,561 视觉 Token（+2.66 分）</p></div>
    </div>
    <div class="widget-caption">补充材料 Table S2 整套替换了布局方案，不能将 +2.66 分单独归因给 Pointer Network。</div>
  </div>`;
}

function renderEfficiency(root) {
  const mem = root.dataset.memory === 'true';
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>吞吐量与平均显存分别比较</b><span class="widget-label">论文真实数据 · Table 7</span></div>
    <div class="widget-body">
      <div class="metric-tabs">
        <button type="button" data-efficiency="false" class="${!mem ? 'active' : ''}" aria-pressed="${!mem}">页面吞吐 ↑</button>
        <button type="button" data-efficiency="true" class="${mem ? 'active' : ''}" aria-pressed="${mem}">平均显存 ↓</button>
      </div>
      ${bars(['MinerU2.5', 'PaddleOCR-VL-L'], mem ? [41.9, 42.1] : [1.0574, 1.6192], mem ? 50 : 2, x => x.toFixed(mem ? 1 : 4))}
      <div class="bar-scale">单位：${mem ? 'GB（两者相近，约 42 GB）。' : 'pages/s（吞吐提高约 53.1%）。'}</div>
    </div>
    <div class="widget-caption">测量条件：单张 A100 + vLLM 0.10.2 + PDF batch=512，不能直接外推为消费级单卡原生单页速度。</div>
  </div>`;
}

function renderReproduction(root) {
  const def = Number(root.dataset.defaultSec || 16.1);
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>用实测单页耗时估算全量复现工作量</b><span class="widget-label">规划工具 · 默认填入 3090 实测均值</span></div>
    <div class="widget-body">
      <label class="repro-calc">单页平均耗时 <input type="number" value="${def}" min="0.1" max="3600" step="0.1" data-repro-seconds aria-label="平均每页秒数"> 秒／页</label>
      <div class="repro-result">
        <div><strong data-full-time>${(1355 * def / 3600).toFixed(2)} 小时</strong><span>1,355 页全量纯推理</span></div>
        <div><strong data-sub-time>${(180 * def / 60).toFixed(1)} 分钟</strong><span>180 页分层子集纯推理</span></div>
      </div>
      <p class="muted">默认 ${def} 秒来自 RTX 3090 原生（batch=1）8 页热启动实测均值；还需另计公式 CDM 渲染评测时间。</p>
    </div>
  </div>`;
}

function renderFailures(root) {
  const mode = root.dataset.failure || 'normal';
  const messages = {
    normal: '正常路径：粗阶段把所有内容框全、排好序并完整裁剪，细阶段 0.9B 逐块读准后按序拼回整页。',
    missing: '漏检表格：下游 0.9B 压根收不到这块像素，无法凭空补回。排查须查 layout_det_res.boxes 中对应类别、该类别实际配置阈值（本次 PaddleX 部分类别为 0.4、部分为 0.5）与 score。',
    crop: '错裁公式：边界框上移或缩窄切掉了下标或表头。先按 block_bbox 回原图核对裁剪范围，再检查识别文本。',
    order: '阅读错序：每块字都认对了，但左右栏穿插或跨栏表位置错位。排查应查 parsing_res_list 顺序与合并逻辑，而非只重跑识别模型。',
  };
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>故障推演：改变上游一环，追踪错误会传到哪里</b><span class="widget-label">机制示意 · 配合样本 08 JSON 排查</span></div>
    <div class="widget-body">
      <div class="metric-tabs">${[['normal', '正常流程'], ['missing', '上游漏检表格'], ['crop', '边界框错裁'], ['order', '阅读错序']].map(([k, v]) => `<button type="button" data-failure="${k}" class="${mode === k ? 'active' : ''}" aria-pressed="${mode === k}">${v}</button>`).join('')}</div>
      <div class="failure-path">${['整页原图', 'VRFM 定位与排序', '按框裁图', '0.9B 区域识别', '整页组装'].map((s, i) => `<span class="${(mode === 'missing' && i >= 1) || (mode === 'crop' && i >= 2) || (mode === 'order' && (i === 1 || i === 4)) ? 'broken' : ''}">${s}</span>${i < 4 ? '<i>→</i>' : ''}`).join('')}</div>
      <p class="failure-explanation" aria-live="polite">${messages[mode]}</p>
    </div>
  </div>`;
}

const renderers = Object.assign({
  'component-map': renderComponentMap,
  pipeline: renderPipeline,
  tokens: renderTokens,
  order: renderOrder,
  matrix: renderMatrix,
  training: renderTraining,
  metrics: renderMetrics,
  results: renderResults,
  ablation: renderAblation,
  efficiency: renderEfficiency,
  reproduction: renderReproduction,
  failures: renderFailures,
}, window.V4_WIDGETS || {}, window.TEACHING_RENDERERS || {});

function hydrate() {
  document.querySelectorAll('[data-widget]').forEach(x => renderers[x.dataset.widget]?.(x));
}

function renderAll() {
  renderNav();
  $('#main').innerHTML = homeHTML() + '<section class="view-panel report-view" id="view-report" aria-label="课堂汇报模式" hidden></section>' + modules.map(moduleHTML).join('');
  renderReportView();
  hydrate();
  modules.forEach((m, mi) => (m.quiz || []).forEach((q, qi) => {
    const v = state.answers[m.id + '-' + qi];
    if (Number.isInteger(v) && v >= 0 && v < q.opts.length) answer(mi, qi, v, false);
  }));
  updateProgress();
  updateChallengeCount();
}

/* ==================== Event Listeners ==================== */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.deck) return setDeckVersion(b.dataset.deck);
  if (b.hasAttribute('data-open-reference')) {
    if ($('#referenceToggle').getAttribute('aria-expanded') !== 'true') toggleReference();
    $('#reference').scrollTop = 0;
    return;
  }
  if (b.hasAttribute('data-copy-code')) {
    const code = b.closest('.code-card')?.querySelector('code')?.textContent || '';
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => toast('已复制到剪贴板。')).catch(() => toast('复制失败，请手动选中复制。'));
    return;
  }
  if (b.hasAttribute('data-rehearse-module')) return openRehearsal(b, Number(b.dataset.rehearseModule));
  if (b.hasAttribute('data-rehearse')) return openRehearsal(b);
  if (b.hasAttribute('data-close-rehearsal')) return closeRehearsal();
  if (b.hasAttribute('data-rehearsal-slide')) return switchRehearsalSlide(Number(b.dataset.rehearsalSlide));
  if (b.hasAttribute('data-challenge-overlay')) {
    const overlay = $('#challenge .challenge-overlay');
    const visible = overlay.hasAttribute('hidden');
    overlay.toggleAttribute('hidden', !visible);
    b.setAttribute('aria-pressed', String(visible));
    b.textContent = visible ? '隐藏参考框' : '在图上显示参考框';
    return;
  }
  if (b.hasAttribute('data-ppt-jump')) {
    const wide = window.innerWidth > 1450;
    go(Number(b.dataset.pptJump), !wide);
    if (wide) {
      $('#main').scrollIntoView({ block: 'start' });
      const slide = $('#reference-page-' + b.dataset.pptPage);
      if (slide) $('#reference').scrollTop = slide.offsetTop;
    }
    return;
  }
  if (b.hasAttribute('data-go')) return go(b.dataset.go);
  if (b.dataset.done) return toggleDone(b.dataset.done);
  if (b.hasAttribute('data-answer')) return answer(+b.dataset.module, +b.dataset.quiz, +b.dataset.answer);
  if (b.dataset.zoom) return openModal(b.dataset.zoom, b.dataset.caption || '高清原图', b);
  if (b.hasAttribute('data-close-ref')) return toggleReference();
  if (b.dataset.clear) {
    state.notes[b.dataset.clear] = '';
    const ta = document.querySelector(`[data-note="${b.dataset.clear}"]`);
    if (ta) ta.value = '';
    save();
    return;
  }

  const root = b.closest('[data-widget]');
  if (!root) return;
  for (const [attr, key, wname] of [
    ['data-rp-sample', 'sample', 'real-pipeline'],
    ['data-rp-view', 'view', 'real-pipeline'],
    ['data-rp-block', 'block', 'real-pipeline'],
    ['data-rp-htmlsrc', 'htmlSrc', 'real-pipeline'],
    ['data-eg-idx', 'idx', 'exp-gallery'],
    ['data-eg-tab', 'tab', 'exp-gallery'],
    ['data-ls-mode', 'mode', 'latency-scatter'],
    ['data-ls-sel', 'sel', 'latency-scatter'],
    ['data-oc-sample', 'sample', 'ocr-compare'],
    ['data-oc-htmlsrc', 'htmlSrc', 'ocr-compare'],
    ['data-ei-case', 'case', 'error-inspector'],
  ]) {
    if (b.hasAttribute(attr)) {
      root.dataset[key] = b.getAttribute(attr);
      if (attr === 'data-rp-sample') { delete root.dataset.block; root.dataset.htmlSrc = 'false'; }
      if (attr === 'data-rp-block') root.dataset.htmlSrc = 'false';
      if (attr === 'data-oc-sample') root.dataset.htmlSrc = 'false';
      renderers[wname]?.(root);
      return;
    }
  }
  for (const [attr, key, fn] of [
    ['data-pipeline', 'selected', renderPipeline],
    ['data-column', 'column', renderMatrix],
    ['data-matrix-phase', 'selected', renderMatrix],
    ['data-order', 'bad', renderOrder],
    ['data-training', 'inference', renderTraining],
    ['data-metric', 'selected', renderMetrics],
    ['data-result', 'selected', renderResults],
    ['data-efficiency', 'memory', renderEfficiency],
    ['data-failure', 'failure', renderFailures],
  ]) {
    if (b.hasAttribute(attr)) {
      root.dataset[key] = b.getAttribute(attr);
      fn(root);
      root.querySelector(`[${attr}="${root.dataset[key]}"]`)?.focus({ preventScroll: true });
      return;
    }
  }
  if (b.hasAttribute('data-matrix-shuffle')) {
    root.dataset.shuffled = String(root.dataset.shuffled !== 'true');
    renderMatrix(root);
    root.querySelector('[data-matrix-shuffle]')?.focus({ preventScroll: true });
  }
});

document.addEventListener('click', e => {
  if (e.target.closest('.sidebar a')) closeDrawers();
  const rp = e.target.closest('[data-rp-block]');
  if (rp && rp.tagName !== 'BUTTON') {
    const root = rp.closest('[data-widget]');
    if (root) {
      root.dataset.block = rp.getAttribute('data-rp-block');
      root.dataset.htmlSrc = 'false';
      renderers['real-pipeline']?.(root);
    }
    return;
  }
  const pt = e.target.closest('[data-ls-sel]');
  if (pt) {
    const root = pt.closest('[data-widget]');
    if (root) {
      root.dataset.sel = pt.getAttribute('data-ls-sel');
      renderers['latency-scatter']?.(root);
    }
  }
});

document.addEventListener('input', e => {
  if (e.target.dataset.rehearsalNote) {
    const id = e.target.dataset.rehearsalNote;
    state.notes[id] = e.target.value;
    const target = document.querySelector(`[data-note="${id}"]`);
    if (target) target.value = e.target.value;
    save();
    $('#rehearsalSave').textContent = '已同步到本节练习笔记。';
  }
  if (e.target.dataset.note) {
    state.notes[e.target.dataset.note] = e.target.value;
    save();
  }
  if (e.target.hasAttribute('data-repro-seconds')) {
    const root = e.target.closest('[data-widget]'), s = Number(e.target.value);
    root.querySelector('[data-full-time]').textContent = s > 0 ? (1355 * s / 3600).toFixed(2) + ' 小时' : '请填正数';
    root.querySelector('[data-sub-time]').textContent = s > 0 ? (180 * s / 60).toFixed(1) + ' 分钟' : '请填正数';
  }
});

document.addEventListener('change', e => {
  const id = e.target.dataset.check;
  if (!id) return;
  state.checks[id] = e.target.checked;
  save();
  if (e.target.closest('#challenge')) updateChallengeCount();
  const rubric = e.target.closest('.rehearsal-rubric');
  if (rubric) {
    const total = rubric.querySelectorAll('input').length;
    const score = rubric.querySelectorAll('input:checked').length;
    $('#rehearsalModal [data-rubric-score]').textContent = `${score} / ${total}`;
  }
});

$('#referenceToggle').addEventListener('click', toggleReference);
$('#navToggle').addEventListener('click', () => {
  const open = !$('#layout').classList.contains('nav-open');
  closeDrawers();
  $('#layout').classList.toggle('nav-open', open);
  $('#drawerShade').hidden = !open;
  $('#navToggle').setAttribute('aria-expanded', String(open));
});
$('#navClose').addEventListener('click', closeDrawers);
$('#drawerShade').addEventListener('click', closeDrawers);
$('#rehearsalToggle').addEventListener('click', e => openRehearsal(e.currentTarget));
$('#rehearsalModal').addEventListener('cancel', e => { e.preventDefault(); closeRehearsal(); });
$('#toolsToggle').addEventListener('click', () => {
  const open = $('#studyTools').hidden;
  $('#studyTools').hidden = !open;
  $('#toolsToggle').setAttribute('aria-expanded', String(open));
});
$('#exportProgress').addEventListener('click', exportProgress);
$('#importProgress').addEventListener('change', async e => {
  try {
    const file = e.target.files[0];
    if (!file) return;
    const incoming = JSON.parse(await file.text());
    if (!incoming || !Array.isArray(incoming.done) || !incoming.notes || typeof incoming.notes !== 'object') throw Error('bad');
    state = {
      ...state,
      done: [...state.done, ...incoming.done],
      notes: { ...state.notes, ...incoming.notes },
      answers: { ...state.answers, ...incoming.answers },
      checks: { ...state.checks, ...incoming.checks },
      lastModule: incoming.lastModule || state.lastModule,
      deckVersion: incoming.deckVersion || state.deckVersion,
    };
    normalize();
    save();
    renderAll();
    goToHash(false);
    toast('学习记录已合并。');
  } catch (err) {
    toast('无法读取这份文件，请选择从本课程导出的 JSON。');
  }
  e.target.value = '';
});
$('#printCourse').addEventListener('click', () => window.print());
$('#resetProgress').addEventListener('click', () => {
  if (!confirm('确定清除本浏览器保存的进度、测验、练习和自评吗？可先导出备份。')) return;
  state = { done: [], notes: {}, answers: {}, checks: {}, lastModule: 'm0a', deckVersion: 'is' };
  save();
  renderAll();
  showHome(true, true);
});
$('#modalClose').addEventListener('click', closeModal);
$('#imageModal').addEventListener('cancel', () => {
  if (!$('#rehearsalModal').open) document.body.classList.remove('no-scroll');
  lastZoomTrigger?.focus();
});
$('#zoomIn').addEventListener('click', () => { zoom = Math.min(4, zoom + 0.5); applyZoom(); });
$('#zoomOut').addEventListener('click', () => { zoom = Math.max(0.5, zoom - 0.5); applyZoom(); });

document.addEventListener('keydown', e => {
  const region = e.target.closest('g[data-rp-block]');
  if (region && ['Enter', ' '].includes(e.key)) {
    e.preventDefault();
    const root = region.closest('[data-widget]');
    const id = region.dataset.rpBlock;
    region.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    root?.querySelector(`g[data-rp-block="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (e.key === 'Escape') {
    closeDrawers();
    $('#studyTools').hidden = true;
    $('#toolsToggle').setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', () => goToHash());
window.addEventListener('resize', () => {
  applyZoom();
  if (window.innerWidth > 1450) {
    closeDrawers();
    $('#referenceToggle').setAttribute('aria-expanded', String(!$('#layout').classList.contains('reference-closed')));
  }
});

renderAll();
goToHash(false);
$('#referenceToggle').setAttribute('aria-expanded', 'false');
