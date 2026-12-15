/* V3 extends the V2 module renderer. Module IDs and the V2 storage key stay stable. */
'use strict';
const KEY='paddleocr-vl-study-progress-v2';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={done:[],notes:{},answers:{},checks:{},lastModule:'m1',deckVersion:'is'};
try{const old=JSON.parse(localStorage.getItem(KEY)||'{}');if(old&&typeof old==='object')Object.assign(state,old);}catch(e){}
if(state.deckVersion!=='is'&&state.deckVersion!=='ml')state.deckVersion='is';
window.__getStudyNotes=()=>state.notes;
function getDeckSlides(m){return state.deckVersion==='ml'?(m.slidesMl||m.slidesData||[]):(m.slidesIs||m.slidesData||[]);}
function moduleLabel(m){return m.id.toUpperCase();}
function pageLabel(n){return 'P'+String(n).padStart(2,'0');}
function getDeckLabel(m){return getDeckSlides(m).map(s=>pageLabel(s.n)).join('、')||'无对应课件页';}
function updateDeckLabels(){document.querySelectorAll('[data-module-pages]').forEach(el=>{
  const m=modules.find(item=>item.id===el.dataset.modulePages);
  el.textContent=getDeckLabel(m);
});}
function deckTitle(){return state.deckVersion==='ml'?'机器学习方法（14 页）':'智能信息系统（25 页）';}
function normalize(){state.done=Array.isArray(state.done)?[...new Set(state.done.filter(x=>modules.some(m=>m.id===x)))]:[];for(const key of ['notes','answers','checks'])if(!state[key]||typeof state[key]!=='object'||Array.isArray(state[key]))state[key]={};}
normalize();
let current=0,zoom=1,modalMinWidth=0,lastZoomTrigger=null,toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4000);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('浏览器未允许保存。可从学习工具导出记录。');}updateProgress();}
function renderSprintBar(){const bar=$('#sprintBar');if(!bar)return;const d=id=>state.done.includes(id);const stages=[
 {title:'1. 零基础前导与问题背景',sub:'前导 01–02 + M1–M2：OCR、PaddleOCR 体系与核心矛盾',mins:'45 分钟',ids:['m0a','m0b','m1','m2']},
 {title:'2. 核心方法与训练',sub:'M3–M7：整体架构、检测、排序、0.9B 细读与训练',mins:'55 分钟',ids:['m3','m4','m5','m6','m7']},
 {title:'3. 论文实验与真机复现',sub:'M8–M12：设计三问、3090 环境、8 页对照与错例',mins:'65 分钟',ids:['m8','m9','m10','m11','m12']},
 {title:'4. 25 页脱稿与答辩演练',sub:'新版 25 页 PPT、8 题实验追问与最终挑战',mins:'40 分钟',action:'rehearse'}
];const doneCount=stages.filter(st=>st.ids?st.ids.every(d):(Object.keys(state.checks).filter(k=>(k.startsWith('challenge-')||k.includes('-rubric-'))&&state.checks[k]).length>=4)).length;bar.innerHTML=`<div class="sprint-head"><span><b>汇报准备路线</b> · ${doneCount} / 4 完成</span><span class="muted">点击阶段，继续学习或进入演练</span></div><div class="sprint-grid">${stages.map(st=>{const done=st.ids?st.ids.every(d):(Object.keys(state.checks).filter(k=>(k.startsWith('challenge-')||k.includes('-rubric-'))&&state.checks[k]).length>=4);const nextId=st.ids?(st.ids.find(x=>!d(x))||st.ids[0]):'challenge';const ratio=st.ids?`${st.ids.filter(d).length}/${st.ids.length} 模块`:'进入演练/挑战';return `<button type="button" class="sprint-step ${done?'done':''}" data-sprint-jump="${st.action||nextId}"><strong>${done?'✓ ':''}${st.title}</strong><small>${st.sub}</small><em>${st.mins} · ${ratio}</em></button>`;}).join('')}</div>`;}
function updateProgress(){const total=modules.length,n=state.done.length;$('#progressText').textContent=`${n} / ${total} 已完成`;$('#progressPercent').textContent=`${Math.round(n/total*100)}%`;$('#progressFill').style.width=n/total*100+'%';$('.progress-track').setAttribute('aria-valuemax',total);$('.progress-track').setAttribute('aria-valuenow',n);document.querySelectorAll('.nav-item').forEach((b,i)=>{const done=state.done.includes(modules[i].id);b.classList.toggle('done',done);b.querySelector('.nav-num').textContent=moduleLabel(modules[i]);});renderSprintBar();}
function renderNav(){
  let lastPart='';
  $('#sideNav').innerHTML=modules.map((m,i)=>{
    const heading=m.part&&m.part!==lastPart?`<div class="nav-part-label">${esc(m.part)}</div>`:'';
    lastPart=m.part;
    return heading+`<button class="nav-item" data-go="${i}"><span class="nav-num">${moduleLabel(m)}</span><span class="nav-name">${esc(m.shortTitle)}</span></button>`;
  }).join('');
}
function setDeckVersion(ver){if(ver!=='is'&&ver!=='ml')return;state.deckVersion=ver;document.querySelectorAll('[data-deck]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.deck===ver)));updateDeckLabels();document.querySelectorAll('.nav-item').forEach((x,j)=>{x.classList.toggle('active',current===j);if(current===j)x.setAttribute('aria-current','step');});save();renderReference(modules[current]);if($('#rehearsalModal').open)renderRehearsal(0);toast(`已切换至：${deckTitle()}`);}
function quizOrder(q){return q.displayOrder||q.opts.map((_,i)=>i);}
function quizHTML(m,mi){return m.quiz.map((q,qi)=>`<div class="question" data-question="${qi}"><p>${qi+1}. ${esc(q.q)}</p>${quizOrder(q).map((oi,di)=>`<button class="option" data-answer="${oi}" data-module="${mi}" data-quiz="${qi}">${String.fromCharCode(65+di)}. ${esc(q.opts[oi])}</button>`).join('')}<div class="feedback" id="fb-${mi}-${qi}" aria-live="polite"></div></div>`).join('');}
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
    <h3 id="challenge-title" tabindex="-1">最终挑战：独立解析一张陌生文档</h3>
    <p>试着把学过的流程用在这页上。拿一张纸圈区域、画阅读路径，再记录你的判断。做完一道题，就勾选“已独立完成”，然后展开参考答案对照。</p>
    <figure class="challenge-figure">
      <div class="challenge-page">
        <button class="zoom-image" data-zoom="${challengePage}" data-caption="最终挑战 · 合成练习页" aria-label="放大挑战文档">
          <img src="${challengePage}" alt="双栏练习文档，标题为 Reading Across a Wide Table" loading="lazy">
        </button>
        <svg class="challenge-overlay" viewBox="0 0 660 810" aria-hidden="true" hidden>
          ${challengeRegions.map(([x, y, w, h, label]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><circle cx="${x + 5}" cy="${y + 5}" r="14"/><text x="${x + 5}" y="${y + 10}">${label}</text>`).join('')}
        </svg>
      </div>
      <figcaption>课程合成练习页，表中的分数是虚构数据。点击页面可放大。</figcaption>
    </figure>
    <details class="optional-detail">
      <summary>查看文档文字描述</summary>
      <p>页顶是标题。上半页分两栏：左边介绍评分方法，文后有公式；右边说明怎样比较页面，并提示看 Table 1。页面中部有一张横跨两栏的表，Page score 表头盖住两列。下半页左边接着讨论表中结果，右边有柱状图和下方的图注。</p>
    </details>
    <details class="optional-detail">
      <summary>圈好以后，对照参考区域和路径</summary>
      <button data-challenge-overlay aria-pressed="false">在图上显示参考框</button>
      <p>参考路径从 1 到 8。1 标题 → 2 左上正文 → 3 公式 → 4 右上正文 → 5 跨栏表格 → 6 左下正文 → 7 图表 → 8 图注。</p>
    </details>
    <p class="challenge-count" aria-live="polite"><b data-challenge-count>0 / ${items.length}</b> 已独立完成。勾选记录练习进度，对照参考要点判断有没有漏讲。</p>
    <ol class="challenge-questions">${items.map((item, i) => {
      const id = `challenge-${i + 1}`;
      const [module, label] = item.review;
      return `<li>
        <h4>${esc(item.prompt)}</h4>
        <textarea data-note="${id}" aria-label="第 ${i + 1} 题的作答" rows="2" placeholder="记下你的判断或画图要点">${esc(state.notes[id] || '')}</textarea>
        <label class="challenge-check"><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}> 已独立完成</label>
        <details class="optional-detail"><summary>查看参考要点</summary><p>${esc(item.answer)}</p><a href="#${module}">${esc(label)}</a></details>
      </li>`;
    }).join('')}</ol>
  </section>`;
}

function updateChallengeCount() {
  const checks = [...document.querySelectorAll('#challenge input[data-check]')];
  $('#challenge [data-challenge-count]').textContent = `${checks.filter(box => box.checked).length} / ${checks.length}`;
}

function showChallenge() {
  go(modules.length - 1, false, '#challenge');
  $('#challenge-title').focus();
  $('#challenge').scrollIntoView({block: 'start'});
}

function rehearsalRubricHTML(module) {
  const score = module.rehearsalRubric.filter((_, i) => state.checks[`${module.id}-rubric-${i}`]).length;
  return `<details class="rehearsal-hints">
    <summary>讲完后逐项自评</summary>
    <p>讲清一项记 1 分。自评 <output data-rubric-score aria-live="polite">${score} / ${module.rehearsalRubric.length}</output>。</p>
    <ul class="rehearsal-rubric">${module.rehearsalRubric.map((line, i) => {
      const id = `${module.id}-rubric-${i}`;
      return `<li><label><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}> ${esc(line)}</label></li>`;
    }).join('')}</ul>
  </details>`;
}

function moduleHTML(m,i){const done=state.done.includes(m.id);return `<article class="module" id="${m.id}" aria-labelledby="title-${m.id}">
 <header class="module-head"><div class="module-kicker">${moduleLabel(m)} · ${esc(m.part||'')}</div><h2 id="title-${m.id}">${esc(m.title)}</h2><p class="module-sub">${esc(m.lead)}</p><div class="module-meta"><span class="module-pages">课件 <span data-module-pages="${m.id}">${esc(getDeckLabel(m))}</span></span><span>建议学习：${esc(m.duration)}</span></div></header>
 <div class="article">${m.sections.map(s=>`<section class="lesson-section"${s.anchor ? ` id="${esc(s.anchor)}"` : ''}><h3>${esc(s.title)}</h3>${s.body}</section>`).join('')}
 <div class="goal goal-after"><b>学完试着讲：</b>${esc(m.goal)}</div>
 <div class="takeaway">${esc(m.takeaway)}</div>
 <section class="talk-card"><div class="talk-label">课堂讲法</div><div class="reference-copy"><p>${esc(m.talk)}</p></div><button class="reveal-reference" data-reveal>展开或收起讲述参考</button></section>
 <div class="bridge"><b>${i===modules.length-1?'最后练一遍：':'下一步：'}</b>${esc(m.bridge)}</div>
 <section class="quiz-card"><h3>用几道题检查理解</h3><p class="muted"><small>选完可以看解析，也可以再答一次。</small></p>${quizHTML(m,i)}</section>
 <section class="practice-card"><h3>合上提示，试着讲一遍</h3><p>${esc(m.practice)}</p><textarea data-note="${m.id}" aria-label="模块 ${i+1} 脱稿练习记录" placeholder="讲完以后，记一下自己在哪一步卡住了。">${esc(state.notes[m.id]||'')}</textarea><div class="practice-actions"><span class="muted">演练会打开本节 PPT，讲完可以对照参考要点。</span><button data-rehearse aria-haspopup="dialog" aria-controls="rehearsalModal">进入脱稿演练</button><button data-clear="${m.id}">清空本节练习</button></div><div class="self-check">${['不看参考能讲清','能解释输入与输出','能回答一个追问'].map((s,j)=>`<label><input type="checkbox" data-check="${m.id}-${j}" ${state.checks[m.id+'-'+j]?'checked':''}>${s}</label>`).join('')}</div></section>
 <div class="module-controls"><button data-go="${i-1}" ${i===0?'disabled':''}>← 上一模块</button><button class="complete-btn ${done?'done':''}" data-done="${m.id}">${done?'✓ 已完成':'标记本模块完成'}</button>${m.challenge ? '<a class="challenge-entry" href="#challenge">开始最终挑战 →</a>' : `<button data-go="${i+1}">下一模块 →</button>`}</div>${m.challenge ? challengeHTML(m.challenge) : ''}</div></article>`;}
function renderReference(m){
  const root=$('#reference');
  const keepPagesOpen=root.querySelector('.reference-pages')?.open;
  const slides=getDeckSlides(m);
  const pageTargets=new Map();
  modules.forEach((mod,index)=>getDeckSlides(mod).forEach(slide=>{
    const targets=pageTargets.get(slide.n)||[];
    targets.push({mod,index});
    pageTargets.set(slide.n,targets);
  }));
  const pages=[...pageTargets.keys()].sort((a,b)=>a-b);
  const pageButtons=pages.map(n=>{
    const targets=pageTargets.get(n);
    const links=targets.map(({mod,index})=>`<button type="button" class="ppt-pill ${mod===m?'active':''}" data-ppt-jump="${index}" data-ppt-page="${n}">${targets.length===1?pageLabel(n):moduleLabel(mod)+' '+esc(mod.shortTitle)}</button>`).join('');
    return targets.length===1?links:`<details class="ppt-overlap"><summary>${pageLabel(n)} · ${targets.length} 节</summary>${links}</details>`;
  }).join('');
  root.innerHTML=`<div class="reference-header"><h3>PPT 对照</h3><button class="quiet-button" data-close-ref aria-label="收起 PPT 对照">×</button></div>
    <div class="deck-switch" role="group" aria-label="选择课件">
      <button type="button" data-deck="is" aria-pressed="${state.deckVersion==='is'}">智能信息 25 页</button>
      <button type="button" data-deck="ml" aria-pressed="${state.deckVersion==='ml'}">机器学习 14 页</button>
    </div>
    <p class="muted">${moduleLabel(m)} · ${esc(getDeckLabel(m))}</p>
    <details class="reference-pages" ${keepPagesOpen?'open':''}><summary>按页码找知识点</summary><div class="ppt-jump-grid">${pageButtons}</div></details>
    ${slides.map(s=>`<figure id="reference-page-${s.n}"><button type="button" class="zoom-image" data-zoom="${s.img}" data-caption="${deckTitle()} · ${pageLabel(s.n)}" aria-label="放大 PPT 第 ${s.n} 页"><img src="${s.img}" alt="PPT 第 ${s.n} 页" loading="lazy"></button><figcaption>${pageLabel(s.n)} · 点击放大</figcaption>${slideCorrection(s.n)}</figure>`).join('')}
    <details><summary>本节的事实依据</summary><ul>${m.refs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
}
function go(i,scroll=true,hash){i=Math.min(modules.length-1,Math.max(0,Number(i)||0));current=i;document.querySelectorAll('.module').forEach((x,j)=>{x.classList.toggle('active',i===j);x.hidden=i!==j;});document.querySelectorAll('.nav-item').forEach((x,j)=>{x.classList.toggle('active',i===j);if(i===j)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');});renderReference(modules[i]);state.lastModule=modules[i].id;save();history.replaceState(null,'',hash||'#'+modules[i].id);closeDrawers();if(scroll)$('#main').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
function toggleDone(id){state.done=state.done.includes(id)?state.done.filter(x=>x!==id):[...state.done,id];save();const b=document.querySelector(`[data-done="${id}"]`);b.classList.toggle('done',state.done.includes(id));b.textContent=state.done.includes(id)?'✓ 已完成':'标记本模块完成';}
function answer(moduleIndex, questionIndex, selected, saveAnswer = true) {
  const module = modules[moduleIndex];
  const question = module.quiz[questionIndex];
  const feedback = document.getElementById(`fb-${moduleIndex}-${questionIndex}`);
  feedback.parentElement.querySelectorAll('.option').forEach(button => {
    const index = Number(button.dataset.answer);
    button.classList.toggle('correct', index === question.a);
    button.classList.toggle('wrong', index === selected && selected !== question.a);
    button.setAttribute('aria-pressed', index === selected);
  });

  const outcome = selected === question.a ? '答对了。' : '再看看下面的解释。';
  const otherOptions = quizOrder(question).flatMap((index, displayIndex) => {
    const reason = question.wrongReasons[index];
    return reason ? [`<p><b>${String.fromCharCode(65 + displayIndex)}.</b> ${esc(reason)}</p>`] : [];
  });
  feedback.innerHTML = `<p><b>${outcome}</b> ${esc(question.why)}</p>${otherOptions.join('')}`;
  feedback.classList.add('show');
  if (saveAnswer) {
    state.answers[`${module.id}-${questionIndex}`] = selected;
    save();
  }
}
function closeDrawers(){const l=$('#layout');l.classList.remove('nav-open');if(window.innerWidth<=1450)l.classList.remove('reference-open');$('#drawerShade').hidden=true;$('#navToggle').setAttribute('aria-expanded','false');if(window.innerWidth<=1450)$('#referenceToggle').setAttribute('aria-expanded','false');}
function toggleReference(){const l=$('#layout');if(window.innerWidth>1450){l.classList.toggle('reference-closed');$('#referenceToggle').setAttribute('aria-expanded',!l.classList.contains('reference-closed'));}else{const open=!l.classList.contains('reference-open');closeDrawers();l.classList.toggle('reference-open',open);$('#drawerShade').hidden=!open;$('#referenceToggle').setAttribute('aria-expanded',open);}}
function openModal(src,caption,trigger){lastZoomTrigger=trigger;zoom=1;modalMinWidth=trigger?.matches('[data-doc-zoom], .challenge-page [data-zoom]')?600:trigger?.closest('#rehearsalModal')?720:0;$('#modalImg').src=src;$('#modalImg').alt=caption;$('#modalCaption').textContent=caption;$('#imageModal').showModal();document.body.classList.add('no-scroll');$('#modalImg').onload=applyZoom;if($('#modalImg').complete)applyZoom();}
function applyZoom(){const img=$('#modalImg'),can=$('#modalCanvas');if(!img.naturalWidth)return;const fit=Math.max(modalMinWidth,Math.min(can.clientWidth-40,img.naturalWidth));img.style.width=Math.round(fit*zoom)+'px';$('#zoomLevel').textContent=Math.round(zoom*100)+'%';}
function closeModal(){if($('#imageModal').open)$('#imageModal').close();if(!$('#rehearsalModal').open)document.body.classList.remove('no-scroll');lastZoomTrigger?.focus();}
function exportProgress(){const blob=new Blob([JSON.stringify({format:'paddleocr-vl-study-progress',version:3,...state},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='PaddleOCR-VL-学习进度.json';a.click();URL.revokeObjectURL(a.href);toast('已导出学习记录。');}
const paperRegions=[{id:'T',label:'标题',x:47,y:36,w:506,h:65},{id:'A',label:'正文',x:47,y:123,w:233,h:175},{id:'B',label:'公式',x:47,y:318,w:233,h:63},{id:'C',label:'表格',x:47,y:410,w:233,h:183},{id:'D',label:'正文',x:319,y:123,w:234,h:148},{id:'E',label:'图表',x:319,y:306,w:234,h:207},{id:'F',label:'图注',x:319,y:529,w:234,h:65}];
function documentSVG(stage,selected='C',regions=paperRegions){const lines=(x,y,n,w)=>Array.from({length:n},(_,i)=>`<line x1="${x}" y1="${y+i*16}" x2="${x+w-(i===n-1?40:0)}" y2="${y+i*16}" stroke="#8190a2" stroke-width="2"/>`).join('');return `<svg class="document-sheet ${stage>=1?'boxes':''} ${stage>=2?'categories':''} ${stage>=3?'ordered':''}" viewBox="0 0 600 680" role="img" aria-label="贯穿课程的教学文档，包含标题、双栏正文、公式、表格、图表和图注"><rect x="1" y="1" width="598" height="678" fill="white"/><text x="300" y="60" text-anchor="middle" font-size="20" font-family="Georgia" fill="#26394d">Learning from Document Regions</text><text x="300" y="86" text-anchor="middle" font-size="11" fill="#687f96">A teaching document · synthetic content</text><text x="58" y="143" font-size="14" fill="#273e55">1. Introduction</text>${lines(58,166,8,207)}<text x="163" y="355" font-size="23" text-anchor="middle" fill="#243c57">E = Σᵢ (yᵢ − ŷᵢ)²</text><text x="58" y="429" font-size="13" fill="#263e55">Table 1. Example results</text><rect x="58" y="444" width="211" height="128" fill="#f1f5fa" stroke="#8a9eb7"/>${[476,508,540].map(y=>`<line x1="58" y1="${y}" x2="269" y2="${y}" stroke="#8a9eb7"/>`).join('')}<line x1="187" y1="444" x2="187" y2="572" stroke="#8a9eb7"/><text x="70" y="465" font-size="12">Method</text><text x="201" y="465" font-size="12">Score</text><text x="70" y="497" font-size="12">Baseline</text><text x="204" y="497" font-size="12">80</text><text x="70" y="529" font-size="12">Region model</text><text x="204" y="529" font-size="12">90</text><text x="70" y="561" font-size="11" fill="#697b90">Example only</text><text x="330" y="143" font-size="14" fill="#273e55">2. Region analysis</text>${lines(330,166,6,207)}<line x1="343" y1="482" x2="530" y2="482" stroke="#899eb5"/><line x1="343" y1="330" x2="343" y2="482" stroke="#899eb5"/>${[55,93,113,143].map((h,i)=>`<rect x="${361+i*40}" y="${482-h}" width="23" height="${h}" fill="${i===3?'#355f9b':'#9ab4d8'}"/>`).join('')}<text x="330" y="552" font-size="12">Figure 1. Regions preserve details.</text>${lines(330,571,2,205)}<text x="300" y="649" font-size="12" fill="#7e8fa3" text-anchor="middle">课程教学示例 · 非论文样本／非模型预测</text>${regions.map((r,i)=>`<g><rect class="doc-region ${selected===r.id?'selected':''}" data-region="${r.id}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="3"/><g class="region-label"><rect x="${r.x}" y="${r.y-15}" width="55" height="17" fill="#e8f0ff"/><text x="${r.x+5}" y="${r.y-3}" font-size="12" fill="#2a5ba4">${r.label}</text></g><g class="order-label"><circle cx="${r.x+12}" cy="${r.y+12}" r="12" fill="#275cc4"/><text x="${r.x+12}" y="${r.y+17}" text-anchor="middle" font-size="13" fill="white">${i+1}</text></g></g>`).join('')}</svg>`;}
const docStages=[['原始页面','机器收到的是整张像素图。人眼能看到标题、双栏和表格，但这些结构还没有成为程序中的记录。','输入：整页图像'],['区域定位','矩形框回答“在哪里”。先看表格的范围有没有包含全部行列；边界切掉内容，后续输入就会缺失。','输出示例：bbox = [47, 410, 280, 593]'],['元素分类','为区域增加类别。点击页面上的区域，查看它的位置与类型。类型用于参与排序，并帮助选择识别任务。','输出示例：category = table'],['阅读顺序','编号表示教学页面的阅读路径。先标题，再左栏内容，然后右栏内容。真实页面的路径由排序网络预测。','输出示例：T → A → B → C → D → E → F'],['区域裁剪','按框从原图取出区域。此时得到的仍是图像，并没有读出单元格内容。类别帮助系统选择表格识别指令。','输入下游：表格裁剪图 + Table Recognition 指令'],['内容识别','VLM 生成区域内容。下面只展示便于阅读的表格表示；训练目标的 OTSL 与最终整页文件格式需要分开。','Method       Score\nBaseline     80\nRegion model 90'],['结构化重建','把区域识别内容与类别、位置和阅读顺序组合，形成整页结果。示例只展开表格项，不代表官方 JSON 的精确字段。','{\n  "id": "C", "type": "table", "order": 4,\n  "cells": [["Method","Score"],["Baseline",80],["Region model",90]]\n}']];
function zoomDocument(root,trigger){const svg=root.querySelector('svg.document-sheet').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width','600');svg.setAttribute('height','680');const style=document.createElementNS('http://www.w3.org/2000/svg','style');style.textContent='.doc-region{fill:transparent;stroke:none}.boxes .doc-region{stroke:#4d7ac5;stroke-width:2;fill:#386cca08}.doc-region.selected{stroke:#d28e25;stroke-width:3;fill:#e8ae3320}.region-label,.order-label{display:none}.categories .region-label,.ordered .order-label{display:block}';svg.prepend(style);openModal('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg)),'教学简化图 · 当前文档阶段（可横向滚动查看）',trigger);}
function renderDocument(root){const st=Number(root.dataset.stage||0),r=paperRegions.find(x=>x.id===(root.dataset.region||'C'));root.innerHTML=`<div class="widget"><div class="widget-toolbar"><div><b>跟着同一页文档向前走</b> <span class="widget-label">教学简化图 · 示例数据</span></div><div class="widget-controls"><button data-doc-zoom>放大文档</button><button data-doc-step="-1" ${st===0?'disabled':''}>上一步</button><button data-doc-step="1" ${st===6?'disabled':''}>下一步</button></div></div><div class="widget-body document-workspace">${documentSVG(st,st===0?'':r.id)}<div class="document-explanation"><div class="stage-position">${st+1} / 7 · 当前阶段</div><h4>${docStages[st][0]}</h4><p>${docStages[st][1]}</p><pre class="output-code">${esc(docStages[st][2])}</pre>${st>=2?`<p><b>选中区域 ${r.id}：</b>${r.label}<br><small>坐标：(${r.x}, ${r.y}, ${r.x+r.w}, ${r.y+r.h})</small></p><div class="widget-controls" aria-label="选择区域">${paperRegions.map(x=>`<button data-doc-region="${x.id}" aria-pressed="${x.id===r.id}">${x.id} ${x.label}</button>`).join('')}</div>`:''}${st===0?`<div class="doc-view-tabs"><button data-doc-view="flat">对照：只有文字</button><button data-doc-view="structured">对照：结构化结果</button></div>`:''}${st===4?`<svg class="document-sheet" viewBox="40 405 250 190" role="img" aria-label="教学表格区域裁剪示意">${documentSVG(0).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`:''}</div></div><div class="stage-track" aria-label="切换解析阶段">${docStages.map((x,i)=>`<button class="${i===st?'active':''}" data-doc-jump="${i}" aria-pressed="${i===st}">${i+1} ${x[0]}</button>`).join('')}</div><div class="widget-caption">所有框、类别、路径和识别输出均为教学设定。表格中的 80／90 与论文实验无关。</div></div>`;}
const pipeline=[['整页输入','页面像素','完整页面图像。','进入布局分析，保留原图以便后续裁剪。','原图与布局检测输入。'],['VRFM','有效区域聚焦 · 位置、类别、顺序','整页图像。','RT-DETR 定位和分类，排序网络预测区域关系。','框坐标、类别、阅读位置。'],['裁剪与指令','按框取图','原图、边界框与类别。','裁出区域，为不同元素选择识别任务。','区域图像与任务指令。'],['0.9B VLM','区域内容','裁剪图像与识别指令。','视觉编码、表示映射、语言解码。','区域内文字、公式或结构表示。'],['结构化重建','按顺序组装','识别结果及区域布局信息。','把各块结果按预测顺序组织。','整页 Markdown／JSON。']];
function renderPipeline(root){const sel=Number(root.dataset.selected||0),x=pipeline[sel];root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>点击模块，追踪输入与输出</b><span class="widget-label">教学简化图 · 对应 Figure 3</span></div><div class="widget-body"><div class="pipeline-nodes">${pipeline.map((x,i)=>`<button class="pipeline-node ${i===sel?'active':''}" data-pipeline="${i}" aria-pressed="${i===sel}"><b>${i+1}. ${x[0]}</b><small>${x[1]}</small></button>`).join('')}</div><div class="io-detail" aria-live="polite"><div><span>收到什么</span><p>${x[2]}</p></div><div><span>${x[0]}怎样处理</span><p>${x[3]}</p></div><div><span>交出什么</span><p>${x[4]}</p></div></div></div><div class="widget-caption">展开为五步是为了追踪接口。论文核心架构仍分为布局聚焦与元素识别两个阶段。</div></div>`;}
function renderTokens(root){root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>同样的内容，为什么会有冗余输入？</b><span class="widget-label">教学网格 · 非实测 Token</span></div><div class="widget-body token-demo">${['整页：8 × 8 网格','更清楚：宽高各加倍','聚焦有效区域'].map((x,j)=>`<div><div class="token-grid ${j===2?'focused':''}" style="grid-template-columns:repeat(${j===1?16:8},1fr)">${Array.from({length:j===1?256:64},(_,i)=>`<i class="${(i%(j===1?16:8))<(j===1?10:5)&&i>(j===1?32:8)&&i<(j===1?190:48)?'useful':''}"></i>`).join('')}</div><b>${x}</b><p>${['格子包含内容与背景。每格用一个表示作示意。','同样块尺寸下，块数由 64 增为 256。','浅色格表示省去的背景；真实模型的缩放与合并另计。'][j]}</p></div>`).join('')}</div></div>`;}
function orderSVG(bad=false){const coords={'1':[55,110],'2':[55,250],'3':[290,110],'4':[290,250]},seq=bad?['1','3','2','4']:['1','2','3','4'];return `<svg class="order-diagram" viewBox="0 0 530 420" role="img" aria-label="四区域双栏阅读路径"><defs><marker id="arrow-${bad?'b':'g'}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10" fill="${bad?'#be765b':'#3068bd'}"/></marker></defs><text x="265" y="48" text-anchor="middle" font-size="18" fill="#263f5c">同一页双栏正文</text>${Object.entries(coords).map(([k,[x,y]])=>`<rect x="${x}" y="${y}" width="175" height="95" fill="#f3f6fa" stroke="#afc1d8" rx="4"/><text x="${x+15}" y="${y+29}" font-size="19" fill="#284e82">${k}</text><text x="${x+15}" y="${y+54}" font-size="12" fill="#657f9f">${k==='1'?'左栏上段':k==='2'?'左栏下段':k==='3'?'右栏上段':'右栏下段'}</text><circle cx="${x+149}" cy="${y+21}" r="13" fill="${bad?'#b56b50':'#3268b8'}"/><text x="${x+149}" y="${y+26}" text-anchor="middle" fill="white" font-size="13">${seq.indexOf(k)+1}</text>`).join('')}${seq.slice(0,-1).map((s,i)=>{const a=coords[s],b=coords[seq[i+1]];return `<path d="M ${a[0]+88} ${a[1]+83} Q 265 ${i%2?380:60} ${b[0]+88} ${b[1]+12}" fill="none" stroke="${bad?'#c07b62':'#3d72bb'}" stroke-width="2.5" marker-end="url(#arrow-${bad?'b':'g'})"/>`;}).join('')}<text x="265" y="395" text-anchor="middle" font-size="12" fill="#718499">手工布局与路径 · 不代表真实预测</text></svg>`;}
function renderOrder(root){const bad=root.dataset.bad==='true';root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>两条路径，哪条能保住栏内连续？</b><span class="widget-label">教学简化图</span></div><div class="widget-body order-workspace">${orderSVG(bad)}<div class="order-summary"><div class="widget-controls"><button data-order="true" class="${bad?'active':''}" aria-pressed="${bad}">按高度交叉读</button><button data-order="false" class="${!bad?'active':''}" aria-pressed="${!bad}">按栏连续读</button></div><div class="order-sequence">${bad?'1 → 3 → 2 → 4':'1 → 2 → 3 → 4'}</div><p>${bad?'左栏的前半段接上了右栏内容。尽管每段文字都可能识别正确，拼接后语义仍会中断。':'在这张示例里，先读完左栏，再读右栏。标题、跨栏表格或特殊布局还需要额外判断。'}</p></div></div></div>`;}
function renderComponentMap(root) {
  root.innerHTML = `<figure class="widget component-map">
    <div class="widget-toolbar"><b>从一张页面图到整页结果</b><span class="widget-label">教学图 · 论文与官方 v1 对照</span></div>
    <div class="widget-body">
      <div class="component-flow">
        <section class="component-stage">
          <p class="muted">整页图像 → 框、类别、阅读顺序</p>
          <h4>先找区域并排好顺序</h4>
          <dl><dt>论文</dt><dd>VRFM · RT-DETR + Pointer Network</dd>
            <dt>官方 v1</dt><dd>PP-DocLayoutV2 · PP-DocLayout_plus-L（基于 RT-DETR-L）+ 6 层 Transformer 的指针网络</dd></dl>
        </section>
        <div class="component-connector">凭框裁图<br> 按类别选指令</div>
        <section class="component-stage">
          <p class="muted">区域图像 + 指令 → 区域内容</p>
          <h4>再读区域内部</h4>
          <dl><dt>论文与官方 v1</dt><dd>PaddleOCR-VL-0.9B · 识别文字、公式与表格等内容</dd></dl>
        </section>
      </div>
      <p class="component-merge">将识别结果按布局阶段给出的顺序组装，得到整页文档。</p>
    </div>
    <figcaption class="widget-caption">单独加载 0.9B 时，裁图和任务指令需由调用方提供。评测整页解析应把布局、裁剪、识别和重建都跑通。</figcaption>
  </figure>`;
}

const matrixPhases = ['候选框', '成对打分', '补出反向', '按列排序', '交给重建'];
const exampleOrderScores = {'1-2': .95, '1-3': .82, '1-4': .94, '2-3': .86, '2-4': .91, '3-4': .96};

function exampleOrderScore(i, j) {
  return i < j ? exampleOrderScores[`${i}-${j}`] : 1 - exampleOrderScores[`${j}-${i}`];
}

function renderMatrix(root) {
  const stage = Number(root.dataset.selected || 0);
  const shuffled = root.dataset.shuffled === 'true';
  const ids = shuffled ? [3, 1, 4, 2] : [1, 2, 3, 4];
  const completed = ids.map((i, row) => ids.map((j, col) => {
    if (row === col) return null;
    return row < col ? exampleOrderScore(i, j) : 1 - exampleOrderScore(j, i);
  }));
  const sums = ids.map((_, col) => completed.reduce((total, row) => total + (row[col] ?? 0), 0));
  const path = [...ids.keys()].sort((a, b) => sums[a] - sums[b]).map(index => ids[index]).join(' → ');
  const [first, second] = ids.filter(id => id === 1 || id === 3);
  const forward = exampleOrderScore(first, second);
  const location = ['左栏上段', '左栏下段', '右栏上段', '右栏下段'];
  const scores = `<table class="matrix-table order-scores">
    <caption>行区域排在列区域之前的分数</caption>
    <thead><tr><th scope="col">行／列</th>${ids.map(id => `<th scope="col">${id}</th>`).join('')}</tr></thead>
    <tbody>${ids.map((i, row) => `<tr><th scope="row">${i}</th>${ids.map((j, col) => {
      const score = completed[row][col];
      const watched = (i === 1 && j === 3) || (i === 3 && j === 1);
      return `<td class="${watched && score !== null && (stage >= 2 || row < col) ? 'one' : ''}">${score === null || (stage === 1 && row > col) ? '—' : score.toFixed(2)}</td>`;
    }).join('')}</tr>`).join('')}</tbody>
    ${stage >= 3 ? `<tfoot><tr><th scope="row">列和</th>${sums.map(sum => `<td>${sum.toFixed(2)}</td>`).join('')}</tr></tfoot>` : ''}
  </table>`;
  const stageVisual = {
    0: `<ul class="candidate-list">${ids.map(id => {
      const x = id <= 2 ? 55 : 290;
      const y = id % 2 === 1 ? 110 : 250;
      return `<li><b>${id} · ${location[id - 1]}</b><span>正文 · (${x}, ${y}, ${x + 175}, ${y + 95})</span></li>`;
    }).join('')}</ul>`,
    1: scores,
    2: scores,
    3: scores,
    4: `<div class="order-sequence">${path}</div><p>先读完左栏，再转到右栏。</p>`,
  };
  const explanations = [
    '每块正文都有框和类别。框给出页面位置，类别说明它是什么。候选列表的编号只用于引用，还没有阅读名次。',
    `模型先结合各区域的位置和类别更新表示，再让关系头比较每一对。看行 ${first}、列 ${second}，这格是 ${forward.toFixed(2)}。每对只留一个方向，所以先填上三角。用 1 和 3 的原方向作例：q₁·k₃ = 1.5，Sigmoid 后约为 0.818。`,
    `反向一格用 1 减原分数。行 ${second}、列 ${first} 得到 ${(1 - forward).toFixed(2)}，也就是 1 − ${forward.toFixed(2)}。同一个区域无需和自己比较，对角线留空。`,
    '一列累计的是其他区域应在本列区域之前的分数。列和越小，区域排得越早。如果矩阵只有 0 和 1，列和就是排在它前面的块数。',
    '排序给每块区域一个阅读位置，坐标仍用来裁图。识别器读取裁图里的内容，组装程序再用预测顺序把各段接回整页。',
  ];
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>四块正文怎样排成一条路径？</b><span class="widget-label">教学分数 · 非模型预测</span></div>
    <div class="widget-body">
      <div class="metric-tabs" aria-label="阅读顺序演示步骤">${matrixPhases.map((name, i) => `<button data-matrix-phase="${i}" aria-pressed="${i === stage}">${name}</button>`).join('')}</div>
      <div class="matrix-layout">
        ${stageVisual[stage]}
        <div><h4>${matrixPhases[stage]}</h4><p>${explanations[stage]}</p>
          ${stage === 3 ? `<p>按列和升序排列：<b>${path}</b>。</p>` : ''}
          <button data-matrix-shuffle>${shuffled ? '恢复候选列表' : '打乱候选列表'}</button><small class="matrix-scope">只重新排列同一组教学分数。</small></div>
      </div>
    </div>
  </div>`;
}
const vlmTasks = {
  formula: ['公式', 'Formula Recognition:', 'E = Σᵢ (yᵢ − ŷᵢ)²', String.raw`E = \sum_i (y_i - \hat{y}_i)^2`],
  text: ['正文', 'OCR:', '图中的灰线代表未填文字的段落。', '1. Introduction'],
  table: ['表格', 'Table Recognition:', '对照结果横跨两列，下一行各有一格。', ''],
};
function renderVLM(root) {
  const task = root.dataset.task || 'formula';
  const stage = Number(root.dataset.selected || 0);
  const [name, prompt, example, output] = vlmTasks[task];
  const phases = ['区域裁图', '视觉编码器', 'MLP Projector', '语言模型'];
  const crop = {formula: '47 318 233 63', text: '47 123 233 175', table: '47 410 233 183'}[task];
  const drawing = documentSVG(0, '', []).replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const formulaGrid = task === 'formula' && stage === 1
    ? '<path d="M47 339H280M47 360H280M86 318V381M125 318V381M164 318V381M203 318V381M242 318V381" fill="none" stroke="#6e91c5" stroke-width=".85" opacity=".8"/>'
    : '';
  const tableCrop = '<rect width="233" height="183" x="47" y="410" fill="white"/><path d="M66 447h191v100H66z M66 497h191 M161 497v50" fill="#f5f8fc" stroke="#6e91b5"/><text x="161" y="478" text-anchor="middle" font-size="18">对照结果</text><text x="113" y="528" text-anchor="middle" font-size="18">甲</text><text x="209" y="528" text-anchor="middle" font-size="18">乙</text>';
  const cropHTML = `<div class="vlm-crop"><svg viewBox="${crop}" role="img" aria-label="从主线教学文档裁出的${name}">${task==='table'?tableCrop:drawing+formulaGrid}</svg></div>`;
  const vector = (label, className) => `<div class="vlm-vector ${className}"><div class="feature-tiles" aria-hidden="true">${'<i></i>'.repeat(10)}</div><span>${label}</span></div>`;
  const visuals = [
    `${cropHTML}<small>来自主线教学文档的${name}区域。${esc(example)}</small>`,
    `${cropHTML}${vector('一串视觉向量，保留了区域图像中的线索', '')}`,
    `<div class="projector-demo">${vector('视觉编码器给出的向量', '')}<b>两层 MLP + GELU</b>${vector('语言模型能接收的向量', 'mapped')}</div>`,
    `<div class="stage-instruction">任务指令 · ${prompt}</div>${task==='table'?window.teachingTableExample():`<pre class="output-code">${esc(output)}</pre>`}
      ${task === 'formula' ? '<p><code>_i</code> 写下标，<code>^2</code> 把 2 放到括号右上方。这里按公式结构拆解写法，模型的切词方式可能不同。</p>' : ''}`,
  ];
  const explanations = [
    '布局模型先给出位置和类别。系统按框取出这一块像素，再用类别选择识别任务。',
    task === 'formula'
      ? '编码器把图像划成小块，再把笔画与周围位置的信息写进向量。此时右上方的 2 仍是视觉线索，还没有写成 LaTeX。图上的方格只用来说明切块。'
      : '编码器从图块提取数字特征，在编码时也参考周围线索。输出是一串视觉向量，可供后面的网络处理。',
    '编码器输出的向量和语言模型接收的向量有各自的尺寸和表示方式。Projector 把前者变成后者能接收的形式。色块只标记转换前后。',
    'ERNIE-4.5-0.3B 同时收到映射后的视觉向量和任务指令，再逐步生成输出。换成文字或表格任务，指令和训练中对应的答案格式也随之改变。',
  ];
  root.innerHTML = `<div class="widget">
    <div class="widget-toolbar"><b>${task === 'formula' ? '一张公式图怎样变成 LaTeX？' : `${name}区域怎样变成可保存的内容？`}</b><span class="widget-label">教学图 · 非模型预测</span></div>
    <div class="widget-body">
      <div class="metric-tabs" aria-label="选择识别任务">${Object.entries(vlmTasks).map(([key, value]) => `<button data-vlm-task="${key}" aria-pressed="${key === task}">${value[0]}</button>`).join('')}</div>
      <div class="pipeline-nodes vlm-journey">${phases.map((label, i) => `<button class="pipeline-node" data-vlm-step="${i}" aria-pressed="${i === stage}">${label}</button>`).join('')}</div>
      <div class="vlm-stage">
        <div>${visuals[stage]}</div>
        <div><h4>${phases[stage]}</h4><p>${explanations[stage]}</p></div>
      </div>
    </div>
  </div>`;
}
function renderTraining(root){const infer=root.dataset.inference==='true';root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>${infer?'推理时使用已学好的参数':'训练时把预测与参考答案比较'}</b><div class="widget-controls"><button data-training="false" class="${!infer?'active':''}" aria-pressed="${!infer}">训练</button><button data-training="true" class="${infer?'active':''}" aria-pressed="${infer}">推理</button></div></div><div class="widget-body training-flow"><div class="training-lane"><h4>布局与顺序</h4><div class="flow-step">页面图像 → 框、类别、顺序</div>${infer?'<p>直接返回区域信息，交给裁剪和重建使用。</p><b>参数保持固定</b>':'<div class="flow-step">预测 ↔ 标注框、类别、顺序<small>计算对应损失</small></div><div class="flow-step">按训练阶段更新可训练参数<small>排序训练时冻结检测核心</small></div>'}</div><div class="training-lane"><h4>区域内容识别</h4><div class="flow-step">区域图像 + 指令 → 内容序列</div>${infer?'<p>生成文字、公式或结构内容，再按布局结果组装。</p><b>参数保持固定</b>':'<div class="flow-step">生成序列 ↔ 参考内容<small>学习正确的内容与结构表示</small></div><div class="flow-step">更新 VLM 参数<small>两阶段均训练全部组件</small></div>'}</div></div><div class="widget-caption">教学简化图。两条训练线有各自的数据与监督目标，不是上一条把权重串行传给下一条。</div></div>`;}
const metricContent=[['文字','参考：区域识别保留细节','预测：区域识别保细节','漏了“留”字，需要一次插入。这里只说明编辑操作；正式评分还包含匹配、规范化与页面统计。'],['公式','参考：x²','预测：x₂','符号相近但空间关系不同。CDM 看渲染后的字符与位置，不只比较 LaTeX 字符串。'],['表格','参考：表头跨两列','预测：表头拆成两个单元格','TEDS 同时看结构与内容；TEDS-S 侧重结构。单元格文字相同也可能结构错误。'],['阅读顺序','参考：A → B → C → D','预测：A → C → B → D','匹配区域的排列发生变化。阅读顺序 Edit 单独报告，不进入 v1.5 Overall。']];
function renderMetrics(root){const i=Number(root.dataset.selected||0),x=metricContent[i];root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>同一页可能发生的四类错误</b><span class="widget-label">教学示例 · 不计算正式得分</span></div><div class="widget-body"><div class="metric-tabs">${metricContent.map((x,j)=>`<button data-metric="${j}" class="${i===j?'active':''}" aria-pressed="${i===j}">${x[0]}</button>`).join('')}</div><div class="metric-example"><div><span>标注</span><p>${x[1].replace(/^参考：/,'')}</p></div><div><span>预测示例</span><p>${x[2].replace(/^预测：/,'')}</p></div></div><p class="metric-explanation">${x[3]}</p></div></div>`;}
const resultMetrics=[['Overall ↑',100,[86.73,90.67,92.62]],['Text Edit ↓',.1,[.073,.047,.035]],['Formula CDM ↑',100,[85.79,88.46,90.90]],['Table TEDS ↑',100,[81.68,88.22,90.48]],['Table TEDS-S ↑',100,[89.48,92.38,94.19]],['Reading Order Edit ↓',.1,[.073,.044,.043]]];
function bars(names,values,max,format=x=>String(x)){return `<div class="bars">${names.map((n,j)=>`<div class="bar-row ${j===names.length-1?'ours':''}"><span>${n}</span><div class="bar-track"><div class="bar-fill" style="width:${values[j]/max*100}%"></div></div><strong>${format(values[j])}</strong></div>`).join('')}</div>`;}
function renderResults(root){const i=Number(root.dataset.selected||0),x=resultMetrics[i];root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>主实验 · 完整页面解析</b><span class="widget-label">论文真实数据 · Table 2</span></div><div class="widget-body"><div class="metric-tabs">${resultMetrics.map((x,j)=>`<button data-result="${j}" class="${i===j?'active':''}" aria-pressed="${i===j}">${x[0]}</button>`).join('')}</div>${bars(['PP-StructureV3','MinerU2.5','PaddleOCR-VL-L'],x[2],x[1],n=>n.toFixed(i===1||i===5?3:2))}<div class="bar-scale">横轴从 0 起，最大值 ${x[1]}。${x[0].includes('↓')?'误差越小越好，短柱更好。':'得分越高越好。'}</div></div><div class="widget-caption">OmniDocBench v1.5，1,355 页。此处为论文结果，不是本次复现实测。</div></div>`;}
function renderAblation(root){root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>同一套 PaddleOCR-VL-0.9B，替换布局方案</b><span class="widget-label">论文真实数据 · Table S2</span></div><div class="widget-body comparison-grid"><div class="comparison-cell"><h4>PP-DocLayout</h4><strong>89.96</strong><p>Acc.(%) · 2,347 视觉 Token</p></div><div class="comparison-cell"><h4>VRFM</h4><strong>92.62</strong><p>Acc.(%) · 2,561 视觉 Token</p></div></div><div class="widget-caption">得分增加 2.66，Token 增加 214。保留原表指标名，不把整体差值当成 Pointer Network 单项贡献。</div></div>`;}
function renderEfficiency(root){const mem=root.dataset.memory==='true';root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>速度与显存分别比较</b><span class="widget-label">论文真实数据 · Table 7</span></div><div class="widget-body"><div class="metric-tabs"><button data-efficiency="false" class="${!mem?'active':''}" aria-pressed="${!mem}">页面吞吐 ↑</button><button data-efficiency="true" class="${mem?'active':''}" aria-pressed="${mem}">平均显存 ↓</button></div>${bars(['MinerU2.5','PaddleOCR-VL-L'],mem?[41.9,42.1]:[1.0574,1.6192],mem?50:2,x=>x.toFixed(mem?1:4))}<div class="bar-scale">从 0 起，单位：${mem?'GB。显存相近，PaddleOCR-VL-L 略高。':'pages/s。相对吞吐提高约 53.1%。'}</div></div><div class="widget-caption">单张 A100、vLLM 0.10.2、论文描述的批量处理条件。不能外推为 RTX 3090 实测。</div></div>`;}
function renderReproduction(root){const def=Number(root.dataset.defaultSec||16.1);root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>用实测每页耗时估算工作量</b><span class="widget-label">规划工具 · 默认填入本次 3090 实测均值</span></div><div class="widget-body"><label class="repro-calc">填入实际测到的平均耗时 <input type="number" value="${def}" min="0.1" max="3600" step="0.1" data-repro-seconds aria-label="平均每页秒数"> 秒／页</label><div class="repro-result"><div><strong data-full-time>${(1355*def/3600).toFixed(2)} 小时</strong><span>1,355 页纯推理</span></div><div><strong data-sub-time>${(180*def/60).toFixed(1)} 分钟</strong><span>180 页分层子集纯推理</span></div></div><p style="font-size:14px">默认 ${def} 秒来自本次 RTX 3090 原生（batch=1）8 页热启动实测均值；还需另计公式 CDM 评测与失败重试时间。</p></div></div>`;}
function renderFailures(root){const mode=root.dataset.failure||'normal';const messages={normal:'正常路径：区域找全并正确裁剪，识别后按顺序组装。',missing:'漏检表格：后面的模型没有收到这块图像。先查 layout_det_res.boxes 里对应类别、该类别实际配置的阈值（本次 PaddleX 中部分为 0.4、部分为 0.5）与 score，再核对裁剪清单。',crop:'错裁公式：下标被切掉。先按 block_bbox 回原图核对裁剪边距，再查识别输出。',order:'错序：各块内容都在，但左、右栏交叉。先查 parsing_res_list 的 block_order 与合并逻辑，而不只重跑内容识别。'};root.innerHTML=`<div class="widget"><div class="widget-toolbar"><b>改变一个阶段，追踪错误会到哪里</b><span class="widget-label">机制示意 · 配合 M10 真实 JSON 逆向排查</span></div><div class="widget-body"><div class="metric-tabs">${[['normal','正常流程'],['missing','漏检表格'],['crop','错裁公式'],['order','阅读错序']].map(([k,v])=>`<button data-failure="${k}" class="${mode===k?'active':''}" aria-pressed="${mode===k}">${v}</button>`).join('')}</div><div class="failure-path">${['页面','定位与排序','裁剪','内容识别','组装'].map((s,i)=>`<span class="${(mode==='missing'&&i>=1)||(mode==='crop'&&i>=2)||(mode==='order'&&(i===1||i===4))?'broken':''}">${s}</span>${i<4?'<i>→</i>':''}`).join('')}</div><p class="failure-explanation" aria-live="polite">${messages[mode]}</p></div></div>`;}
const renderers=Object.assign({'component-map':renderComponentMap,document:renderDocument,pipeline:renderPipeline,tokens:renderTokens,order:renderOrder,matrix:renderMatrix,vlm:renderVLM,training:renderTraining,metrics:renderMetrics,results:renderResults,ablation:renderAblation,efficiency:renderEfficiency,reproduction:renderReproduction,failures:renderFailures},window.V4_WIDGETS||{},window.TEACHING_RENDERERS||{});
function hydrate(){document.querySelectorAll('[data-widget]').forEach(x=>renderers[x.dataset.widget]?.(x));}
function renderAll(){renderNav();$('#main').innerHTML=modules.map(moduleHTML).join('');hydrate();modules.forEach((m,mi)=>m.quiz.forEach((q,qi)=>{const v=state.answers[m.id+'-'+qi];if(Number.isInteger(v)&&v>=0&&v<q.opts.length)answer(mi,qi,v,false);}));updateProgress();updateChallengeCount();}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.deck)return setDeckVersion(b.dataset.deck);if(b.dataset.sprintJump){const t=b.dataset.sprintJump;if(t==='rehearse')return openRehearsal(b);if(t==='challenge')return showChallenge();const idx=modules.findIndex(m=>m.id===t);if(idx>=0)return go(idx);}if(b.hasAttribute('data-copy-code')){const code=b.closest('.code-card')?.querySelector('code')?.textContent||'';if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>toast('已复制到剪贴板。')).catch(()=>toast('复制失败，请手动选中复制。'));return;}const root=b.closest('[data-widget]');if(b.hasAttribute('data-rehearse'))return openRehearsal(b);if(b.hasAttribute('data-close-rehearsal'))return closeRehearsal();if(b.hasAttribute('data-rehearsal-slide'))return switchRehearsalSlide(Number(b.dataset.rehearsalSlide));if(b.hasAttribute('data-challenge-overlay')){
const overlay=$('#challenge .challenge-overlay');
const visible=overlay.hasAttribute('hidden');
overlay.toggleAttribute('hidden',!visible);
b.setAttribute('aria-pressed',visible);
b.textContent=visible?'隐藏参考框':'在图上显示参考框';
return;
}if(b.hasAttribute('data-ppt-jump')){
  const wide=window.innerWidth>1450;
  go(Number(b.dataset.pptJump),!wide);
  if(wide){
    $('#main').scrollIntoView({block:'start'});
    const slide=$('#reference-page-'+b.dataset.pptPage);
    if(slide)$('#reference').scrollTop=slide.offsetTop;
  }
  return;
}if(b.hasAttribute('data-doc-zoom'))return zoomDocument(root,b);if(b.hasAttribute('data-go'))return go(b.dataset.go);if(b.dataset.done)return toggleDone(b.dataset.done);if(b.hasAttribute('data-answer'))return answer(+b.dataset.module,+b.dataset.quiz,+b.dataset.answer);if(b.dataset.zoom)return openModal(b.dataset.zoom,b.dataset.caption||'高清原图',b);if(b.hasAttribute('data-close-ref'))return toggleReference();if(b.hasAttribute('data-reveal')){const copy=b.closest('.talk-card').querySelector('.reference-copy');copy.hidden=!copy.hidden;return;}if(b.dataset.clear){state.notes[b.dataset.clear]='';document.querySelector(`[data-note="${b.dataset.clear}"]`).value='';save();return;}if(!root)return;
for(const [attr,key,wname] of [['data-rp-sample','sample','real-pipeline'],['data-rp-view','view','real-pipeline'],['data-rp-block','block','real-pipeline'],['data-rp-htmlsrc','htmlSrc','real-pipeline'],['data-eg-idx','idx','exp-gallery'],['data-eg-tab','tab','exp-gallery'],['data-ls-mode','mode','latency-scatter'],['data-ls-sel','sel','latency-scatter'],['data-oc-sample','sample','ocr-compare'],['data-oc-htmlsrc','htmlSrc','ocr-compare'],['data-ei-case','case','error-inspector']]){if(b.hasAttribute(attr)){root.dataset[key]=b.getAttribute(attr);if(attr==='data-rp-sample'){delete root.dataset.block;root.dataset.htmlSrc='false';}if(attr==='data-rp-block')root.dataset.htmlSrc='false';if(attr==='data-oc-sample')root.dataset.htmlSrc='false';renderers[wname]?.(root);return;}}
for(const [attr,key,fn] of [['data-pipeline','selected',renderPipeline],['data-vlm-task','task',renderVLM],['data-vlm-step','selected',renderVLM],['data-matrix-phase','selected',renderMatrix],['data-order','bad',renderOrder],['data-training','inference',renderTraining],['data-metric','selected',renderMetrics],['data-result','selected',renderResults],['data-efficiency','memory',renderEfficiency],['data-failure','failure',renderFailures]])if(b.hasAttribute(attr)){root.dataset[key]=b.getAttribute(attr);fn(root);
if (fn === renderMatrix || fn === renderVLM) root.querySelector(`[${attr}="${root.dataset[key]}"]`).focus({preventScroll:true});
return;}if(b.hasAttribute('data-doc-view')){const out=root.querySelector('.output-code');out.textContent=b.dataset.docView==='flat'?'只有文字的示例：\nLearning from Document Regions 1. Introduction E = Σ… 2. Region analysis Method Score Baseline 80 Region model 90 Figure 1…\n\n元素边界、行列关系与阅读顺序没有明确记录。':'结构化输出示例（非官方字段）：\n标题：Learning from Document Regions\n左栏：正文 → 公式 → 表格\n表格：[[Method, Score], [Baseline, 80], [Region model, 90]]\n右栏：正文 → 图表 → 图注\n\n内容与结构分别保留，程序可继续使用。';return;}if(b.hasAttribute('data-doc-region')){root.dataset.region=b.dataset.docRegion;renderDocument(root);return;}if(b.hasAttribute('data-doc-step')){root.dataset.stage=Math.min(6,Math.max(0,+root.dataset.stage + +b.dataset.docStep));renderDocument(root);}if(b.hasAttribute('data-doc-jump')){root.dataset.stage=b.dataset.docJump;renderDocument(root);}if(b.hasAttribute('data-matrix-shuffle')){root.dataset.shuffled=String(root.dataset.shuffled!=='true');renderMatrix(root);root.querySelector('[data-matrix-shuffle]').focus({preventScroll:true});}});
document.addEventListener('click',e=>{const rp=e.target.closest('[data-rp-block]');if(rp&&rp.tagName!=='BUTTON'){const root=rp.closest('[data-widget]');if(root){root.dataset.block=rp.getAttribute('data-rp-block');root.dataset.htmlSrc='false';renderers['real-pipeline']?.(root);}return;}const pt=e.target.closest('[data-ls-sel]');if(pt){const root=pt.closest('[data-widget]');if(root){root.dataset.sel=pt.getAttribute('data-ls-sel');renderers['latency-scatter']?.(root);}return;}const r=e.target.closest('[data-region]');if(r){const root=r.closest('[data-widget]');root.dataset.region=r.dataset.region;renderDocument(root);}});
document.addEventListener('input',e=>{if(e.target.dataset.rehearsalNote){const id=e.target.dataset.rehearsalNote;state.notes[id]=e.target.value;document.querySelector(`[data-note="${id}"]`).value=e.target.value;save();$('#rehearsalSave').textContent='已同步到本节练习。';}if(e.target.dataset.note){state.notes[e.target.dataset.note]=e.target.value;save();}if(e.target.hasAttribute('data-repro-seconds')){const root=e.target.closest('[data-widget]'),s=Number(e.target.value);root.querySelector('[data-full-time]').textContent=s>0?(1355*s/3600).toFixed(2)+' 小时':'请填正数';root.querySelector('[data-sub-time]').textContent=s>0?(180*s/60).toFixed(1)+' 分钟':'请填正数';}});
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
$('#referenceToggle').addEventListener('click',toggleReference);
$('#navToggle').addEventListener('click',()=>{const open=!$('#layout').classList.contains('nav-open');closeDrawers();$('#layout').classList.toggle('nav-open',open);$('#drawerShade').hidden=!open;$('#navToggle').setAttribute('aria-expanded',open);});
$('#navClose').addEventListener('click',closeDrawers);$('#drawerShade').addEventListener('click',closeDrawers);
let rehearsalModule=0,rehearsalTrigger=null;
function slideCorrection(n){
  const notes=state.deckVersion==='is'?{
    6:'版本更新：PP-OCRv6 于 2026 年 6 月发布。此课件的 v5 来自实测记录。PaddleOCR 3.8.0 默认解析产线是 VL-1.8。',
    15:'口播补充：#03 是最终列表中的位置。该表格导出的 block_order 是 null，内部排序矩阵没有导出。',
    20:'口播补充：Table S2 支持整套布局替换的效果。区域召回和排序各自贡献仍需另外对照。',
    23:'课堂勘误：27 是最终的非空块数，实际调用次数未知。文字行对照实际使用 v5，官方已发布 v6。',
    25:'版本更新：v1.5 是多边形定位的历史节点。PaddleOCR 3.8.0 默认文档解析产线为 VL-1.8。',
  }:{
    13:'口播补充：本地为原版 8 页推理验证。区分页耗时、后处理块数与实际调用次数。',
  };
  return notes[n]?`<p class="slide-correction">${notes[n]}</p>`:'';
}
function slideCoachHTML(n){if(state.deckVersion!=='is'||typeof IS_SLIDES_GUIDE==='undefined'||!IS_SLIDES_GUIDE[n])return slideCorrection(n);const g=IS_SLIDES_GUIDE[n];return `<div class="rehearsal-slide-coach">${slideCorrection(n)}<p><b>本页讲解任务（P${String(n).padStart(2,'0')} · ${esc(g.title)}）：</b>${esc(g.task)}</p><p><b>最关键要点：</b>${esc(g.key)}</p><details class="optional-detail" style="margin:8px 0 0;padding:8px 12px"><summary>展开本页口播参考与老师高频追问</summary><p style="margin-top:8px"><b>自然口播参考：</b>${esc(g.cue)}</p><p><b>老师可能追问：</b>${esc(g.qa)}</p></details></div>`;}
function renderRehearsal(slideIndex=0){const m=modules[rehearsalModule],slides=getDeckSlides(m),index=Math.max(0,Math.min(slides.length-1,slideIndex)),slide=slides[index];$('#rehearsalContent').innerHTML=`<header class="rehearsal-header"><div><div class="eyebrow">脱稿演练 · ${deckTitle()} · ${moduleLabel(m)} · ${esc(getDeckLabel(m))}</div><h2 id="rehearsalTitle">对着 PPT，讲清${esc(m.shortTitle)}</h2></div><div style="display:flex;gap:8px;align-items:center"><div class="deck-switch"><button type="button" data-deck="is" aria-pressed="${state.deckVersion==='is'}">25页新版</button><button type="button" data-deck="ml" aria-pressed="${state.deckVersion==='ml'}">14页旧版</button></div><button data-close-rehearsal aria-label="结束脱稿演练">返回学习 ×</button></div></header><div class="rehearsal-grid"><section class="rehearsal-slides" aria-label="演练 PPT"><div class="rehearsal-slide-nav">${slides.map((x,i)=>`<button data-rehearsal-slide="${i}" aria-pressed="${i===index}">P${String(x.n).padStart(2,'0')}</button>`).join('')}<span class="rehearsal-current-page" aria-live="polite">本节 ${slides.length} 页 · 当前 P${String(slide.n).padStart(2,'0')}</span></div><figure><button class="zoom-image" data-zoom="${slide.img}" data-caption="脱稿演练 · ${deckTitle()} 第 ${slide.n} 页" aria-label="放大演练 PPT 第 ${slide.n} 页"><img src="${slide.img}" alt="脱稿演练：PPT 第 ${slide.n} 页"><span>放大 PPT ↗</span></button><figcaption>先只看这张 PPT 讲一遍，再到旁边展开参考要点自评。</figcaption></figure><div id="rehearsalSlideCoach">${slideCoachHTML(slide.n)}</div></section><section class="rehearsal-coach"><div class="eyebrow">先讲一遍</div><h3>复述任务</h3><p class="rehearsal-task">${esc(m.practice)}</p><details class="rehearsal-hints"><summary>查看本模块整体讲述参考</summary><p><b>可以这样讲：</b>${esc(m.takeaway)}</p><p>${esc(m.talk)}</p></details>${rehearsalRubricHTML(m)}<label for="rehearsalNote">刚才在哪一步卡住了？</label><textarea id="rehearsalNote" data-rehearsal-note="${m.id}" placeholder="例如：我说不清样本 07 为什么耗时比样本 04 长。">${esc(state.notes[m.id]||'')}</textarea><p class="rehearsal-save" id="rehearsalSave" aria-live="polite">在这里写的笔记会出现在本节练习中。</p></section></div>`;}
function switchRehearsalSlide(i){const m=modules[rehearsalModule],slides=getDeckSlides(m),index=Math.max(0,Math.min(slides.length-1,i)),slide=slides[index],root=$('#rehearsalContent'),img=root.querySelector('.rehearsal-slides img'),zoomButton=root.querySelector('.rehearsal-slides [data-zoom]');img.src=slide.img;img.alt=`脱稿演练：PPT 第 ${slide.n} 页`;zoomButton.dataset.zoom=slide.img;zoomButton.dataset.caption=`脱稿演练 · ${deckTitle()} 第 ${slide.n} 页`;zoomButton.setAttribute('aria-label',`放大演练 PPT 第 ${slide.n} 页`);root.querySelector('.rehearsal-current-page').textContent=`本节 ${slides.length} 页 · 当前 P${String(slide.n).padStart(2,'0')}`;const coach=root.querySelector('#rehearsalSlideCoach');if(coach)coach.innerHTML=slideCoachHTML(slide.n);root.querySelectorAll('[data-rehearsal-slide]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.rehearsalSlide)===index));}
function openRehearsal(trigger){rehearsalModule=current;rehearsalTrigger=trigger;closeDrawers();$('#studyTools').hidden=true;$('#toolsToggle').setAttribute('aria-expanded','false');renderRehearsal();$('#rehearsalModal').showModal();document.body.classList.add('no-scroll');}
function closeRehearsal(){if($('#rehearsalModal').open)$('#rehearsalModal').close();if(!$('#imageModal').open)document.body.classList.remove('no-scroll');(rehearsalTrigger?.getClientRects().length?rehearsalTrigger:$('#toolsToggle')).focus();}
$('#rehearsalToggle').addEventListener('click',e=>openRehearsal(e.currentTarget));
$('#rehearsalModal').addEventListener('cancel',e=>{e.preventDefault();closeRehearsal();});
$('#toolsToggle').addEventListener('click',()=>{const open=$('#studyTools').hidden;$('#studyTools').hidden=!open;$('#toolsToggle').setAttribute('aria-expanded',open);});
$('#exportProgress').addEventListener('click',exportProgress);
$('#importProgress').addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file)return;const incoming=JSON.parse(await file.text());if(!incoming||!Array.isArray(incoming.done)||!incoming.notes||typeof incoming.notes!=='object')throw Error('bad');state={...state,done:[...state.done,...incoming.done],notes:{...state.notes,...incoming.notes},answers:{...state.answers,...incoming.answers},checks:{...state.checks,...incoming.checks}};normalize();save();renderAll();if(location.hash==='#challenge')showChallenge();else go(current,false);toast('学习记录已合并。');}catch(e){toast('无法读取这份文件。请选择从本课程导出的 JSON。');}e.target.value='';});
$('#printCourse').addEventListener('click',()=>window.print());
$('#resetProgress').addEventListener('click',()=>{if(!confirm('确定清除本浏览器保存的进度、测验、练习和自评吗？可先导出备份。'))return;state={done:[],notes:{},answers:{},checks:{},lastModule:'m1'};save();renderAll();go(0);});
$('#modalClose').addEventListener('click',closeModal);$('#imageModal').addEventListener('cancel',()=>{if(!$('#rehearsalModal').open)document.body.classList.remove('no-scroll');lastZoomTrigger?.focus();});
$('#zoomIn').addEventListener('click',()=>{zoom=Math.min(4,zoom+.5);applyZoom();});$('#zoomOut').addEventListener('click',()=>{zoom=Math.max(.5,zoom-.5);applyZoom();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawers();$('#studyTools').hidden=true;$('#toolsToggle').setAttribute('aria-expanded','false');}});
function goToHash(scroll=true){
  if(location.hash==='#challenge'){if(!$('#reference').innerHTML)renderReference(modules[current]);showChallenge();return;}
  const hash=location.hash.slice(1);
  const section=hash?document.getElementById(hash)?.closest('.module'):null;
  const id=section?.id||hash||state.lastModule;
  const index=modules.findIndex(m=>m.id===id);
  if(index>=0){
    go(index,scroll&&(!section||hash===id),location.hash||undefined);
    if(section&&hash!==id)document.getElementById(hash)?.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange',()=>goToHash());
window.addEventListener('resize',()=>{applyZoom();if(window.innerWidth>1450){closeDrawers();$('#referenceToggle').setAttribute('aria-expanded',!$('#layout').classList.contains('reference-closed'));}});
renderAll();
if(!location.hash||location.hash==='#challenge'||modules.some(m=>'#'+m.id===location.hash)||document.getElementById(location.hash.slice(1))?.closest('.module')){
  goToHash(false);
}else{
  go(0,false,location.hash);
}
$('#referenceToggle').setAttribute('aria-expanded','false');
