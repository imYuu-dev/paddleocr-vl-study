/* Worked examples for the main lessons. Experiment snippets come from the published data. */
(() => {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  const case08 = EXPERIMENT_DATA.samples.find(sample => sample.num === '08');
  const block = index => case08.blocks.find(item => item.idx === index);
  const demoTable = '<table><tr><td colspan="2">对照结果</td></tr><tr><td>甲</td><td>乙</td></tr></table>';
  const demoOtsl = '<fcel>对照结果<lcel><nl>\n<fcel>甲<fcel>乙<nl>';

  // Only the structure and text of the published table are needed for the preview.
  function previewTable(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const rows = [...template.content.querySelector('table').rows];
    return '<div class="table-scroll teaching-table" tabindex="0" role="region" aria-label="表格渲染预览"><table><tbody>'
      + rows.map(row => '<tr>' + [...row.cells].map(cell => {
        const tag = cell.localName;
        return `<${tag} colspan="${cell.colSpan}" rowspan="${cell.rowSpan}">${escape(cell.textContent)}</${tag}>`;
      }).join('') + '</tr>').join('')
      + '</tbody></table></div>';
  }

  function choices(root, title, source, labels, render) {
    root.innerHTML = `<div class="widget teaching-widget">
      <div class="widget-toolbar"><b>${title}</b><span class="widget-label">${source}</span></div>
      <div class="widget-body">
        <div class="widget-controls" role="group" aria-label="${title}">
          ${labels.map((label, index) => `<button type="button" data-teaching-step="${index}" aria-pressed="false">${label}</button>`).join('')}
        </div>
        <div class="teaching-result" aria-live="polite"></div>
      </div>
    </div>`;
    const buttons = [...root.querySelectorAll('[data-teaching-step]')];
    const result = root.querySelector('.teaching-result');
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      result.innerHTML = render(index);
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
    select(0);
  }

  function patchBudget(root) {
    const sizes = [[112, 56], [224, 112], [112, 112]];
    choices(root, '改尺寸，数一数图块', '教学模拟', sizes.map(([w, h]) => `${w} × ${h} px`), index => {
      const [width, height] = sizes[index];
      const cols = width / 14;
      const rows = height / 14;
      const groups = cols * rows / 4;
      const groupCols = cols / 2;
      const grid = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${cols} 列 ${rows} 行图块，深色线划出 2×2 组">${Array.from({ length: groups }, (_, i) => {
        const x = i % groupCols * 28;
        const y = Math.floor(i / groupCols) * 28;
        return `<rect x="${x}" y="${y}" width="28" height="28" fill="${i % 2 ? '#f7f9fc' : '#e3edfa'}" stroke="#567697" stroke-width=".75"/>
          <path d="M${x + 14} ${y}v28 M${x} ${y + 14}h28" stroke="#8da4bd" stroke-width=".55"/>`;
      }).join('')}</svg>`;
      return `<figure class="patch-diagram">${grid}<figcaption>每个小格为 14 × 14 px。深线圈出一组 2×2 小格。</figcaption></figure>
        <p><code>(${width} ÷ 14) × (${height} ÷ 14) = ${cols * rows}</code> 个视觉编码器位置。</p>
        <p><code>${cols * rows} ÷ 4 = ${groups}</code> 个合并后送入语言模型的视觉位置。这里按调整后的宽高计算。</p>`;
    });
  }

  function formulaPrefix(root) {
    const prefix = [String.raw`\mathbf{x}`, String.raw`\mathbf{x}_{`, String.raw`\mathbf{x}_{l+`, String.raw`\mathbf{x}_{l+l}`];
    const explanations = [
      '先生成基线上的粗体 x。视觉输入还提供了右下角笔画的线索。',
      '下划线和左花括号开启下标。此处的输出还需要后续内容和右括号。',
      '继续写下标中的 l 与加号。已有前缀和裁图共同影响下一步预测。',
      '这里按原图写出 l 并闭合下标。经核对原论文（arXiv:1603.08029）LaTeX 源码，原作者此处确实写成了 x_{l+l}，模型忠实还原了原文。',
    ];
    const formula = block(15);
    const image = `<figure class="teaching-crop"><button type="button" class="zoom-image" data-zoom="${formula.crop}" data-caption="样本 08 第 15 块 · 按最终框重建的局部图"><img src="${formula.crop}" alt="样本 08 第 15 块公式，注意等号左侧的第一处下标" loading="lazy"></button><figcaption>实测原页局部 · 观察等号左边的下标。下方按 LaTeX 片段演示生成。</figcaption></figure>`;
    choices(root, '按顺序补出左侧公式', '真实裁图 · 模拟生成', ['写 x', '打开下标', '追加 l+', '写 l 并闭合'], index =>
      `${image}<pre class="output-code">${escape(prefix[index])}</pre><p>${explanations[index]}</p>
       <p class="muted">步骤按人可读的 LaTeX 片段切分，真实 Token 边界和预测概率未记录。</p>`);
  }

  function tableStructure(root) {
    const real = block(3).content;
    choices(root, '同一行跨两格，怎么告诉程序？', '教学合并格 · 样本 08 对照',
      ['写 OTSL', '转 HTML', '渲染教学表', '看样本 08'], index => [
        `<pre class="output-code">${escape(demoOtsl)}</pre><p>第一行只有一个内容单元格，下一列延续左格。换行后，第二行起两个独立的格。</p>`,
        `<pre class="output-code">${escape(demoTable.replace(/<tr>/g, '\n  <tr>').replace('</table>', '\n</table>'))}</pre><p>第一行的 <code>colspan="2"</code> 表示一个格占两列。</p>`,
        `${previewTable(demoTable)}<p>对照结果占满表头，甲和乙各占一列。</p>`,
        `${previewTable(real)}<p>找出横跨三列的表头和纵跨三行的首列。</p>
          <details><summary>查看实验记录中的原始 HTML</summary><pre class="output-code">${escape(real)}</pre></details>`,
      ][index]);
  }

  function trainingExample(root) {
    const loss = probability => (-Math.log(probability)).toFixed(3);
    choices(root, '用一次真实漏字理解训练和推理', '概率与更新为教学模拟',
      ['训练 · 更新前', '训练 · 更新后示意', '推理 · 参数固定'], index => {
        if (index === 2) {
          return '<ol class="teaching-steps"><li>输入裁图和识别指令</li><li>用已训练的参数预测下一个 Token</li><li>把输出接回前缀，继续生成</li></ol><p>推理没有标准答案可用于计算训练损失，参数保持固定。</p>';
        }
        const probability = index === 0 ? 0.2 : 0.8;
        return `<ol class="teaching-steps"><li>输入裁图、识别指令和答案前缀（如 <code>Spring</code>）</li><li>读取目标字符（如 <code>en</code>）的预测概率</li><li>用损失计算梯度，优化器更新可训练参数</li></ol>
          <p>设正确符号的概率为 <code>${probability}</code>，单个位置的损失就是 <code>−ln(${probability}) ≈ ${loss(probability)}</code>。</p>
          <p>${index === 0 ? '梯度说明哪些参数的微小变化会让损失上升或下降，反向传播把这条信息传到上游。' : '假设若干次更新后正确符号的概率升到 0.8。下降的是这个位置的损失，还要用留出的样本验证识别能力。'}</p>`;
      });
  }

  function outputFields(root) {
    choices(root, '核对样本 08 的真实结果字段', '由公开实验记录生成',
      ['#03 表格块', '#11 图注块', '#15 公式块'], index => {
        const item = block([3, 11, 15][index]);
        const output = {
          block_id: item.idx - 1,
          block_order: item.order,
          block_label: item.label,
          block_bbox: item.bbox,
          block_content: item.content,
        };
        return `<pre class="output-code">${escape(JSON.stringify(output, null, 2))}</pre>
          <p>按框的交并比（IoU）匹配到的检测分数为 <code>${item.detScore.toFixed(4)}</code>。它来自检测记录，不能给 HTML、人名或 LaTeX 的字符打置信分。</p>
          <p class="muted">这是用公开实验记录重建的字段摘录，<code>block_id</code> 由网页块号减 1 得到。表格和图注的 <code>block_order</code> 为 <code>null</code>，公式为 4。</p>`;
      });
  }

  function zoomPhoto(src, description) {
    return `<button type="button" class="zoom-image" data-zoom="${src}" data-caption="${description}" aria-label="放大${description}">
      <img src="${src}" alt="${description}" loading="lazy"></button>`;
  }

  function ocrLine(root) {
    const firstPage = EXPERIMENT_DATA.baseline['01_dual_column_intro'];
    const title = firstPage.sampleLines.find(line => line.startsWith('Boosting'));
    const stages = [
      ['orig', '原始图片', '图片里有标题和作者信息。我们只想抄下标题第一行。'],
      ['det', '检测文字行', '绿框像荧光笔，只圈出文字在哪里。用第一行的框回原图，就可以裁出下一步的小图。'],
      ['line', '裁出第一行并识别', '比较图片里的 Efficiency 和输出。模型在一个单词中间多加了空格。'],
    ];
    choices(root, '读一行论文标题', 'PP-OCRv5 实测', stages.map(s=>s[1]), index => {
      const [file, titleText, guide] = stages[index];
      return zoomPhoto(`assets/experiment/crops/ocr_demo_${file}.jpg`, titleText)
        + (index === 2 ? `<pre class="output-code">${escape(title)}</pre>` : '') + `<p>${guide}</p>`;
    });
  }

  function cropTest(root) {
    const [left, top, right, bottom] = block(3).bbox;
    const width = right - left;
    const height = bottom - top;
    choices(root, '移动表格框的上边', '真实页面 · 模拟错裁', ['完整表格', '上边下移 40 px'], index => {
      const shift = index * 40;
      const clip = shift ? `<rect width="${width}" height="${shift}" fill="#f6f6f6"/>
          <path d="M0 ${shift}H${width}" stroke="#b34320" stroke-width="2"/>` : '';
      return `<svg class="crop-test" viewBox="0 0 ${width} ${height}" role="img" aria-label="${shift ? '表头被切掉，红线以下是保留的部分' : '完整表格，第一行横跨三列'}">
        <image href="${case08.origImg}" x="-${left}" y="-${top}" width="${case08.width}" height="${case08.height}"/>${clip}
      </svg>
      <p>左上角 (${left}, ${top + shift})　右下角 (${right}, ${bottom})</p>
      <p>${shift ? '只剩 87 像素高。红线以上的表头已被裁掉，即使把剩下的字都认对，也无法从这些像素读回列标题。' : '第一行的 generalized residual blocks 横跨三列。留意只改变一个坐标会发生什么。'}</p>`;
    });
  }

  function formulaEvidence() {
    const formula = block(15);
    const actual = formula.content.trim().split('=')[0].replace(/^\$\$\s*/, '');
    return `<div class="formula-evidence">
      <button type="button" class="zoom-image" data-zoom="${formula.crop}" data-caption="样本 08 · 第 15 块完整公式" aria-label="放大完整公式">
        <svg viewBox="7 21 88 48" role="img" aria-label="公式开头的 x 和下标 l 加 l">
          <image href="${formula.crop}" width="835" height="87"/>
        </svg>
      </button>
      <div><span>原论文源码</span><b><i>l</i> + <em><i>l</i></em></b></div>
      <div><span>模型识别</span><b><i>l</i> + <em><i>l</i></em></b></div>
    </div>
    <p class="formula-code">实测 LaTeX　<code>${escape(actual)}</code></p>`;
  }

  function nameErrorEvidence() {
    const cap = block(11);
    return `<div class="formula-evidence">
      <button type="button" class="zoom-image" data-zoom="${cap.crop}" data-caption="样本 08 · 第 11 块 Table 4 图注（检测分 0.9695）" aria-label="放大样本 08 第 11 块图注">
        <img src="${cap.crop}" alt="样本 08 第 11 块 Table 4 图注：Springenberg et al." loading="lazy">
      </button>
      <div><span>原始论文</span><b>Spring<em>en</em>berg</b></div>
      <div><span>模型识别</span><b>Springberg</b></div>
    </div>
    <p class="formula-code">检测框分数 <code>${cap.detScore.toFixed(4)}</code>　实际输出片段：<code>from Springberg et al. (2014)</code></p>`;
  }

  function visualJourney(root) {
    const crop = block(15).crop;
    const steps = ['看图', '提取向量', '转换表示', '生成公式'];
    choices(root, '一张公式图经过了什么？', '真实裁图 · 中间计算示意', steps, index => {
      const visual = index < 2 ? `<div class="formula-patch ${index===1?'show-patches':''}">${zoomPhoto(crop,'样本 08 公式局部')}</div>` : '';
      return visual + [
        '<p>从原图裁出公式，尽量保留长宽比。看第一个 x 的右下角，那里有三个挨得很近的符号。</p>',
        `<p class="feature-sample">一个图块 → <code>[0.2, 0.8, −0.3, …]</code></p>
          <p>视觉编码器综合每格的笔画和周围格子的位置。示意中的一排数字代表一格的特征，网格仅帮助理解切块。</p>`,
        `<div class="projection-line"><span>相邻 2 × 2 个位置<b>4 × 1152 个数</b></span><span>合成一组<b>4608 个数</b></span><span>两层 MLP 投影后<b>1024 个数</b></span></div>
          <p>投影器就像一座翻译桥。语言模型的每个输入位置接收 1024 个数。投影器学习怎样把这一组特征转换到它能使用的表示空间，交出去的仍然是一排数字。</p>`,
        `<p>把视觉向量和公式指令交给语言模型，它会陆续写出表示公式的 LaTeX 代码。下划线引出下标，花括号把属于下标的字符圈在一起。</p>
          ${formulaEvidence()}<p>模型完整还原了原论文的下标结构（经核对 arXiv:1603.08029 源码，原作者此处确实写成了 <code>x_{l+l}</code>，右侧才是 <code>r_{l+1}</code>）。</p>`,
      ][index];
    });
  }

  function taskExamples(root) {
    const examples = [
      [14, '正文', 'OCR:', '把段落读成可复制的文本。下方节选开头。'],
      [15, '公式', 'Formula Recognition:', '把下标写成 LaTeX。核对等号左边的输出。'],
      [3, '表格', 'Table Recognition:', '保留单元格和跨度。下方是最终 HTML 的渲染结果。'],
    ];
    choices(root, '同页的三种任务', '样本 08 · 实测输出节选', examples.map(x=>x[1]), index => {
      const [id, label, instruction, guide] = examples[index];
      const {crop, content} = block(id);
      const output = id === 3 ? previewTable(content)
        : `<pre class="output-code">${escape(id === 15 ? content.split('=')[0].trim().replace(/^\$\$\s*/, '') : content.slice(0,130)+'…')}</pre>`;
      return `<div class="task-comparison"><div>${zoomPhoto(crop, label+'裁图')}<p>指令　<code>${instruction}</code></p></div>
        <div>${output}<p>${guide}</p></div></div>`;
    });
  }

  function caseSpread(root) {
    const regions = [[3, '合并表头'], [15, '公式下标']];
    const {origImg, width, height} = case08;
    root.innerHTML = `<figure class="case-spread">
      <div class="case-original">
        <button type="button" class="zoom-image" data-zoom="${origImg}" data-caption="样本 08 · 原始论文页" aria-label="放大样本 08 原页">
          <img src="${origImg}" alt="样本 08，表格在页上方，公式在页下方" width="${width}" height="${height}">
          <svg viewBox="0 0 ${width} ${height}" aria-hidden="true">
            ${regions.map(([index]) => {
              const [x, y, right, bottom] = block(index).bbox;
              return `<rect data-case-box="${index}" x="${x}" y="${y}" width="${right-x}" height="${bottom-y}" vector-effect="non-scaling-stroke"/>`;
            }).join('')}
          </svg>
        </button>
      </div>
      <div class="case-reading">
        <div class="widget-controls" role="group" aria-label="选择观察区域">
          ${regions.map(([index,label]) => `<button type="button" data-case-region="${index}">${label}</button>`).join('')}
        </div>
        <div class="case-detail" aria-live="polite"></div>
      </div>
      <figcaption>样本 08 · 原页上的实线框标出了当前局部。裁图按实测坐标重建，点击图片可放大。</figcaption>
    </figure>`;
    function select(index) {
      root.querySelectorAll('[data-case-box]').forEach(rect => {
        rect.classList.toggle('active', Number(rect.dataset.caseBox) === index);
      });
      root.querySelectorAll('[data-case-region]').forEach(button => {
        button.setAttribute('aria-pressed', Number(button.dataset.caseRegion) === index);
      });
      const item = block(index);
      root.querySelector('.case-detail').innerHTML = index === 3
        ? `${zoomPhoto(item.crop, '样本 08 · 表格原图')}
            <p>先找右下角的 <b>RiR</b>。向左找行名，向上找列名，两处都是 Y。只留下名字，就丢了这两个条件。</p>
            <div class="case-output-label">实际输出 · 高亮格保留了跨行和跨列关系</div>
            ${previewTable(item.content)}`
        : `${zoomPhoto(item.crop, '样本 08 · 公式原图')}
            <p>看第一个 <i>x</i> 的右下角。位置告诉我们这里是下标，LaTeX 用 <code>_{...}</code> 把它与主符号区分开。</p>
            ${formulaEvidence()}
            <p>系统保留了完整的下标层级并忠实还原了原论文印刷内容（原作者此处笔误写成了 <code>l+l</code>）；而同页真正发生字符漏识的是第 11 块图注里的英文人名 <code>Springenberg</code>。</p>`;
    }
    root.querySelectorAll('[data-case-region]').forEach(button => {
      button.addEventListener('click', () => select(Number(button.dataset.caseRegion)));
    });
    select(3);
  }

  window.TEACHING_RENDERERS = {
    'ocr-line': ocrLine,
    'crop-test': cropTest,
    'vlm': visualJourney,
    'task-examples': taskExamples,
    'formula-evidence': root => {
      root.innerHTML = `<figure class="error-pair">${nameErrorEvidence()}<figcaption>样本 08 第 11 块 Table 4 图注的真实漏字错误：检测框分数高达 0.9695，模型仍把 Springenberg 漏认成 Springberg（注：同页 #15 公式左侧的 x_{l+l} 经核对原论文 arXiv:1603.08029 源码为原作者笔误，模型实际忠实还原）。</figcaption></figure>`;
    },
    'case-spread': caseSpread,
    'patch-budget': patchBudget,
    'formula-prefix': formulaPrefix,
    'table-structure': tableStructure,
    'training-example': trainingExample,
    'output-fields': outputFields,
  };
})();
