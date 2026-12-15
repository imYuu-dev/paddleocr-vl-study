# PaddleOCR-VL 论文精读 · V8

[在线学习](https://imyuu-dev.github.io/paddleocr-vl-study/#m0a) · [20 分钟汇报路线](https://imyuu-dev.github.io/paddleocr-vl-study/#report-plan) · [样本 08](https://imyuu-dev.github.io/paddleocr-vl-study/#m1)

课程从一行文字识别进入样本 08。用论文 Figure 3 追踪表格裁图和指令，再用错裁、双栏排序、下标误读和八页实测解释各阶段的作用。排序算例可以切换 0/1 计数与连续概率，逐列验算。正文独立于演讲稿，P01–P20 和四个备用入口用于查找相关知识点。保留 14 页机器学习课件切换。

92.62 是论文 OmniDocBench v1.5 的综合分。RTX 3090 记录来自八页公开文档推理，用于核对输出和部署开销。课程用 PP-OCRv5 展示已采集的文字行对照，用 PP-OCRv6 和 PaddleOCR-VL-1.8 介绍 2026-12-16 校对过的官方版本。论文方法和实测解析均以 VL v1 为范围。

## 本地运行与维护

- 直接打开 `index.html`，或运行 `python -m http.server 8766 --bind 127.0.0.1`。
- 安装 `beautifulsoup4` 后运行 `python maintenance/build_content.py`。最终课件页码、正文与进阶内容入口由 `maintenance/build_v7_course.py` 组织，生成文件为 `assets/course/modules.js`。
- 交互在 `assets/course/course.js`、`teaching-v6.js` 和 `widgets-v4*.js`。实测数据来自 `assets/course/experiment-data.js` 和 `assets/experiment/`，论文图表来源见 `assets/paper/sources.json`。
- 存储键 `paddleocr-vl-study-progress-v2` 保留。已完成模块、测验选项索引、笔记、自评和常用旧链接均兼容。学习工具支持 JSON 导出和合并导入。
- GitHub Pages 从 `main` 分支根目录发布。
