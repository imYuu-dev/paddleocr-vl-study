/* V4 real-experiment interactive widgets Part 2: OCR Compare, Error Forensics, Defense Trainer. */
'use strict';

(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // 4. M11 PP-OCRv5 vs PaddleOCR-VL Same-Page Comparison
  function renderOcrCompare(root) {
    const sid = root.dataset.sample || '05_complex_table_main';
    const showHtmlSrc = root.dataset.htmlSrc === 'true';
    const base = EXPERIMENT_DATA.baseline[sid];
    const vl = EXPERIMENT_DATA.samples.find(s => s.id === sid);
    const ratio = (vl.elapsedSec / base.elapsedSec).toFixed(1);
    const isTablePage = sid === '05_complex_table_main';

    const vlContent = isTablePage
      ? (showHtmlSrc
          ? `<pre class="output-code eg-md">${esc(vl.firstTableHtml.slice(0, 2600))}\n...（完整 25 行 HTML 含 3 处 rowspan）</pre>`
          : `<div class="table-scroll rendered-html-table oc-table">${vl.firstTableHtml}</div>`)
      : `<pre class="output-code eg-md">${esc(vl.mdPreview)}</pre>`;

    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>同页硬碰硬：普通 PP-OCRv5 vs PaddleOCR-VL v1</b> <span class="widget-label real-badge">真实双模型对照 · 任务边界不同</span></div>
        <div class="widget-controls">
          <button type="button" data-oc-sample="05_complex_table_main" aria-pressed="${isTablePage}">样本 05 · 25×10 跨栏大表</button>
          <button type="button" data-oc-sample="01_dual_column_intro" aria-pressed="${!isTablePage}">样本 01 · 双栏学术首页</button>
        </div>
      </div>
      <div class="widget-body">
        <div class="oc-banner">
          <div><span class="tag teaching">普通文字识别 · PP-OCRv5</span><strong>${base.elapsedSec.toFixed(2)} 秒</strong><small>${base.numLines} 行散碎纯文本（平均识别分 ${base.meanRecScore}）</small></div>
          <div class="oc-vs">快约 ${ratio} 倍<br><small>但任务不同，不能直接判优劣</small></div>
          <div><span class="tag implementation">文档结构解析 · PaddleOCR-VL v1</span><strong>${vl.elapsedSec.toFixed(2)} 秒</strong><small>${isTablePage ? '25×10 含 rowspan 合并单元格 HTML 表格' : '标题/摘要/双栏合并/脚注完整 Markdown'}</small></div>
        </div>
        <div class="oc-grid">
          <div class="oc-col">
            <div class="rp-out-head"><b>PP-OCRv5 实际输出（前 40 行节选）</b><button type="button" data-zoom="${base.img}" data-caption="实测对照 · PP-OCRv5 检测框图">看检测图 ↗</button></div>
            <pre class="output-code eg-md">${esc(base.sampleLines.map((l, i) => `${String(i + 1).padStart(2, '0')}. ${l}`).join('\n'))}</pre>
            <p class="muted">${isTablePage ? '注意第 11–12 行：表头与行数据全被打散成一维字符串，<code>FormulaCDM</code> 误识为 <code>FormulacDM</code>，<code>Pipeline Tools</code> 跨 3 行的合并关系彻底消失。' : '注意第 1 行 CVF 图标误识为 <code>CyF</code>，<code>Efficiency</code> 断开成 <code>Effi ciency</code>，作者名粘连且双栏无法自动分栏重组。'}</p>
          </div>
          <div class="oc-col">
            <div class="rp-out-head">
              <b>PaddleOCR-VL v1 实际输出</b>
              <div>
                ${isTablePage ? `<button type="button" data-oc-htmlsrc="${!showHtmlSrc}">${showHtmlSrc ? '看真表格渲染' : '看 HTML 源码 (rowspan)'}</button>` : ''}
                <button type="button" data-zoom="${vl.orderImg}" data-caption="实测对照 · PaddleOCR-VL 阅读顺序图">看顺序图 ↗</button>
              </div>
            </div>
            ${vlContent}
            <p class="muted">${isTablePage ? '点上方“看 HTML 源码”可见 <code>&lt;td rowspan=&quot;3&quot;&gt;Pipeline Tools&lt;/td&gt;</code>，25 行×10 列核心数值（92.62 / 90.67 / 86.73）全部精准归位。' : '准确区分 <code>doc_title</code>、<code>abstract</code>、<code>footnote</code> 与页码，左栏末段与右栏首段自动无缝衔接。'}</p>
          </div>
        </div>
      </div>
      <div class="widget-caption">比较边界声明：PP-OCRv5 只做文本行检测与识别，没有版面分析、阅读顺序和表格结构模块；多花的时间换的是整页结构化还原能力。</div>
    </div>`;
  }

  // 5. M12 Real Error & Edge-Case Forensics Inspector
  const ERROR_CASES = [
    {
      id: 'formula',
      tab: '① 样本 08 · 公式下标误识',
      title: '极小斜体数字 1 被误识为字母 l（Block #15）',
      img: 'assets/experiment/crops/fail_08_formula_crop.jpg',
      imgCap: '样本 08 原始公式局部（红框处原为 x_{l+1}）',
      expected: 'x_{l+<mark class="diff-ok">1</mark>} = σ(W\'_l x_l) ⇔ [r_{l+1}; t_{l+1}] = ...',
      actual: 'x_{l+<mark class="diff-bad">l</mark>} = σ(W\'_l x_l) ⇔ [r_{l+1}; t_{l+1}] = ...',
      observed: 'PP-DocLayoutV2 准确框出独立公式且置信度高；右侧紧邻的 r_{l+1}、t_{l+1} 与整个矩阵括号均识别正确，唯独最左侧极小斜体下标 1 被输出成字母 l（另出现双括号 (( 冗余）。',
      hypotheses: '【需进一步验证，不可武断单一归因】可能涉及三类候选原因：① 原图该下标像素极小、斜体 1 与 l 笔画近乎重合；② 裁图进 NaViT 编码器时的缩放分辨率是否损失了笔画钩角；③ 0.3B 语言解码器刚输出前一个字母 l，受上下文先验带偏。需通过放大裁图重测或调整像素预算验证。',
    },
    {
      id: 'latex',
      tab: '② 样本 04 · 花体 LaTeX 失真',
      title: '花体徽标漏掉字母 a，行内定界符丢反斜杠（Block #10）',
      img: 'assets/experiment/crops/fail_04_latex_crop.jpg',
      imgCap: '样本 04 Block #10 原图局部（含花体 LaTeX 与 \\(...\\)）',
      expected: '...into <mark class="diff-ok">LaTeX</mark>, distinguishing between inline <mark class="diff-ok">\\(...\\)</mark> and display...',
      actual: '...into <mark class="diff-bad">L $_T$ E $_X$</mark>, distinguishing between inline <mark class="diff-bad">($\\ldots$)</mark> and display...',
      observed: '错落排版的花体徽标 LaTeX 被模型当成了数学上下标拆分，且直接漏掉了上抬的小字母 a；紧接着的行内公式定界符 \\(...\\) 丢失了反斜杠，变成普通括号。',
      hypotheses: '【需进一步验证】花体徽标故意让字母 A 上浮、E 下沉，视觉特征极像数学公式上下标；模型训练时频繁把 \\(...\\) 作为公式包裹符而非待输出的字面文本，导致它把反斜杠吃掉了。',
    },
    {
      id: 'chart',
      tab: '③ 样本 02/08 · 默认关图表',
      title: '默认关闭图表识别时，柱状图与架构图内部文字完全不解析',
      img: 'assets/experiment/layout/02_mixed_fig_chart_det.jpg',
      imgCap: '样本 02 检测结果：Figure 2 被标为 image，默认仅裁图保存',
      expected: '若系统需要检索柱状图中的 39.3% / 60.3% 数据，需开启图表解析或额外处理',
      actual: '默认 <code>use_chart_recognition=False</code> → 样本 02/03 标为 <code>image</code>、样本 08 标为 <code>chart</code>，输出仅为图片链接，图内数字零提取；另所有 <code>Table 1..7</code> 表题统一标为 <code>figure_title</code>。',
      observed: '这属于<b>配置与模型能力边界的典型区别</b>：论文 Table 6 证明 0.9B 具备图表转数据表能力（RMS-F1 0.8440），但官方默认流水线出于速度与通用性考量关闭了该开关。',
      hypotheses: '如果要做财报或研报 RAG，必须显式开启 <code>use_chart_recognition=True</code> 并实测耗时与精度变化；架构图（如 Fig. 4）即便开启图表识别，也属于流程图而非标准统计图，仍需专门方案。',
    },
    {
      id: 'latency',
      tab: '④ 样本 05/07 · 本地长解码瓶颈',
      title: '原生单页模式下，长表（26.5s）与多块页（23.5s）延迟偏高',
      img: 'assets/experiment/layout/07_plain_text_refs_order.jpg',
      imgCap: '样本 07 被切出 27 个独立参考文献块，串行耗时达 23.48 秒',
      expected: '论文 Table 7（A100 + vLLM batch 512）吞吐达 1.62 页/秒（均摊 ~0.62 秒/页）',
      actual: '本地 RTX 3090 原生 Paddle（<code>batch_size=1</code>）：样本 05 耗时 <mark class="diff-bad">26.50 秒</mark>（14,019 字长表），样本 07 耗时 <mark class="diff-bad">23.48 秒</mark>（27 个非空块）。',
      observed: '日志明确提示 <code>local model only supports batch size of 1</code>，导致每页几十个小块无法打包并行，且长表格自回归逐 token 解码成本极高。',
      hypotheses: '生产级文档入库必须配合 vLLM / SGLang 推理服务做连续批处理；而对毫秒级工业产线喷码检测，自回归 VLM 路线本身就不适用在线实时环节。',
    },
    {
      id: 'merge',
      tab: '⑤ 样本 01 · 跨栏合并辨析',
      title: '排错实战：为什么右栏 #10 内容为空却不是错误？',
      img: 'assets/experiment/crops/01_dual_column_intro_b10.jpg',
      imgCap: '样本 01 右栏顶部 Block #10 原图局部（跨栏续段）',
      expected: '左栏末段 #09 与右栏顶部 #10 属于同一自然段，应连贯拼成一段完整英文',
      actual: 'JSON 中 <code>#09</code> 长度 698 字符（已含 #10 全文），<code>#10</code> 置空 <code>""</code> → 最终 Markdown <mark class="diff-ok">完整连贯，零漏字、零重复</mark>！',
      observed: '这是 <code>merge_layout_blocks=True</code> 的正常跨栏合并行为，我们在样本 01/04/05 三页均观察到完全一致的机制。',
      hypotheses: '给所有复现者的黄金教训：做自动化质检脚本时，绝不能单凭 JSON 里某个 <code>text</code> 块为空就判定漏识，必须与前序块及最终 Markdown 联合核验。',
    },
  ];

  function renderErrorInspector(root) {
    const curId = root.dataset.case || 'formula';
    const c = ERROR_CASES.find(x => x.id === curId) || ERROR_CASES[0];
    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>真实错误与边界溯源（观察与推测严格分离）</b> <span class="widget-label real-badge">全部取自 RTX 3090 真实产物</span></div>
      </div>
      <div class="widget-body">
        <div class="metric-tabs" aria-label="切换 5 个真实案例">
          ${ERROR_CASES.map(x => `<button type="button" data-ei-case="${x.id}" aria-pressed="${x.id === curId}">${esc(x.tab)}</button>`).join('')}
        </div>
        <div class="ei-grid">
          <figure class="paper-figure" style="margin:0">
            <button type="button" class="zoom-image" data-zoom="${c.img}" data-caption="真实实测案例 · ${esc(c.imgCap)}"><img src="${c.img}" alt="${esc(c.imgCap)}"><span>放大局部 ↗</span></button>
            <figcaption><b>实测局部图</b>　${esc(c.imgCap)}</figcaption>
          </figure>
          <div class="ei-detail">
            <h4>${esc(c.title)}</h4>
            <div class="diff-pair">
              <div><span>预期内容 / 条件</span><p>${c.expected}</p></div>
              <div><span>本次实测实际输出</span><p>${c.actual}</p></div>
            </div>
            <div class="ei-block"><b>确凿观察（直接从原图与 JSON 核实）：</b><p>${c.observed}</p></div>
            <div class="ei-block warn-bg"><b>待进一步验证的可能原因 / 工程启示：</b><p>${c.hypotheses}</p></div>
          </div>
        </div>
      </div>
    </div>`;
  }

  // 6. M12 8-Question Experiment Defense Trainer
  const DEFENSE_QA = [
    { id: 'dq1', q: '1. 为什么你实测 PaddleOCR-VL（26.5秒）比普通 PP-OCRv5（1.27秒）慢了 20 倍？', ans: '核心原因是两者完成的不是同一个任务：PP-OCRv5 只做文本行检测识别，交出 298 行散碎字符串，表格行列和双栏顺序全丢；PaddleOCR-VL 额外做了 25 类版面定位、阅读顺序预测和 0.9B 自回归多模态解码，完整还原了带 rowspan 的 25×10 HTML 表格。其次，本地原生模式只能 batch=1 串行逐块解码，也会拉长耗时。', ev: '证据：M11 同页对照（样本 05：1.27s 298 行 vs 26.50s 25×10 HTML 表格）。' },
    { id: 'dq2', q: '2. 论文说每秒能处理 1.62 页，为什么你在 RTX 3090 上平均一页要 16.1 秒？', ans: '四个测试条件完全不同：① 硬件不同（论文 A100 vs 我实验室 RTX 3090）；② 推理引擎不同（论文用 vLLM 0.10.2 连续批处理，我用的是原生 Paddle 本地后端且强制 batch_size=1）；③ 批大小不同（论文 PDF batch=512 满载 GPU，本地是单页串行）；④ 官方权重默认 max_pixels=2,822,400 高于论文 L 档的 627,200。', ev: '证据：M8 Table 7 / Table S4 与 M9 权重 preprocessor_config.json 实查。' },
    { id: 'dq3', q: '3. 你怎么证明自己跑的确实是论文原版（v1），而不是最新版 PaddleOCR-VL-1.5？', ans: '三道实证锁定原版：① 隔离环境锁定 paddleocr==3.3.2 和 paddlex==3.3.12（v1.5 尚未引入该版本线）；② 检查 PaddleOCR-VL.yaml 确认布局模型是 PP-DocLayoutV2（矩形框 + 指针网络），不是 v1.5 的多边形 PP-DocLayoutV3；③ 记录了从百度 BOS 拉取的权重大小与 SHA256（PP-DocLayoutV2 202.34 MB 45404a84…；0.9B 1828.44 MB 3085f104…）。', ev: '证据：M9 版本锁定与权重 SHA256 清单。' },
    { id: 'dq4', q: '4. 你跑的 8 页公开文档全部成功，这能说明模型准确率达到 100% 或接近 92.62 吗？', ans: '不能！“8 页全跑通”只代表流程完整执行无报错、结构化文件正常生成，不等于每个字、每个公式和每个单元格都零误差；事实上我自己就在样本 08 抓到了公式下标 x_{l+1}→x_{l+l}、样本 04 抓到了花体 LaTeX 漏字。而且这 8 页没有人工标注真值（GT），按学术规范不能自行计算或宣称准确率。', ev: '证据：M9 边界声明 + M12 真实错误案例。' },
    { id: 'dq5', q: '5. 为什么这次没有复现论文里的 92.62 分或重新训练模型？', ans: '两方面原因：第一，这门课重在理解方法与动手验证，论文训练用了 29M 图文对和 2.7M 指令数据，单卡 3090 无法也没必要重复预训练；第二，用本次实测原生 16.1 秒/页估算，跑完 OmniDocBench v1.5 全量 1,355 页仅推理就需 6 个多小时，且官方默认权重像素预算与论文 L 档不同，若未配齐 vLLM 和 XeLaTeX CDM 评测链路，勉强算分反而口径失真。', ev: '证据：M9 工作量估算器（1,355×16.1s ≈ 6.06 小时）与 M12 三方条件对照表。' },
    { id: 'dq6', q: '6. 论文说它能解析图表，为什么你跑的样本 02 和 08 里的图表没转成数据表？', ans: '我核查了官方默认配置文件 PaddleOCR-VL.yaml 和输出 JSON 的 model_settings：官方默认把 use_chart_recognition 设为了 False，所以运行时把图表仅按 image/chart 裁图保存，没有触发图表识别指令。这正好提醒我们区分“模型训练具备的能力（Table 6 RMS-F1 0.8440）”和“默认推理配置实际开启的功能”。', ev: '证据：M10 真实 JSON model_settings 与 M12 错误案例 ③。' },
    { id: 'dq7', q: '7. 样本 08 的公式下标 x_{l+1} 认成了 x_{l+l}，你能确定是视觉编码器还是语言模型错了？', ans: '在没有做额外受控实验前，我不能武断拍板。通过原图局部可见，该处斜体 1 极小、与字母 l 视觉高度接近；但根因究竟偏向裁图边界、进编码器前的像素缩放，还是语言解码受前面刚生成的 l 影响，需要通过放大局部裁图重跑或改变 max_pixels 进一步排查。', ev: '证据：M12 案例 ① 观察与待验证假设严格分离。' },
    { id: 'dq8', q: '8. 如果把这套系统用到法律卷宗或档案数字化，默认输出的 JSON 够直接做质量人工复核吗？', ans: '不够！我核验过真实 *_res.json：第一阶段 layout_det_res.boxes 里有检测框置信度 score（按本次 PaddleX 的类别阈值过滤，部分类别为 0.4、部分为 0.5，排查时需先读类别再查该类阈值），但第二阶段 0.9B VLM 输出的 parsing_res_list 默认不提供识别置信度，本次实验也没有实现 Token Logprobs 置信度输出。部分底层生成后端虽然可以支持采集 Token Logprobs，但必须先核实实际接口能力，且 Token Logprobs 不等于经过校准的识别正确概率；真正做质量复核，还必须结合业务字段规则、表格行列与公式语法等结构一致性校验，以及基于 block_bbox 回溯原图的人工抽检。', ev: '证据：M10 真实 JSON 字段拆解与 M12 工程迁移表。' },
  ];

  function renderDefenseTrainer(root) {
    const notes = (window.__getStudyNotes && window.__getStudyNotes()) || {};
    root.innerHTML = `<div class="widget v4-widget">
      <div class="widget-toolbar">
        <div><b>实验与方法高频答辩训练（8 题）</b> <span class="widget-label">先写一句话自己答，再点展开核对</span></div>
      </div>
      <div class="widget-body defense-list">
        ${DEFENSE_QA.map(item => `
          <div class="defense-item">
            <h4>${esc(item.q)}</h4>
            <textarea data-note="${item.id}" rows="2" placeholder="先别偷看参考，试着用自己的大白话写一句回答思路...">${esc(notes[item.id] || '')}</textarea>
            <details class="optional-detail">
              <summary>展开参考口播与实证依据</summary>
              <p>${esc(item.ans)}</p>
              <p class="muted"><small>${esc(item.ev)}</small></p>
            </details>
          </div>`).join('')}
      </div>
    </div>`;
  }

  window.V4_WIDGETS = Object.assign(window.V4_WIDGETS || {}, {
    'ocr-compare': renderOcrCompare,
    'error-inspector': renderErrorInspector,
    'defense-trainer': renderDefenseTrainer,
  });
})();
