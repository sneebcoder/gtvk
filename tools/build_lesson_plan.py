# RETIRED (3 Dec 2026): do not run. It rebuilds the .xlsx from the older lesson_plan_data.py and would
# overwrite newer content. The Google Sheet is the master; keep curriculum/age5-lesson-plan.xlsx identical to it.
"""Build curriculum/age5-lesson-plan.xlsx from tools/lesson_plan_data.py.

Usage: .venv/bin/python tools/build_lesson_plan.py
"""
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

sys.path.insert(0, str(Path(__file__).parent))
from lesson_plan_data import ACTIVITIES, STRANDS, ZONES  # noqa: E402
from learns_data import LEARNS  # noqa: E402
import json  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "curriculum" / "age5-lesson-plan.xlsx"

HEAD_FILL = PatternFill("solid", fgColor="1F3A5F")
HEAD_FONT = Font(bold=True, color="FFFFFF")
UNIT_FILLS = [PatternFill("solid", fgColor="F3F6FB"), PatternFill("solid", fgColor="FFFFFF")]
MILESTONE_FONT = Font(bold=True)
THIN = Side(style="thin", color="D5DCE8")
BORDER = Border(bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def style_header(ws, widths):
    for i, w in enumerate(widths, start=1):
        c = ws.cell(row=1, column=i)
        c.fill, c.font = HEAD_FILL, HEAD_FONT
        c.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = ws.dimensions


def strand_sheet(wb, name, units):
    ws = wb.create_sheet(name)
    cols = ["Lesson ID", "Zone", "Theme", "Unit", "Unit title", "Lesson no.", "Lesson title",
            "Learning objective (the child can…)", "Activities", "Learning evidence (period 3, unaided)",
            "Ghar ka kaam (off-screen, with parent)", "Learning mechanisms", "Codes (NCF-FS / CS / Cl.1)"]
    ws.append(cols)
    n = 0
    for ui, u in enumerate(units):
        fill = UNIT_FILLS[ui % 2]
        total = len(u["lessons"])
        for li, (title, obj, acts, ev, ghar) in enumerate(u["lessons"], start=1):
            lid = f"{u['id']}.{li}"
            ws.append([lid, u["zone"], ZONES[u["zone"]], u["id"], u["title"], f"{li} of {total}", title,
                       obj[0].upper() + obj[1:], acts, ev, ghar, u["mech"], u["codes"]])
            r = ws.max_row
            for c in range(1, len(cols) + 1):
                cell = ws.cell(row=r, column=c)
                cell.fill, cell.alignment, cell.border = fill, WRAP, BORDER
            if "milestone" in title.lower():
                ws.cell(row=r, column=7).font = MILESTONE_FONT
            n += 1
    style_header(ws, [9, 6, 22, 6, 30, 9, 26, 42, 44, 34, 38, 30, 30])
    return n


def overview_sheet(wb, counts):
    ws = wb.active
    ws.title = "Overview"
    ws["A1"] = "GyanTV Kids: age-5 lesson plan (framework v0.5)"
    ws["A1"].font = Font(bold=True, size=14)
    lines = [
        "One row per lesson. Each strand has its own sheet. Source: curriculum/age5-framework.md (section 6).",
        "Zone → Unit (a series of lessons in one strand) → Lesson (one objective, 6–10 min) → Activities (3–4 game types).",
        "Every lesson runs: warm-up → Yeh hai (introduce) → Dikhao (do with help) → Yeh kya hai (do alone = evidence) → ghar ka kaam.",
        "No activity uses voice input; all answers are taps, drags and traces. Hindi narration, English content.",
        "The last lesson of each unit is the mix-and-milestone lesson (in bold).",
        "Edit the data in tools/lesson_plan_data.py and run tools/build_lesson_plan.py to rebuild this file.",
    ]
    for i, t in enumerate(lines, start=3):
        ws.cell(row=i, column=1, value=t)
    start = 3 + len(lines) + 1
    hdr = ["Zone", "Theme"] + [s[0] for s in STRANDS] + ["Lessons in zone"]
    for c, h in enumerate(hdr, start=1):
        cell = ws.cell(row=start, column=c, value=h)
        cell.fill, cell.font = HEAD_FILL, HEAD_FONT
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    totals = [0] * len(STRANDS)
    for z in range(1, 10):
        row = [z, ZONES[z]]
        zsum = 0
        for si, (_, _, units) in enumerate(STRANDS):
            us = [u for u in units if u["zone"] == z]
            k = sum(len(u["lessons"]) for u in us)
            row.append(f"{us[0]['id']}: {us[0]['title']} ({k})" if us else "")
            totals[si] += k
            zsum += k
        row.append(zsum)
        ws.append(row)
        for c in range(1, len(hdr) + 1):
            ws.cell(row=ws.max_row, column=c).alignment = WRAP
    ws.append(["", "Total"] + totals + [sum(totals)])
    for c in range(1, len(hdr) + 1):
        ws.cell(row=ws.max_row, column=c).font = Font(bold=True)
    for i, w in enumerate([7, 26, 34, 34, 34, 34, 10], start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.cell(row=start, column=1).row  # noqa
    return totals


LEARNS_HEAD = ["Subject", "When (zone)", "Topic", "Exactly what is taught", "By the end, your child can…", "Lessons"]
SUBJ_FILLS = {"Maths (Numeracy)": "E8F0FE", "English (Literacy)": "FDEDEF", "My World (Pehchaano)": "E7F6EC", "Feelings & values (Kahaniyan)": "FFF6DB"}


def learns_rows():
    """Rows for the 'What my child learns' sheet (also used to sync the Google Sheet)."""
    units = {u["id"]: u for _, _, us in STRANDS for u in us}
    rows = []
    for subject, _icon, summary, topics in LEARNS:
        total = sum(len(units[uid]["lessons"]) for uid, *_ in topics)
        rows.append(("summary", [subject, "Whole year", "In one line", summary, "", total]))
        for uid, topic, what, can in topics:
            u = units[uid]
            rows.append(("topic", [subject, f"Zone {u['zone']}: {ZONES[u['zone']]}", f"{uid} · {topic}", what, can, len(u["lessons"])]))
    return rows


def learns_sheet(wb):
    ws = wb.create_sheet("What my child learns", 1)
    ws.append(LEARNS_HEAD)
    for kind, r in learns_rows():
        ws.append(r)
        row = ws.max_row
        fill = PatternFill("solid", fgColor=SUBJ_FILLS[r[0]] if kind == "summary" else "FFFFFF")
        for c in range(1, 7):
            cell = ws.cell(row=row, column=c)
            cell.alignment, cell.border, cell.fill = WRAP, BORDER, fill
            if kind == "summary":
                cell.font = MILESTONE_FONT
        if kind == "summary":
            ws.merge_cells(start_row=row, start_column=4, end_row=row, end_column=5)
    style_header(ws, [22, 24, 30, 70, 40, 9])
    return ws


def activity_sheet(wb):
    ws = wb.create_sheet("Activity library")
    ws.append(["Activity", "How it works", "Good for", "Best period"])
    for a in ACTIVITIES:
        ws.append(list(a))
        for c in range(1, 5):
            ws.cell(row=ws.max_row, column=c).alignment = WRAP
    style_header(ws, [24, 60, 30, 24])


def main():
    wb = Workbook()
    counts = {}
    totals = overview_sheet(wb, counts)
    for name, _, units in STRANDS:
        counts[name] = strand_sheet(wb, name, units)
    activity_sheet(wb)
    learns_sheet(wb)
    (OUT.parent / "age5-what-my-child-learns.json").write_text(json.dumps([[k] + r for k, r in learns_rows()], ensure_ascii=False, indent=1))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(OUT)
    for k, v in counts.items():
        print(f"{k}: {v} lessons")
    print("total:", sum(counts.values()))


if __name__ == "__main__":
    main()
