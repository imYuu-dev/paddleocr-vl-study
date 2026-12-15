/* V4 real-experiment interactive widgets driven strictly by EXPERIMENT_DATA (RTX 3090 raw outputs). */
'use strict';

(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const LABEL_CN = {
    doc_title: '文档标题', paragraph_title: '章节小标题', abstract: '摘要', text: '正文段落',
    table: '表格', figure_title: '图/表标题', image: '插图', chart: '统计图表',
    display_formula: '独立公式', formula_number: '公式编号', header: '页眉',
    header_image: '页眉图标', footnote: '脚注', number: '页码', reference_content: '参考文献',
  };
  const labelCn = k => LABEL_CN[k] ? `${k}（${LABEL_CN[k]}）` : k;
  const labelColor = k => k === 'table' ? '#237b73' : (k === 'display_formula' ? '#b84a39' : (k === 'chart' || k === 'image' ? '#9c6621' : '#275cc4'));

  // 1. M10 Real Clickable Region Pipeline Tracer
  function renderRealPipeline(root) {
    const heroIds = ['08_real_mixed_page', '05_complex_table_main', '01_dual_column_intro'];
    const sid = root.dataset.sample || heroIds[0];
    const view = root.dataset.view || 'interactive';
    const showSrc = root.dataset.htmlSrc === 'true';
    const sample = EXPERIMENT_DATA.samples.find(s => s.id === sid) || EXPERIMENT_DATA.samples[7];
    const blocks = sample.blocks || [];
    let bIdx = Number(root.dataset.block || (sid === '08_real_mixed_page' ? 3 : sid === '05_complex_table_main' ? 1 : 9));
    const blk = blocks.find(b => b.idx === bIdx) || blocks[0];
    bIdx = blk ? blk.idx : 1;

    const imgSrc = view === 'det' ? sample.detImg : (view === 'order' ? sample.orderImg : sample.origImg);
    const isTable = blk && blk.label === 'table' && blk.content.includes('<table');
    const isEmptyMerge = sid === '01_dual_column_intro' && blk && blk.idx === 10 && !blk.content;

    const overlaySvg = view === 'interactive' ? `<svg class="real-bbox-svg" viewBox="0 0 ${sample.width} ${sample.height}" aria-label="可点击真实检测区域框">
      ${blocks.map(b => {
        const [x1, y1, x2, y2] = b.bbox;
        const active = b.idx === bIdx;
        const col = labelColor(b.label);
        return `<g class="real-bbox ${active ? 'active' : ''}" data-rp-block="${b.idx}" tabindex="0" role="button" aria-label="选中第 ${b.idx} 块 ${esc(b.label)}">
          <rect x="${x1}" y="${y1}" width="${Math.max(8, x2 - x1)}" height="${Math.max(8, y2 - y1)}" style="stroke:${col};fill:${active ? col + '26' : col + '0c'}" rx="4"/>
          <rect x="${x1}" y="${Math.max(0, y1 - 30)}" width="62" height="30" fill="${col}" rx="4"/>
          <text x="${x1 + 31}" y="${Math.max(21, y1 - 9)}" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">#${b.idx}</text>
        </g>`;
      }).join('')}
    </svg>` : '';

    const blockButton = b => `<button type="button" class="rp-chip ${b.idx === bIdx ? 'active' : ''}" data-rp-block="${b.idx}" aria-pressed="${b.idx === bIdx}">#${String(b.idx).padStart(2,'0')} ${esc(LABEL_CN[b.label] || b.label)}</button>`;
    const mainBlocks = sid === '08_real_mixed_page' ? blocks.filter(b => b.idx === 3 || b.idx === 15) : blocks;
    const showAll = root.querySelector('.rp-all-blocks')?.open;
    const showFields = root.querySelector('.rp-fields')?.open;
    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>按区域查看原图和输出</b> <span class="widget-label real-badge">RTX 3090 真实产物</span></div>
        <div class="widget-controls">
          ${heroIds.map(id => {
            const s = EXPERIMENT_DATA.samples.find(x => x.id === id);
            return `<button type="button" data-rp-sample="${id}" aria-pressed="${id === sid}">样本 ${s.num} · ${esc(s.category)}</button>`;
          }).join('')}
        </div>
      </div>
      <div class="widget-body rp-grid">
        <div class="rp-visual">
          <div class="metric-tabs" style="margin-bottom:12px">
            <button type="button" data-rp-view="interactive" aria-pressed="${view === 'interactive'}">原图 + 可点击框</button>
            <button type="button" data-rp-view="det" aria-pressed="${view === 'det'}">检测框</button>
            <button type="button" data-rp-view="order" aria-pressed="${view === 'order'}">阅读顺序</button>
            <button type="button" class="quiet-zoom" data-zoom="${imgSrc}" data-caption="真实实测图 · ${esc(sample.title)}">放大原图 ↗</button>
          </div>
          <div class="rp-stage">
            <img src="${imgSrc}" alt="${esc(sample.title)}">
            ${overlaySvg}
          </div>
          <div class="rp-chip-bar" aria-label="重点区域">${mainBlocks.map(blockButton).join('')}</div>
          ${mainBlocks !== blocks ? `<details class="rp-all-blocks" ${showAll?'open':''}><summary>查看其余区域</summary><div class="rp-chip-bar">${blocks.filter(b => !mainBlocks.includes(b)).map(blockButton).join('')}</div></details>` : ''}
        </div>
        <div class="rp-inspector" aria-live="polite">
          <div class="stage-position">选中块 #${blk.idx} / 共 ${blocks.length} 块 · 原图 ${sample.width}×${sample.height}</div>
          <h4>${esc(labelCn(blk.label))}</h4>
          <details class="rp-fields" ${showFields?'open':''}><summary>查看坐标、检测分数与导出字段</summary><dl class="rp-kv">
            <div><dt>1. 边界框坐标 (block_bbox)</dt><dd><code>[${blk.bbox.map(v => Math.round(v)).join(', ')}]</code></dd></div>
            <div><dt>2. 按 IoU 匹配的检测分数</dt><dd><b>${blk.detScore !== null ? blk.detScore.toFixed(4) : '后处理合并项'}</b> <small>（检测记录）</small></dd></div>
            <div><dt>3. 最终列表与导出顺序</dt><dd>列表 #<b>${blk.idx}</b>（<code>block_order = ${blk.order ?? 'null'}</code>）</dd></div>
            <div><dt>4. 下游识别指令</dt><dd>${blk.label === 'table' ? '表格识别（OTSL → HTML）' : blk.label === 'display_formula' ? '公式识别（LaTeX）' : (blk.label === 'chart' || blk.label === 'image' || blk.label === 'header_image') ? '默认配置仅裁图保存（不调用图表/OCR识别）' : '文字识别（OCR）'}</dd></div>
          </dl></details>
          ${blk.crop ? `<div class="rp-crop-box"><span>按真实 block_bbox 从原图确定性裁出的局部图：</span><button type="button" class="zoom-image" data-zoom="${blk.crop}" data-caption="由原图按真实 JSON 坐标确定性裁出 · 样本 ${sample.num} #${blk.idx}"><img src="${blk.crop}" alt="区域 #${blk.idx} 局部裁图"></button></div>` : ''}
          <div class="rp-out-head">
            <b>5. 最终块内容（${blk.contentLen} 字符）</b>
            ${isTable ? `<button type="button" data-rp-htmlsrc="${!showSrc}">${showSrc ? '看渲染后的真表格' : '看原始 HTML 源码'}</button>` : ''}
          </div>
          ${isEmptyMerge ? '<div class="evidence-note"><span>跨栏合并机制</span>该块位于右栏顶部，因 <code>merge_layout_blocks=True</code> 其正文已自动拼接到左栏末段 <b>#09</b> 末尾，故此处清空防重复，并非漏识！可点上方 #09 亲自验证。</div>'
            : isTable && !showSrc ? `<div class="table-scroll rendered-html-table">${blk.content}</div>`
            : `<pre class="output-code">${esc(blk.content || '（该块为图片/图表或合并吸收块，无文本内容）')}</pre>`}
        </div>
      </div>
      <div class="widget-caption">使用 RTX 3090 真实结果。检测分数按框 IoU 匹配，裁图由原图按输出框加边距重建。最终块包含按配置跳过识别或合并后的内容。</div>
    </div>`;
  }

  // 2. M11 All 8 Samples Gallery
  function renderExpGallery(root) {
    const samples = EXPERIMENT_DATA.samples;
    const idx = Number(root.dataset.idx || 0);
    const tab = root.dataset.tab || 'order';
    const s = samples[idx] || samples[0];
    const img = tab === 'orig' ? s.origImg : (tab === 'det' ? s.detImg : s.orderImg);
    const cats = Object.entries(s.labelCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<span class="cat-pill">${esc(LABEL_CN[k] || k)} ×${v}</span>`).join('');

    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>全部 8 页公开文档实测浏览</b> <span class="widget-label real-badge">补齐 PPT 未展全的全部 8 页</span></div>
        <span class="muted">8 页均值 ${EXPERIMENT_DATA.env.avgSec} s ｜ 全局峰值显存 ${EXPERIMENT_DATA.env.globalPeakVramMiB} MiB</span>
      </div>
      <div class="widget-body">
        <div class="metric-tabs" aria-label="切换 8 页实测样本">
          ${samples.map((x, i) => `<button type="button" data-eg-idx="${i}" aria-pressed="${i === idx}">${x.num} ${esc(x.category)}</button>`).join('')}
        </div>
        <div class="eg-head">
          <h4>${esc(s.title)}</h4>
          <p class="muted">${esc(s.note)}</p>
          <div class="eg-kpis">
            <div><span>耗时</span><b>${s.elapsedSec.toFixed(2)} s</b></div>
            <div><span>峰值显存</span><b>${s.peakVramMiB} MiB</b></div>
            <div><span>非空 / 总块数</span><b>${s.nonemptyBlocks} / ${s.numBlocks}</b></div>
            <div><span>输出字符</span><b>${s.mdChars.toLocaleString()}</b></div>
            <div><span>检测 score 区间</span><b>${s.minDetScore}–${s.maxDetScore}</b></div>
          </div>
          <div class="eg-cats">${cats}</div>
        </div>
        <div class="eg-grid">
          <div>
            <div class="widget-controls" style="margin-bottom:10px">
              <button type="button" data-eg-tab="orig" aria-pressed="${tab === 'orig'}">原始页面</button>
              <button type="button" data-eg-tab="det" aria-pressed="${tab === 'det'}">检测框图</button>
              <button type="button" data-eg-tab="order" aria-pressed="${tab === 'order'}">阅读顺序图</button>
              <button type="button" data-zoom="${img}" data-caption="实测图 · ${esc(s.title)}">放大 ↗</button>
            </div>
            <figure class="paper-figure" style="margin:0"><img src="${img}" alt="${esc(s.title)}"></figure>
          </div>
          <div>
            <div class="rp-out-head"><b>真实生成的 Markdown 节选（前 2200 字）</b></div>
            <pre class="output-code eg-md">${esc(s.mdPreview)}</pre>
          </div>
        </div>
      </div>
      <div class="widget-caption">硬件：RTX 3090 (24GB) · 原生 Paddle 后端 batch=1 · 模型初始化 1.73 s，首帧预热 13.62 s（以上为热启动稳态耗时）。</div>
    </div>`;
  }

  // 3. M11 8-Point Real Latency Scatter Plot
  function renderLatencyScatter(root) {
    const mode = root.dataset.mode || 'chars';
    const sel = Number(root.dataset.sel ?? 6); // default highlight sample 07 outlier
    const samples = EXPERIMENT_DATA.samples;
    const W = 620, H = 310, padL = 56, padR = 26, padT = 24, padB = 46;
    const maxX = mode === 'chars' ? 15500 : 30;
    const maxY = 30;
    const sx = v => padL + (v / maxX) * (W - padL - padR);
    const sy = v => H - padB - (v / maxY) * (H - padT - padB);
    const cur = samples[sel] || samples[6];

    const gridY = [0, 10, 20, 30].map(y => `<line x1="${padL}" y1="${sy(y)}" x2="${W - padR}" y2="${sy(y)}" stroke="#e3eaf1"/><text x="${padL - 8}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="#617184">${y}s</text>`).join('');
    const ticksX = mode === 'chars' ? [0, 5000, 10000, 15000] : [0, 10, 20, 30];
    const gridX = ticksX.map(x => `<line x1="${sx(x)}" y1="${padT}" x2="${sx(x)}" y2="${H - padB}" stroke="#eef2f6"/><text x="${sx(x)}" y="${H - padB + 18}" text-anchor="middle" font-size="11" fill="#617184">${mode === 'chars' ? (x ? x / 1000 + 'k' : '0') : x + '块'}</text>`).join('');

    const pts = samples.map((s, i) => {
      const xv = mode === 'chars' ? s.mdChars : s.nonemptyBlocks;
      const cx = sx(xv), cy = sy(s.elapsedSec);
      const isOutlier = s.id === '07_plain_text_refs';
      const isActive = i === sel;
      const col = isOutlier ? '#b84a39' : (s.id === '05_complex_table_main' ? '#237b73' : '#275cc4');
      return `<g class="scatter-pt ${isActive ? 'active' : ''}" data-ls-sel="${i}" tabindex="0" role="button" aria-label="样本 ${s.num} 耗时 ${s.elapsedSec} 秒">
        <circle cx="${cx}" cy="${cy}" r="${isActive ? 10 : 7}" fill="${col}" stroke="#fff" stroke-width="2"/>
        <text x="${cx + (xv > maxX * 0.8 ? -14 : 12)}" y="${cy + 4}" text-anchor="${xv > maxX * 0.8 ? 'end' : 'start'}" font-size="12" font-weight="${isActive ? '700' : '500'}" fill="${col}">#${s.num}</text>
      </g>`;
    }).join('');

    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>实测耗时多因素散点图（点击圆点看具体原因）</b> <span class="widget-label real-badge">8 页真实数据 · 修正单一因果误判</span></div>
        <div class="widget-controls">
          <button type="button" data-ls-mode="chars" aria-pressed="${mode === 'chars'}">横轴：输出字符数（r=0.828）</button>
          <button type="button" data-ls-mode="blocks" aria-pressed="${mode === 'blocks'}">横轴：非空分块数（r=0.400）</button>
        </div>
      </div>
      <div class="widget-body ls-grid">
        <svg class="scatter-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="8 页耗时散点图">
          ${gridY}${gridX}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#9db0c5" stroke-width="1.5"/>
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#9db0c5" stroke-width="1.5"/>
          <text x="${(padL + W - padR) / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#415569">${mode === 'chars' ? '输出 Markdown 字符数（注意：HTML 标签折算出的 Token 密度高于普通英文）' : '非空区域块数（原生 batch=1 下需逐块串行调用 VLM）'}</text>
          ${pts}
        </svg>
        <div class="ls-detail" aria-live="polite">
          <div class="stage-position">选中样本 ${cur.num} · ${esc(cur.category)}</div>
          <h4>${esc(cur.title)}</h4>
          <p>实测耗时 <b>${cur.elapsedSec.toFixed(2)} s</b> ｜ 输出 <b>${cur.mdChars.toLocaleString()}</b> 字符 ｜ 非空块 <b>${cur.nonemptyBlocks}</b> 个（总 ${cur.numBlocks} 块）｜ 原图 ${cur.width}×${cur.height}</p>
          <p class="muted">${cur.id === '07_plain_text_refs' ? '<b>关键反例（红点）：</b>输出 5,710 字符，比样本 04 的 6,550 少，却用了 23.477 秒。这个样本有 27 个非空后处理块，可用于提出区域处理开销的假设。' : cur.id === '05_complex_table_main' ? '<b>最长页耗时（青点）：</b>样本有 13 个非空后处理块、14,019 个 Markdown 字符，耗时 26.498 秒。记录没有生成 Token 数或分阶段耗时。' : '切换字符数和非空块数，比较样本 04、05、07 在两个横轴上的位置。'}</p>
        </div>
      </div>
      <div class="widget-caption">样本量仅 n=8，本图用于拆解多因素影响（输出 Token 数 + 非空分块次数 + 单块像素规模），不作统计显著性断言。</div>
    </div>`;
  }

  window.V4_WIDGETS = {
    'real-pipeline': renderRealPipeline,
    'exp-gallery': renderExpGallery,
    'latency-scatter': renderLatencyScatter,
  };
})();
