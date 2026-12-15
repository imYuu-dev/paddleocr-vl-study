# -*- coding: utf-8 -*-
"""Prepare sanitized V4 web assets directly from raw RTX 3090 outputs, paper PDFs, and 16-slide PPT PNGs."""
import json, os, re
from pathlib import Path
from PIL import Image
import pymupdf

REPO = Path(__file__).resolve().parent.parent
PPT_BASE = Path(os.environ.get("PADDLEOCR_PPT_BASE", str(REPO / "local_sources")))
IS_BASE = PPT_BASE / "智能信息系统_课程汇报"
EXP_RAW = IS_BASE / "03_实验材料"
OUT_RAW = EXP_RAW / "outputs"

SLIDES_IS_DIR = REPO / "assets/slides-is"
EXP_WEB = REPO / "assets/experiment"
for d in [SLIDES_IS_DIR, EXP_WEB / "samples", EXP_WEB / "layout", EXP_WEB / "baseline", EXP_WEB / "crops"]:
    d.mkdir(parents=True, exist_ok=True)

# 1. Convert 16 new 《智能信息系统》 slides to web-friendly JPEGs (preserve old assets/slides/ untouched)
preview_dir = IS_BASE / "01_PPT与PDF/preview"
for i in range(1, 17):
    src = preview_dir / f"{i:02d}.png"
    dst = SLIDES_IS_DIR / f"p{i:02d}.jpg"
    im = Image.open(src).convert("RGB")
    im.thumbnail((1440, 810), Image.LANCZOS)
    im.save(dst, "JPEG", quality=88, optimize=True)
print("Converted 16 《智能信息系统》 slides -> assets/slides-is/")

# 2. Crop missing original paper tables (Table 6, Table S3, Table S4) into assets/paper/
paper_doc = pymupdf.open(PPT_BASE / "work/source/paper.pdf")
supp_doc = pymupdf.open(PPT_BASE / "work/source/supp.pdf")

def save_pdf_crop(doc, page_idx, rel_rect, out_path, dpi=220):
    pg = doc[page_idx]
    r = pg.rect
    clip = pymupdf.Rect(r.width * rel_rect[0], r.height * rel_rect[1], r.width * rel_rect[2], r.height * rel_rect[3])
    pix = pg.get_pixmap(dpi=dpi, clip=clip)
    pix.save(str(out_path))

save_pdf_crop(paper_doc, 7, (0.04, 0.76, 0.50, 0.94), REPO / "assets/paper/table-6.png")
save_pdf_crop(supp_doc, 4, (0.05, 0.05, 0.95, 0.28), REPO / "assets/paper/table-s3.png")
save_pdf_crop(supp_doc, 4, (0.05, 0.30, 0.95, 0.56), REPO / "assets/paper/table-s4.png")
print("Exported paper tables: table-6.png, table-s3.png, table-s4.png")

# 3. Helper: IoU matching between parsing_res_list block_bbox and layout_det_res boxes to attach real det score
def iou(a, b):
    ix1, iy1 = max(a[0], b[0]), max(a[1], b[1])
    ix2, iy2 = min(a[2], b[2]), min(a[3], b[3])
    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)
    if inter <= 0:
        return 0.0
    area_a = max(1, (a[2] - a[0]) * (a[3] - a[1]))
    area_b = max(1, (b[2] - b[0]) * (b[3] - b[1]))
    return inter / (area_a + area_b - inter)

