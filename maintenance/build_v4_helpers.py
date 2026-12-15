# -*- coding: utf-8 -*-
"""Shared HTML helpers for PaddleOCR-VL V4 content builder."""


def p(text):
    return f"<p>{text}</p>"


def note(text, kind="教学简化"):
    return f'<div class="evidence-note"><span>{kind}</span>{text}</div>'


def fig(name, label, guide, source="正文"):
    return (
        f'<figure class="paper-figure"><button class="zoom-image" '
        f'data-zoom="assets/paper/{name}.png" '
        f'data-caption="{source} {label} · 论文原图裁剪，未修改图内内容" '
        f'aria-label="放大 {label}"><img src="assets/paper/{name}.png" '
        f'alt="{source} {label}" loading="lazy"><span>点击查看高清原图 ↗</span></button>'
        f"<figcaption><b>论文原图 · {label}</b>　{guide}</figcaption></figure>"
    )


def exp_fig(rel_path, label, guide, kind="真实实测图"):
    return (
        f'<figure class="paper-figure exp-figure"><button class="zoom-image" '
        f'data-zoom="{rel_path}" data-caption="{kind} · {label}" '
        f'aria-label="放大 {label}"><img src="{rel_path}" '
        f'alt="{label}" loading="lazy"><span>点击查看高清实测图 ↗</span></button>'
        f"<figcaption><b>{kind} · {label}</b>　{guide}</figcaption></figure>"
    )


def detail(title, text):
    return f'<details class="optional-detail"><summary>{title}</summary>{text}</details>'


def codeblock(code, title="参考命令 / 代码", lang=""):
    esc = code.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return (
        f'<div class="code-card"><div class="code-head"><span>{title}</span>'
        f'<button type="button" class="copy-code-btn" data-copy-code>复制</button></div>'
        f'<pre class="code-body"><code class="{lang}">{esc}</code></pre></div>'
    )


def table(headers, rows):
    return (
        '<p class="table-hint">左右滑动，查看表格的全部列。</p>'
        '<div class="table-scroll" tabindex="0" role="region" aria-label="可横向滚动的课程表格">'
        "<table><thead><tr>"
        + "".join(f"<th>{s}</th>" for s in headers)
        + "</tr></thead><tbody>"
        + "".join("<tr>" + "".join(f"<td>{s}</td>" for s in row) + "</tr>" for row in rows)
        + "</tbody></table></div>"
    )


def sec(title, *body):
    return {"title": title, "body": "".join(body)}


def jump_box(target_hash, label, desc):
    return (
        f'<div class="exp-jump"><b>实证联动：</b>{desc} '
        f'<a href="{target_hash}">{label} →</a></div>'
    )


def slides_meta(deck, nums):
    folder = "assets/slides-is" if deck == "is" else "assets/slides"
    return [{"n": n, "img": f"{folder}/p{n:02d}.jpg"} for n in nums]
