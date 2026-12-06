"""Add the ages 4–8 tabs to curriculum/age5-lesson-plan.xlsx and write the same tabs as JSON for the Google Sheet.

Run: .venv/bin/python tools/build_ages.py [path/to/specs.json]
- Renames 'What my child learns' to 'What my child learns – Age 5' and puts its start/end profile on top.
- Adds 'What my child learns – Age 4 / 6 / 7 / 8' and 'Age 4–8 journey'.
Content lives in ages_data.py. Safe to re-run: the tabs are rebuilt each time.
"""
import json
import sys
from copy import copy
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

sys.path.insert(0, str(Path(__file__).parent))
from ages_data import AREAS, JOINING, JOURNEY, JOURNEY_TOP, PLAN, PROFILE, SUBJECTS, YEARS, ZONES9  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
XLSX = ROOT / "curriculum" / "age5-lesson-plan.xlsx"
OLD5, NEW = "What my child learns", "What my child learns – Age {}"
JOURNEY_TAB = "Age 4–8 journey"

HEAD_FILL, HEAD_FONT = "1F3A5F", "FFFFFF"
SUBJ_FILLS = {"Maths (Numeracy)": "E8F0FE", "English (Literacy)": "FDEDEF", "My World (Pehchaano)": "E7F6EC", "Feelings & values (Kahaniyan)": "FFF6DB"}
STRAND_FILLS = {"Maths": "E8F0FE", "English": "FDEDEF", "My World": "E7F6EC", "Feelings & values": "FFF6DB"}
LEARNS_HEAD = ["Subject", "When", "Topic", "Exactly what is taught", "By the end, your child can…", "Lessons"]
LETTER = {"Maths (Numeracy)": "N", "English (Literacy)": "L", "My World (Pehchaano)": "P", "Feelings & values (Kahaniyan)": "S"}
PROFICIENT = {
    4: "Listening and rhymes, sorting and patterns, seeing 1–3 at a glance, counting to 5, the lines and curves letters are made of",
    5: "Letter sounds, numbers to 20, about 150 English words, naming 7 feelings",
    6: "Reading 3-letter words and short phrases, copying a sentence, numbers to 99, adding and taking away within 20",
    7: "Reading short sentences and little books, writing a sentence, numbers to 999, tables of 2, 5 and 10, money",
    8: "Reading short stories on their own, writing 2–3 sentences, numbers to 9,999, tables to 10, simple fractions (the NIPUN Bharat Class 3 maths goals)",
}


def profile_block(age):
    """Rows 1–15 of an age tab: title, summary, the start/end table. Each row has a 'kind' for styling; merges are (r, c1, c2)."""
    year, focus, summary = YEARS[age]
    nxt = f"ready for Age {age + 1}" if age < 8 else "end of the foundational stage"
    rows = [
        ("title", [f"What my child learns · Age {age} · {year}"]),
        ("note", [summary]),
        ("note", ["Draft plan, December 2026. Lessons are not built yet." if age != 5 else "This is the year the app teaches now."]),
        ("blank", []),
        ("section", ["Where the year starts and ends"]),
        ("head", ["Area", f"Already does when they start (signs they're ready for Age {age})", "", "", f"Can do by the end of the year ({nxt})", ""]),
    ]
    for i, area in enumerate(AREAS):
        rows.append(("area", [area, PROFILE[age][i], "", "", PROFILE[age + 1][i], ""]))
    rows.append(("area", ["In short: proficient in", "", "", "", PROFICIENT[age], ""]))
    rows += [("blank", []), ("section", ["What is taught, subject by subject"])]
    return rows


def plan_rows(age):
    rows = [("thead", LEARNS_HEAD)]
    for subj in SUBJECTS:
        summary, units = PLAN[age][subj]
        rows.append(("summary", [subj, "Whole year", "In one line", summary, "", sum(u[3] for u in units)]))
        for i, (topic, what, can, n) in enumerate(units):
            rows.append(("topic", [subj, f"Unit {i + 1} of {len(units)}", f"{age}-{LETTER[subj]}{i + 1} · {topic}", what, can, n]))
    return rows


def journey_rows():
    rows = [
        ("title", ["Age 4–8 journey: what a child can do at the end of each year"]),
        ("note", ["Each column is the end of that year, which is where the next year starts. Read across a row to see one skill grow."]),
        ("blank", []),
        ("head", ["", "", "Age 4", "Age 5", "Age 6", "Age 7", "Age 8"]),
    ]
    for label, vals in JOURNEY_TOP:
        rows.append(("label", [label, ""] + vals))
    rows.append(("label", ["Proficient in by the end", ""] + [PROFICIENT[a] for a in (4, 5, 6, 7, 8)]))
    rows += [("blank", []), ("head", ["Subject", "Skill", "End of Age 4", "End of Age 5", "End of Age 6", "End of Age 7", "End of Age 8"])]
    for strand, skill, vals in JOURNEY:
        rows.append(("thread:" + strand, [strand, skill] + vals))
    rows += [("blank", []), ("label", [JOINING[0], JOINING[1]])]
    return rows


def merges_for(rows, kind_cols):
    out = []
    for r, (kind, vals) in enumerate(rows, start=1):
        for k, spans in kind_cols.items():
            if kind == k:
                out += [(r, a, b) for a, b in spans]
    return out


AGE_MERGES = {"title": [(1, 6)], "note": [(1, 6)], "section": [(1, 6)], "head": [(2, 4), (5, 6)], "area": [(2, 4), (5, 6)]}
JOURNEY_MERGES = {"title": [(1, 7)], "note": [(1, 7)], "label": [(1, 2)]}