def save_web_jpg(src_path, dst_path, max_w=1200, quality=84):
    im = Image.open(src_path).convert("RGB")
    if im.width > max_w:
        im.thumbnail((max_w, int(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(dst_path, "JPEG", quality=quality, optimize=True)

SAMPLE_META = {
    "01_dual_column_intro": ("样本 01 · 双栏学术首页", "双栏正文", "标题、作者、摘要、双栏正文与脚注；跨栏续段自动合并"),
    "02_mixed_fig_chart": ("样本 02 · 图文与统计图混排", "图文混排", "双栏正文 + Figure 2 多子图柱状图（默认关闭图表识别）"),
    "03_arch_diagram_text": ("样本 03 · 架构图与双栏正文", "架构图混排", "Figure 4 结构图 + 20 个细分文本与小标题块"),
    "04_math_and_table1": ("样本 04 · 公式与训练参数表", "公式与表格", "Table 1 + 行内数学符号；含真实花体 LaTeX 识别缺陷"),
    "05_complex_table_main": ("样本 05 · 复杂跨栏大表（Table 2）", "复杂跨栏大表", "25×10 合并单元格大表；含 PP-OCRv5 同页对照"),
    "06_multi_tables_dense": ("样本 06 · 密集多表格混排", "密集多表格", "同页 4 张多级合并表格（Tables 4–7）；表题归为 figure_title"),
    "07_plain_text_refs": ("样本 07 · 纯文本双栏参考文献", "密集纯文本", "25 条参考文献拆成 27 块，凸显多块串行解码耗时"),
    "08_real_mixed_page": ("样本 08 · 真实图文表公式混排页", "综合混排主线", "同页含 3 张表、2 张曲线图、正文与独立公式；含 x_{l+1} 下标错例"),
}

summary = json.loads((OUT_RAW / "eval_summary.json").read_text(encoding="utf-8"))
samples_out = []

for idx, r in enumerate(summary["samples"], 1):
    stem = r["sample"]
    title, cat, note_txt = SAMPLE_META[stem]
    orig_src = EXP_RAW / "samples" / f"{stem}.png"
    det_src = OUT_RAW / stem / f"{stem}_layout_det_res.png"
    ord_src = OUT_RAW / stem / f"{stem}_layout_order_res.png"
    jdata = json.loads((OUT_RAW / stem / f"{stem}_res.json").read_text(encoding="utf-8"))
    md_text = (OUT_RAW / stem / f"{stem}.md").read_text(encoding="utf-8")

    save_web_jpg(orig_src, EXP_WEB / "samples" / f"{stem}.jpg", max_w=1150, quality=84)
    save_web_jpg(det_src, EXP_WEB / "layout" / f"{stem}_det.jpg", max_w=1150, quality=84)
    save_web_jpg(ord_src, EXP_WEB / "layout" / f"{stem}_order.jpg", max_w=1150, quality=84)

    det_boxes = jdata.get("layout_det_res", {}).get("boxes", [])
    scores = [b["score"] for b in det_boxes if "score" in b]
    blocks = jdata.get("parsing_res_list", [])
    nonempty = sum(1 for b in blocks if (b.get("block_content") or "").strip())

    # Deterministic crops & full interactive block list for hero pages (08, 05, 01)
    interactive_blocks = []
    if stem in ("08_real_mixed_page", "05_complex_table_main", "01_dual_column_intro"):
        orig_im = Image.open(orig_src).convert("RGB")
        for bi, b in enumerate(blocks, 1):
            bbox = [round(float(v), 1) for v in b["block_bbox"]]
            best_sc = None
            best_iou = 0.0
            for db in det_boxes:
                ov = iou(bbox, db["coordinate"])
                if ov > best_iou:
                    best_iou = ov
                    best_sc = round(float(db["score"]), 4)
            crop_rel = None
            if stem == "08_real_mixed_page" or (stem == "05_complex_table_main" and b["block_label"] == "table") or (stem == "01_dual_column_intro" and bi in (3, 7, 9, 10)):
                x1, y1, x2, y2 = [int(v) for v in bbox]
                pad = 8
                c = orig_im.crop((max(0, x1 - pad), max(0, y1 - pad), min(orig_im.width, x2 + pad), min(orig_im.height, y2 + pad)))
                c.thumbnail((960, 720), Image.LANCZOS)
                cname = f"{stem}_b{bi:02d}.jpg"
                c.save(EXP_WEB / "crops" / cname, "JPEG", quality=88, optimize=True)
                crop_rel = f"assets/experiment/crops/{cname}"
            content = b.get("block_content", "")
            interactive_blocks.append({
                "idx": bi,
                "label": b.get("block_label", ""),
                "order": b.get("block_order"),
                "bbox": bbox,
                "detScore": best_sc,
                "content": content if len(content) <= 1800 else content[:1800] + "\n...（长表完整片段请查看下方对照）",
                "contentLen": len(content),
                "crop": crop_rel,
            })

    tables_html = re.findall(r"<table.*?</table>", md_text, flags=re.S)
    samples_out.append({
        "id": stem,
        "num": f"{idx:02d}",
        "title": title,
        "category": cat,
        "note": note_txt,
        "width": r["image_size"][0],
        "height": r["image_size"][1],
        "elapsedSec": r["elapsed_sec"],
        "peakVramMiB": r["peak_vram_smi_mb"],
        "peakPaddleMiB": r["peak_vram_paddle_mb"],
        "numBlocks": len(blocks),
        "nonemptyBlocks": nonempty,
        "detBoxes": len(det_boxes),
        "mdChars": len(md_text),
        "labelCounts": r["label_counts"],
        "minDetScore": round(min(scores), 4) if scores else None,
        "maxDetScore": round(max(scores), 4) if scores else None,
        "origImg": f"assets/experiment/samples/{stem}.jpg",
        "detImg": f"assets/experiment/layout/{stem}_det.jpg",
        "orderImg": f"assets/experiment/layout/{stem}_order.jpg",
        "mdPreview": md_text[:2200],
        "firstTableHtml": tables_html[0] if tables_html else "",
        "blocks": interactive_blocks,
    })

# 4. Copy high-contrast error crops (sanitized public paper regions)
for fn in ["fail_08_formula_crop.png", "fail_04_latex_crop.png"]:
    src = EXP_RAW / "ppt_crops" / fn
    if src.exists():
        Image.open(src).convert("RGB").save(EXP_WEB / "crops" / fn.replace(".png", ".jpg"), "JPEG", quality=92, optimize=True)

# 5. Baseline PP-OCRv5 sanitized data
baseline_out = {}
for stem in ("01_dual_column_intro", "05_complex_table_main"):
    b_img_src = OUT_RAW / "baseline_ppocrv5" / f"{stem}_ocr_res_img.png"
    save_web_jpg(b_img_src, EXP_WEB / "baseline" / f"{stem}_ppocrv5.jpg", max_w=1200, quality=84)
    bj = json.loads((OUT_RAW / "baseline_ppocrv5" / f"{stem}_res.json").read_text(encoding="utf-8"))
    texts = bj.get("rec_texts", [])
    scores = bj.get("rec_scores", [])
    meta = next(x for x in summary["baseline_ppocrv5"] if x["sample"] == stem)
    baseline_out[stem] = {
        "elapsedSec": meta["elapsed_sec"],
        "numLines": len(texts),
        "meanRecScore": round(sum(scores) / len(scores), 4) if scores else None,
        "minRecScore": round(min(scores), 4) if scores else None,
        "img": f"assets/experiment/baseline/{stem}_ppocrv5.jpg",
        "sampleLines": texts[:40],
    }

# 6. Sanitized environment & model weight fingerprint (zero internal IP / hostname / username)
exp_bundle = {
    "env": {
        "gpu": "NVIDIA GeForce RTX 3090 (24,576 MiB)",
        "driver": "550.163.01 (CUDA 12.4 驱动)",
        "os": "Linux x86_64（隔离 Conda 环境，未改动已有训练环境）",
        "python": summary["env"]["python"],
        "paddle": f"{summary['env']['paddle']} (CUDA {summary['env']['paddle_cuda']})",
        "paddleocr": summary["env"]["paddleocr"],
        "paddlex": summary["env"]["paddlex"],
        "numpy": "1.26.4",
        "backend": "Paddle 原生本地后端（batch_size=1，未启用 vLLM）",
        "flags": {
            "use_layout_detection": True,
            "use_doc_orientation_classify": False,
            "use_doc_unwarping": False,
            "use_chart_recognition": False,
            "merge_layout_blocks": True,
        },
        "initSec": summary["env"]["init_seconds"],
        "warmupSec": summary["env"]["warmup_seconds"],
        "avgSec": summary["avg_elapsed_sec"],
        "totalSec": summary["total_elapsed_sec"],
        "globalPeakVramMiB": summary["global_peak_vram_smi_mb"],
        "date": "2026-12-14",
        "models": [
            {"name": "PP-DocLayoutV2", "role": "粗阶段布局检测与阅读顺序（对应论文 VRFM）", "file": "inference.pdiparams", "sizeMB": 202.34, "sha256": "45404a84c9fdf91d", "source": "百度官方 BOS"},
            {"name": "PaddleOCR-VL-0.9B", "role": "细阶段多模态元素识别（NaViT + MLP + ERNIE-4.5-0.3B）", "file": "model.safetensors", "sizeMB": 1828.44, "sha256": "3085f1042e184f68", "source": "百度官方 BOS", "minPixels": 147384, "maxPixels": 2822400},
            {"name": "PP-OCRv5_server_det/rec", "role": "普通文字行检测+识别基线对照（无版面/表格/顺序模块）", "file": "官方缓存", "sizeMB": None, "sha256": "官方默认", "source": "本地已有缓存"},
        ],
    },
    "samples": samples_out,
    "baseline": baseline_out,
}

out_js = REPO / "assets/course/experiment-data.js"
out_js.write_text("const EXPERIMENT_DATA = " + json.dumps(exp_bundle, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"Wrote {out_js} ({out_js.stat().st_size:,} bytes) with {len(samples_out)} verified samples!")
