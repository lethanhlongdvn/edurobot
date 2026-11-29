# scripts/audit_math_vn.py
"""
Công cụ kiểm duyệt tự động cho Môn Toán & Tiếng Việt (EduRobot 5)
Kiểm tra:
1. Số câu hỏi quizPool (< 15 câu) trong các tiết nằm trong manifest.
2. Rò rỉ đáp án trong trường `guidance` của `bai_tap` / `exercises`.
3. Đường dẫn ảnh bị vỡ trong các tiết Toán & Tiếng Việt thuộc manifest.
"""

import os
import re
import sys

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass


def get_manifest_modules(subject: str):
    man_path = os.path.join("js", "data", subject, "manifest.js")
    if not os.path.exists(man_path):
        return []
    txt = open(man_path, encoding="utf-8", errors="ignore").read()
    # Extract modulePath entries like "./1/index.js" or "./001/index.js" (skip template placeholders)
    paths = re.findall(r'(?:"modulePath"|modulePath)\s*:\s*["\'](\./[^"\'$]+)["\']', txt)
    periods = re.findall(r'"period"\s*:\s*"([^"]+)"', txt)
    seen = set()
    result = []
    for mp in paths:
        clean = mp.lstrip("./")
        full = os.path.join("js", "data", subject, clean)
        if full not in seen:
            seen.add(full)
            result.append(full)
    return result


def audit_subject(subject: str):
    files = get_manifest_modules(subject)
    low_quiz = []
    leaks = []
    broken_imgs = []
    stubs = []

    for fp in files:
        if not os.path.exists(fp):
            stubs.append((fp, "missing file"))
            continue
        folder = os.path.dirname(fp)
        txt = open(fp, encoding="utf-8", errors="ignore").read()
        for extra in ("data.js", "logic.js", "practice.js", "quiz.js"):
            ef = os.path.join(folder, extra)
            if os.path.exists(ef) and os.path.getsize(ef) < 500_000:
                txt += "\n" + open(ef, encoding="utf-8", errors="ignore").read()

        low = txt.lower()
        if len(txt) < 1500 or "đang được cập nhật" in low or "đang được biên soạn" in low:
            stubs.append((fp, f"len={len(txt)}"))

        q_cnt = len(re.findall(r'(?:"question"|question)\s*:', txt)) + len(re.findall(r'(?:"q"|\bq)\s*:\s*["\']', txt))
        if q_cnt < 15:
            low_quiz.append((fp, q_cnt))

        for m in re.finditer(r'"answer"\s*:\s*"([^"]{2,40})"\s*,\s*"guidance"\s*:\s*"([^"]+)"', txt):
            ans, guid = m.group(1).strip(), m.group(2)
            ans_norm = re.sub(r"\s+", "", ans)
            guid_norm = re.sub(r"\s+", "", guid)
            if len(ans_norm) >= 2 and (ans in guid or ans_norm in guid_norm):
                leaks.append((fp, ans, guid[:80]))

        for im in re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', txt):
            if im.startswith(("http", "data:", "${", "[")):
                continue
            clean = im.lstrip("./").lstrip("/").split("?")[0]
            if not os.path.exists(clean):
                broken_imgs.append((fp, im))

    return {
        "total_in_manifest": len(files),
        "stubs": stubs,
        "low_quiz": low_quiz,
        "leaks": leaks,
        "broken_imgs": broken_imgs,
    }


if __name__ == "__main__":
    for subj in ("math", "vietnamese"):
        res = audit_subject(subj)
        print(f"=== AUDIT {subj.upper()} (manifest modules: {res['total_in_manifest']}) ===")
        print(f"  Stubs ({len(res['stubs'])}): {res['stubs']}")
        print(f"  Quiz < 15 ({len(res['low_quiz'])}): {res['low_quiz']}")
        print(f"  Guidance leaks ({len(res['leaks'])}): {res['leaks'][:10]}")
        print(f"  Broken imgs ({len(res['broken_imgs'])}): {res['broken_imgs'][:15]}")