def style_rows(ws, rows, ncol, start=1):
    thin = Side(style="thin", color="D9DDE3")
    for i, (kind, vals) in enumerate(rows):
        r = start + i
        for c in range(1, ncol + 1):
            cell = ws.cell(row=r, column=c)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            if kind == "title":
                cell.font = Font(bold=True, size=14)
            elif kind == "section":
                cell.font = Font(bold=True, size=12, color="1F3A5F")
            elif kind in ("head", "thead"):
                cell.fill, cell.font = PatternFill("solid", fgColor=HEAD_FILL), Font(bold=True, color=HEAD_FONT)
            elif kind == "summary":
                cell.fill, cell.font = PatternFill("solid", fgColor=SUBJ_FILLS[vals[0]]), Font(bold=True)
            elif kind.startswith("thread:"):
                if c <= 2:
                    cell.fill, cell.font = PatternFill("solid", fgColor=STRAND_FILLS[kind[7:]]), Font(bold=True)
            elif kind in ("area", "label") and c == 1:
                cell.font = Font(bold=True)
            if kind in ("area", "topic", "summary", "label") or kind.startswith("thread:"):
                cell.border = Border(bottom=thin)


def write_tab(wb, name, rows, merges, widths, index):
    if name in wb.sheetnames:
        del wb[name]
    ws = wb.create_sheet(name, index)
    for _, vals in rows:
        ws.append(vals if vals else [None])
    style_rows(ws, rows, len(widths))
    for r, a, b in merges:
        ws.merge_cells(start_row=r, start_column=a, end_row=r, end_column=b)
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    return ws


def main(out_json):
    wb = load_workbook(XLSX)
    specs = []
    # Age 5: the existing table, under its new start/end block.
    src_name = OLD5 if OLD5 in wb.sheetnames else NEW.format(5)
    src = wb[src_name]
    if src_name == NEW.format(5):  # re-run: the table starts after the profile block
        first = next(r for r in range(1, src.max_row + 1) if src.cell(r, 1).value == "Subject")
    else:
        first = 1
    old = [[src.cell(r, c) for c in range(1, 7)] for r in range(first, src.max_row + 1)]
    old_merges = [(m.min_row - first + 1, m.min_col, m.max_col) for m in src.merged_cells.ranges if m.min_row >= first]
    top5 = profile_block(5)
    name5 = NEW.format(5)
    idx5 = wb.sheetnames.index(src_name)
    ws5 = wb.create_sheet("tmp-age5", idx5)
    for _, vals in top5:
        ws5.append(vals if vals else [None])
    style_rows(ws5, top5, 6)
    for r, a, b in merges_for(top5, AGE_MERGES):
        ws5.merge_cells(start_row=r, start_column=a, end_row=r, end_column=b)
    off = len(top5)
    for i, row in enumerate(old):
        for c, cell in enumerate(row, start=1):
            dst = ws5.cell(row=off + i + 1, column=c, value=cell.value)
            dst._style = copy(cell._style)
    for r, a, b in old_merges:
        ws5.merge_cells(start_row=off + r, start_column=a, end_row=off + r, end_column=b)
    for i, w in enumerate([22, 24, 30, 70, 40, 9], start=1):
        ws5.column_dimensions[get_column_letter(i)].width = w
    del wb[src_name]
    ws5.title = name5
    age5_values = [vals for _, vals in top5] + [[c.value for c in row] for row in old]
    specs.append({"name": name5, "rows": [[("" if v is None else v) for v in r] for r in age5_values],
                  "kinds": [k for k, _ in top5], "merges": merges_for(top5, AGE_MERGES), "top_only": True, "top_rows": len(top5),
                  "widths": [180, 190, 230, 520, 300, 70]})

    order = ["Overview", JOURNEY_TAB, NEW.format(4), name5, NEW.format(6), NEW.format(7), NEW.format(8)]
    for age in (4, 6, 7, 8):
        rows = profile_block(age) + plan_rows(age)
        merges = merges_for(rows, AGE_MERGES) + [(r, 4, 5) for r, (k, _) in enumerate(rows, start=1) if k == "summary"]
        write_tab(wb, NEW.format(age), rows, merges, [22, 24, 30, 70, 40, 9], 1)
        specs.append({"name": NEW.format(age), "rows": [v for _, v in rows], "kinds": [k for k, _ in rows], "merges": merges,
                      "widths": [180, 190, 230, 520, 300, 70]})
    jr = journey_rows()
    jm = merges_for(jr, JOURNEY_MERGES)
    jm = [m for m in jm if not (jr[m[0] - 1][0] == "label" and jr[m[0] - 1][1][0] == JOINING[0])] + \
         [(len(jr), 2, 7)]  # the last row: label in A, text across B–G
    write_tab(wb, JOURNEY_TAB, jr, jm, [20, 24, 34, 34, 34, 34, 34], 1)
    specs.append({"name": JOURNEY_TAB, "rows": [v for _, v in jr], "kinds": [k for k, _ in jr], "merges": jm,
                  "widths": [140, 170, 230, 230, 230, 230, 230]})

    # Tab order: Overview, journey, ages 4–8, then the age-5 lesson detail tabs.
    for i, name in enumerate(order):
        ws = wb[name]
        wb.move_sheet(ws, offset=i - wb.sheetnames.index(name))
    wb.save(XLSX)
    Path(out_json).write_text(json.dumps({"order": order, "tabs": specs}, ensure_ascii=False))
    print("saved", XLSX, "and", out_json)
    print(wb.sheetnames)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "ages_specs.json")
