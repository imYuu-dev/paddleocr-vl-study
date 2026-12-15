# PaddleOCR-VL 论文与实验学习课程 V4

在线入口：[PaddleOCR-VL 论文与实验学习课程 V4](https://imyuu-dev.github.io/paddleocr-vl-study/)。本地入口为 `index.html`。全部正文、论文原图、双课程 PPT 预览及脱敏后的 RTX 3090 实测素材均内置于仓库，支持离线学习。

本地预览：在仓库目录运行 `python -m http.server 8766 --bind 127.0.0.1`，打开 `http://127.0.0.1:8766/`。

## V4 核心升级（论文精读 + 真机复现 + 课堂演练）

- **双篇 12 模块连续结构**：
  - **第一篇 · 理解论文（M1–M8）**：保留 V3.1 成熟教学主线，补齐工业喷码到整页文档/RAG 导入、9 类有效面积与视觉 Token / 耗时概念辨析、P07 阅读顺序编号统一、OTSL→HTML→Markdown 合并单元格保真机制、S/M/L 同权重三档、Table 6 图表、Table S3 多语言与 Table S4 消费级显卡原表。
  - **第二篇 · 亲手验证论文（M9–M12）**：基于 2026-12-14 实验室 RTX 3090 真实运行产物（全部已脱敏，不含内网 IP、用户名或内部业务数据）构建实操课程：
    - **M9**：零基础环境栈拆解、锁定原版 v1（`PP-DocLayoutV2` + `PaddleOCR-VL-0.9B`）权重 SHA256 核验、真实踩坑三连（Paddle 3.0 算子错 / BOS 源切换 / NumPy 2.4 降级）与 10 行核心代码；
    - **M10**：真实可点击区域框 Pipeline 追踪器（样本 08 / 05 / 01）、按真实 `block_bbox` 确定性裁出的局部图、JSON 置信度字段拆解（仅 `layout_det_res` 有检测 `score`，`parsing_res_list` 无 VLM 识别置信度）与跨栏合并真假辨析；
    - **M11**：补齐全部 8 页公开文档实测交互浏览、8 点耗时多因素散点图（修正“输出字符量强正相关”的简化表述）、以及 `PP-OCRv5`（1.27 s / 298 行纯文本）vs `PaddleOCR-VL`（26.50 s / 25×10 合并单元格 HTML 表）同页对照；
    - **M12**：5 组真实错误与边界溯源（观察与待验证假设严格分离）、CVPR 原版 / 本地实测 / v1.5 三方条件对照、工业喷码与法律档案系统迁移边界、8 题实验高频答辩训练器，以及升级版 8 题最终挑战。
- **双课程 PPT 无缝切换与汇报前速通路线**：
  - 顶栏、右侧参考栏与脱稿演练面板均支持一键切换 **《智能信息系统》16 页新版**（默认，含每页讲解任务、口播参考与高频追问）与 **《机器学习方法》14 页旧版**（原有素材完整保留）。
  - 顶部增加 4 步「周四汇报前快速学习路线」（共 3 小时 20 分钟），自动同步学习进度。

## 学习记录兼容性

继续沿用 `paddleocr-vl-study-progress-v2` 存储键与 `#m1`–`#m9`、`#challenge` 历史链接，原有 V3.1 的完成记录、练习笔记和 M1–M9 测验原始选项索引全部兼容保留，新增 `m10`–`m12`、答辩笔记与 `deckVersion` 偏好自动平滑扩展。

## 源码维护与重建流程

- `maintenance/prepare_v4_assets.py`：从原始实验目录抽取并脱敏全部 8 页实验数据与裁片，生成 `assets/course/experiment-data.js`、`assets/experiment/`、`assets/slides-is/` 及补充论文原表。
- `maintenance/build_content.py`（依赖 `build_v4_helpers.py`、`build_v4_m1_m4.py`、`build_v4_m5_m8.py`、`build_v4_m9_m10.py`、`build_v4_m11_m12.py` 与 `base-modules.json`）：运行 `python maintenance/build_content.py` 一键重建 `assets/course/modules.js` 及 `maintenance/review/m1.md–m12.md`。
- `assets/course/widgets-v4.js`、`assets/course/widgets-v4-part2.js`、`assets/course/course.js`、`assets/course/course.css`：前端交互与响应式样式。

## 发布

GitHub Pages 直接从 `main` 分支根目录发布（`.nojekyll`）。仓库仅含公开论文页面与脱敏实测产物，不提交大型模型权重、实验环境、内网地址或内部业务数据。
