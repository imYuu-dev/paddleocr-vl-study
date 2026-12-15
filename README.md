# PaddleOCR-VL 论文精读 · V6.1

[在线学习](https://imyuu-dev.github.io/paddleocr-vl-study/) · [20 分钟汇报路线](https://imyuu-dev.github.io/paddleocr-vl-study/#report-plan) · [样本 08](https://imyuu-dev.github.io/paddleocr-vl-study/#m10)

14 个模块从 OCR 基础过渡到 CVPR 2026 论文方法、实验与答辩。用同一张真实混排页追踪表格和公式。M5 手算一次成对排序，M6 计算视觉位置预算并演示公式生成与合并格编码，M7 对照训练与推理，M8 分开读精度、布局对照和效率。PPT 对照栏提供 25 页与 14 页两套课件，重叠页可选择知识点。

论文的 92.62 是 OmniDocBench v1.5 的 Overall；本地 3090 记录为 8 页公开文档推理和输出核对，无人工标注精度。公开记录中的后处理块数与 Markdown 字符数用于提出耗时假设。M10 JSON 摘录由公开实验数据重建，检测分数来自按 IoU 匹配的检测记录。

2026-12-16 版本校对：PP-OCRv6 随 PaddleOCR 3.7.0 发布，3.8.0 默认解析产线为 PaddleOCR-VL-1.8。课程保留论文 v1 和 PP-OCRv5 的实测证据。

## 本地运行与维护

- 直接打开 `index.html`，或运行 `python -m http.server 8766 --bind 127.0.0.1`。
- 安装 `beautifulsoup4` 后运行 `python maintenance/build_content.py`。原模块保留在 `maintenance/build_v4_*.py` 和 `build_v5_prereq.py`，V6 的教学重构在 `maintenance/build_v6_lessons.py`，生成结果为 `assets/course/modules.js`。
- `assets/course/teaching-v6.js` 提供教学交互。原实测数据与图像来自 `assets/course/experiment-data.js` 和 `assets/experiment/`。图表对应论文位置见 `assets/paper/sources.json`。
- 存储键 `paddleocr-vl-study-progress-v2` 沿用，保留已完成模块、测验选项索引、笔记与自评。旧模块锚点和 `#challenge` 继续可用。学习工具支持 JSON 导出和合并导入。
- GitHub Pages 从 `main` 分支根目录发布（`.nojekyll`）。
