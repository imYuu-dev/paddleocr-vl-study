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
        <p><code>${cols * rows} ÷ 4 = ${groups}</code> 个合并后送入语言模型的视觉位置。真实处理器会先做尺寸调整。</p>`;
    });
  }

  function formulaPrefix(root) {
    const prefix = [String.raw`\mathbf{x}`, String.raw`\mathbf{x}_{`, String.raw`\mathbf{x}_{l+`, String.raw`\mathbf{x}_{l+1}`];
    const explanations = [
      '先生成基线上的粗体 x。视觉输入还提供了右下角笔画的线索。',
      '下划线和左花括号开启下标。此处的输出还需要后续内容和右括号。',
      '继续写下标中的 l 与加号。已有前缀和裁图共同影响下一步预测。',
      '这里按原图写出 1 并闭合下标。样本 08 的实测输出在这一处写成 l。',
    ];
    const formula = block(15);
    const image = `<figure class="teaching-crop"><button type="button" class="zoom-image" data-zoom="${formula.crop}" data-caption="样本 08 第 15 块 · 按最终框重建的局部图"><img src="${formula.crop}" alt="样本 08 第 15 块公式，注意等号左侧的第一处下标" loading="lazy"></button><figcaption>实测原页局部 · 观察等号左边的下标。下方按 LaTeX 片段演示生成。</figcaption></figure>`;
    choices(root, '按顺序补出左侧公式', '真实裁图 · 模拟生成', ['写 x', '打开下标', '追加 l+', '写 1 并闭合'], index =>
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
    choices(root, '同一张公式图，切换训练和推理', '概率与更新为教学模拟',
      ['训练 · 更新前', '训练 · 更新后示意', '推理 · 参数固定'], index => {
        if (index === 2) {
          return '<ol class="teaching-steps"><li>输入裁图和公式指令</li><li>用已训练的参数预测下一个 Token</li><li>把输出接回前缀，继续生成</li></ol><p>推理没有标准答案可用于计算训练损失，参数保持固定。</p>';
        }
        const probability = index === 0 ? 0.2 : 0.8;
        return `<ol class="teaching-steps"><li>输入裁图、公式指令和答案前缀</li><li>读取正确符号 1 的概率</li><li>用损失计算梯度，优化器更新可训练参数</li></ol>
          <p>设正确符号的概率为 <code>${probability}</code>，单个位置的损失就是 <code>−ln(${probability}) ≈ ${loss(probability)}</code>。</p>
          <p>${index === 0 ? '梯度说明哪些参数的微小变化会让损失上升或下降，反向传播把这条信息传到上游。' : '假设若干次更新后正确符号的概率升到 0.8。下降的是这个位置的损失，还要用留出的样本验证识别能力。'}</p>`;
      });
  }

  function outputFields(root) {
    choices(root, '核对样本 08 的真实结果字段', '由公开实验记录生成',
      ['#03 表格块', '#15 公式块'], index => {
        const item = block(index === 0 ? 3 : 15);
        const output = {
          block_id: item.idx - 1,
          block_order: item.order,
          block_label: item.label,
          block_bbox: item.bbox,
          block_content: item.content,
        };
        return `<pre class="output-code">${escape(JSON.stringify(output, null, 2))}</pre>
          <p>按框的交并比（IoU）匹配到的检测分数为 <code>${item.detScore.toFixed(4)}</code>。它来自检测记录，不能给 HTML 或 LaTeX 的字符打置信分。</p>
          <p class="muted">这是用公开实验记录重建的字段摘录，<code>block_id</code> 由网页块号减 1 得到。样本表格为 <code>null</code>，公式的导出顺序为 4。</p>`;
      });
  }

  function caseSpread(root) {
    const regions = [
      {index: 3, label: '合并表头', explanation: '观察 generalized residual blocks 的范围。它管右边三列，结构化结果要把这个跨度留下。'},
      {index: 15, label: '公式下标', explanation: '看 x 右下角的 l+1。输入里的小笔画和相对位置会影响公式含义。'},
    ];
    const {origImg, width, height} = case08;
    root.innerHTML = `<figure class="case-spread">
      <div class="case-original">
        <button type="button" class="zoom-image" data-zoom="${origImg}" data-caption="样本 08 · 原始论文页" aria-label="放大样本 08 原页">
          <img src="${origImg}" alt="样本 08 论文原页，表格在页上方，目标公式在页下方" width="${width}" height="${height}" loading="lazy">
          <svg viewBox="0 0 ${width} ${height}" aria-hidden="true">
            ${regions.map(({index}) => {
              const [left, top, right, bottom] = block(index).bbox;
              return `<rect data-case-box="${index}" x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" vector-effect="non-scaling-stroke"/>`;
            }).join('')}
          </svg>
        </button>
      </div>
      <div class="case-reading">
        <div class="widget-controls" role="group" aria-label="选择观察区域">
          ${regions.map(({index,label}) => `<button type="button" data-case-region="${index}">${label}</button>`).join('')}
        </div>
        <div class="case-detail" aria-live="polite"></div>
      </div>
      <figcaption>样本 08 · 公开论文原页和实测区域裁片。高亮框依据最终结果坐标绘制。图可放大。</figcaption>
    </figure>`;
    function select(index) {
      const {label, explanation} = regions.find(region => region.index === index);
      root.querySelectorAll('[data-case-box]').forEach(rect => {
        rect.classList.toggle('active', Number(rect.dataset.caseBox) === index);
      });
      root.querySelectorAll('[data-case-region]').forEach(button => {
        button.setAttribute('aria-pressed', Number(button.dataset.caseRegion) === index);
      });
      const {crop} = block(index);
      root.querySelector('.case-detail').innerHTML = `
        <button type="button" class="zoom-image" data-zoom="${crop}" data-caption="样本 08 · ${label}" aria-label="放大${label}">
          <img src="${crop}" alt="原页中的${label}局部" loading="lazy">
        </button>
        <p>${explanation}</p>
        ${index === 3
          ? previewTable(block(index).content)
          : '<p class="case-equation" aria-label="x 的下标是 l 加 1">原图局部　<i>x<sub>l+1</sub></i></p>'}
        ${index === 3 ? '<p class="case-output-label">实际识别结果 · 高亮格保留了跨度</p>' : ''}
      `;
    }
    root.querySelectorAll('[data-case-region]').forEach(button => {
      button.addEventListener('click', () => select(Number(button.dataset.caseRegion)));
    });
    select(regions[0].index);
  }

  window.TEACHING_RENDERERS = {
    'case-spread': caseSpread,
    'patch-budget': patchBudget,
    'formula-prefix': formulaPrefix,
    'table-structure': tableStructure,
    'training-example': trainingExample,
    'output-fields': outputFields,
  };
  window.teachingTableExample = () => `<pre class="output-code">${escape(demoOtsl)}</pre>${previewTable(demoTable)}
    <p>第一行横跨两列。<a href="#table-encoding">跟着 OTSL 转成 HTML，再核对样本 08</a>。</p>`;
})();
