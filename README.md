# PaddleOCR-VL 论文与实验学习课程 V5

在线入口：[PaddleOCR-VL 论文与实验学习课程 V5](https://imyuu-dev.github.io/paddleocr-vl-study/)。本地入口为 `index.html`。全部正文、论文原图、25 页新版与 14 页旧版 PPT 预览及脱敏后的 RTX 3090 实测素材均内置于仓库，支持离线学习。

本地预览：在仓库目录运行 `python -m http.server 8766 --bind 127.0.0.1`，打开 `http://127.0.0.1:8766/`。

## V5 核心升级（零基础前导 + 论文精读 + 真机复现 + 25 页课堂演练）

- **三篇 14 模块连续结构（33 道理解检查 + 8 题最终挑战）**：
  - **零基础前导篇 · OCR 与体系（`m0a`、`m0b`，对应新版 P01–P03、P05–P07）**：用实验室 PP-OCRv5 真实检测框和单行裁图拆解“文本检测 vs 文本识别”分工、OCR 四阶段演进动因、PaddleOCR 官方并行能力体系（区分 `PP-OCRv5` / `PP-StructureV3` / `PaddleOCR-VL` / `PaddleOCR-VL-0.9B`）及 CVPR 2026 论文正式立题。
  - **第一篇 · 论文核心精读（M1–M8，对应新版 P04、P08–P21）**：保留 V3.1/V4 成熟主线，补齐 P15 单页真机串联跳转与 P17 实验设计三问总览，保留按类别检测阈值（部分 0.4、部分 0.5）等全部技术勘误。
  - **第二篇 · 真机复现与工程（M9–M12，对应新版 P22–P25）**：基于 2026-12-14 实验室 RTX 3090 真实脱敏产物，覆盖独立环境排障、可点击真实区域框 Pipeline 追踪器、全部 8 页双因素耗时散点图与 PP-OCRv5 同页对照、5 组真实误差溯源（明确默认 JSON 无 VLM 识别置信度且本次未实现 Token Logprobs）及 8 题答辩实战训练。
- **双课程 PPT 无缝切换与按页速跳知识点**：
  - 顶栏、右侧参考栏与脱稿演练面板支持一键切换 **《智能信息系统》25 页完整版**（默认，含全部 25 页讲解任务、口播参考与高频追问）与 **《机器学习方法》14 页旧版**（原素材完整保留）。
  - 右侧参考栏新增 **「按 PPT 页码速跳知识点（P01–P25）」**，点任意页码即可直达对应模块。

## 学习记录兼容性

继续沿用 `paddleocr-vl-study-progress-v2` 存储键与 `#m1`–`#m12`、`#challenge` 历史链接，原有完成记录、练习笔记和 M1–M12 测验原始选项索引全部保留，新增 `m0a`、`m0b` 平滑扩展。

## 源码维护与重建流程

- `maintenance/prepare_v4_assets.py`：从原始实验目录抽取并脱敏全部 8 页实验数据与裁片，生成 `assets/course/experiment-data.js`、`assets/experiment/`、`assets/slides-is/` 及补充论文原表。
- `maintenance/build_content.py`（依赖 `build_v4_helpers.py`、`build_v4_m1_m4.py`、`build_v4_m5_m8.py`、`build_v4_m9_m10.py`、`build_v4_m11_m12.py` 与 `base-modules.json`）：运行 `python maintenance/build_content.py` 一键重建 `assets/course/modules.js` 及 `maintenance/review/m1.md–m12.md`。
- `assets/course/widgets-v4.js`、`assets/course/widgets-v4-part2.js`、`assets/course/course.js`、`assets/course/course.css`：前端交互与响应式样式。

## 发布

GitHub Pages 直接从 `main` 分支根目录发布（`.nojekyll`）。仓库仅含公开论文页面与脱敏实测产物，不提交大型模型权重、实验环境、内网地址或内部业务数据。
