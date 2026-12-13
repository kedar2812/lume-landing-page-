"""The free templates in public/templates: a lead tracker, an admission enquiry register and an enquiry form.

Run from the repository: python scripts/templates.py (needs openpyxl and python-docx). On Windows, opening and saving
the two workbooks in Excel afterwards stores the formulas' results, so phone previews show them too.
"""

import os
import sys
from datetime import datetime

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Font, PatternFill, Side, Border
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join("public", "templates")
ROWS = 1000
BLUE, INK, SOFT = "2A5BFF", "141518", "F1F3F7"
WHEN = datetime(2026, 12, 13)


def fill(c):
    return PatternFill("solid", start_color=c, end_color=c)


def sheet(wb, title, cols, status_col, stage_col, next_col, name_col, closed, lists, examples, dates, money=None):
    """One list: a frozen blue head, drop-downs, and a last column that says what each row needs today."""
    ws = wb.active
    ws.title = title
    line = Side(style="thin", color="E3E6EC")
    for i, (head, width) in enumerate(cols, 1):
        c = ws.cell(1, i, head)
        c.font = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
        c.fill = fill(BLUE)
        c.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[get_column_letter(i)].width = width
    ws.row_dimensions[1].height = 30
    ws.freeze_panes = "C2"
    shut = ",".join(f'{stage_col}{{r}}="{x}"' for x in closed)
    for r in range(2, ROWS + 1):
        n, s = f"{next_col}{r}", shut.format(r=r)
        ws[f"{status_col}{r}"] = (
            f'=IF({name_col}{r}="","",IF(OR({s}),"Closed",IF({n}="","SET A DATE",'
            f'IF({n}<TODAY(),"LATE, days: "&(TODAY()-{n}),IF({n}=TODAY(),"TODAY","Days to go: "&({n}-TODAY()))))))'
        )
    for r, row in enumerate(examples, 2):
        for i, v in enumerate(row, 1):
            if v is not None:
                ws.cell(r, i, v)
    for row in ws.iter_rows(min_row=2, max_row=ROWS, max_col=len(cols)):
        for c in row:
            c.border = Border(bottom=line)
            c.alignment = Alignment(vertical="top", wrap_text=True)
            if c.column_letter in dates:
                c.number_format = "dd mmm yyyy"
            elif c.column_letter == money:
                c.number_format = "#,##0"
            elif c.column_letter != status_col:
                c.number_format = "@"
    for col, choices in lists.items():
        dv = DataValidation(type="list", formula1=f'"{",".join(choices)}"', allow_blank=True)
        dv.showErrorMessage = False  # A suggestion, so a new source can be typed without a fight.
        ws.add_data_validation(dv)
        dv.add(f"{col}2:{col}{ROWS}")
    area = f"{status_col}2:{status_col}{ROWS}"
    k = f"{status_col}2"
    for test, back, ink in (
        (f'LEFT({k},4)="LATE"', "FDE4E1", "B3261E"),
        (f'{k}="TODAY"', "DFE7FF", "1F45CC"),
        (f'{k}="SET A DATE"', "FFF1D6", "8A5A00"),
    ):
        ws.conditional_formatting.add(
            area, FormulaRule(formula=[test], fill=fill(back), font=Font(bold=True, color=ink))
        )
    ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}{ROWS}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = "1:1"
    return ws


def summary(wb, title, rows, by):
    """The numbers worth a glance, each one a formula on the list."""
    ws = wb.create_sheet("This week")
    ws.column_dimensions["A"].width = 42
    for c in "BCD":
        ws.column_dimensions[c].width = 16
    ws["A1"] = title
    ws["A1"].font = Font(bold=True, size=14, color=INK)
    for r, (label, f) in enumerate(rows, 3):
        ws.cell(r, 1, label)
        ws.cell(r, 2, f).font = Font(bold=True)
    r = 3 + len(rows) + 1
    heads, names, formulas = by
    for i, h in enumerate(heads, 1):
        c = ws.cell(r, i, h)
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = fill(BLUE)
    for j, n in enumerate(names, r + 1):
        ws.cell(j, 1, n)
        for i, f in enumerate(formulas, 2):
            c = ws.cell(j, i, f.format(r=j))
            if "IFERROR" in f:
                c.number_format = "0%"
    return ws


def howto(wb, lines):
    ws = wb.create_sheet("How to use", 0)
    ws.column_dimensions["A"].width = 96
    for r, (text, bold) in enumerate(lines, 1):
        c = ws.cell(r, 1, text)
        c.font = Font(bold=bold, size=14 if r == 1 else 11, color=INK)
        c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.sheet_view.showGridLines = False
    return ws


def save(wb, name):
    wb.properties.creator = wb.properties.lastModifiedBy = "LUME"
    wb.properties.created = wb.properties.modified = WHEN
    wb.active = 1  # Open on the list itself.
    for ws in wb:
        ws.sheet_view.tabSelected = ws.title == wb.worksheets[1].title
    wb.save(os.path.join(OUT, name))


def lead_tracker():
    wb = Workbook()
    sources = ["Instagram", "Website", "Referral", "Ad", "Walk-in", "WhatsApp"]
    stages = ["New", "Talking", "Price sent", "Visit booked", "Won", "Lost"]
    sheet(
        wb,
        "Leads",
        [
            ("Added on", 13),
            ("Name", 22),
            ("Phone", 18),
            ("Source", 13),
            ("Wants", 34),
            ("Stage", 14),
            ("Owner", 12),
            ("Last contact", 13),
            ("Next follow-up", 14),
            ("Worth (₹)", 12),
            ("Status", 18),
        ],
        "K",
        "F",
        "I",
        "B",
        ["Won", "Lost"],
        {"D": sources, "F": stages},
        [
            ["=TODAY()-6", "Example: Meera", "+91 00000 00001", "Instagram", "3-month plan, asked the price", "Price sent", "Asha", "=TODAY()-4", "=TODAY()-1", 18000],
            ["=TODAY()-2", "Example: Rohit", "+91 00000 00002", "Website", "Wants to visit on a weekend", "Talking", "Asha", "=TODAY()-1", "=TODAY()", 25000],
            ["=TODAY()-9", "Example: Farida", "+91 00000 00003", "Referral", "Will decide after the 5th", "Talking", "Dev", "=TODAY()-3", "=TODAY()+4", 40000],
        ],
        {"A", "H", "I"},
        "J",
    )
    col = lambda c: f"Leads!${c}$2:${c}${ROWS}"  # noqa: E731
    summary(
        wb,
        "Your leads this morning",
        [
            ("Late: write to these first", f'=COUNTIF({col("K")},"LATE*")'),
            ("Due today", f'=COUNTIF({col("K")},"TODAY")'),
            ("Open, with no next date", f'=COUNTIF({col("K")},"SET A DATE")'),
            ("Open leads", f'=COUNTA({col("B")})-COUNTIF({col("F")},"Won")-COUNTIF({col("F")},"Lost")'),
            (
                "Worth of open leads (₹)",
                f'=SUM({col("J")})-SUMIF({col("F")},"Won",{col("J")})-SUMIF({col("F")},"Lost",{col("J")})',
            ),
        ],
        (
            ["Where they came from", "Leads", "Won", "Won, of all"],
            sources,
            [
                f'=COUNTIF({col("D")},A{{r}})',
                f'=COUNTIFS({col("D")},A{{r}},{col("F")},"Won")',
                '=IFERROR(C{r}/B{r},"")',
            ],
        ),
    )
    howto(
        wb,
        [
            ("Lead tracker", True),
            ("", False),
            ("1. Go to Leads and delete the three example rows. Keep the Status column: it's a formula.", False),
            ("2. Add each enquiry on the day it comes. Phone numbers go in with the country code.", False),
            ("3. Never leave Next follow-up empty while a lead is open. That date is the whole point.", False),
            ("4. Each morning, filter Status for LATE, then for TODAY, and work through them.", False),
            ("5. This week counts what's late and which source brings customers.", False),
            ("", False),
            ("In Google Sheets", True),
            ("Upload this file to Google Drive, open it, then choose File, Save as Google Sheets.", False),
            ("", False),
            ("The guide behind it: https://lumecrm.in/guides/google-sheets-lead-tracker", False),
            ("Free to use and change. Made by LUME, lead management software with WhatsApp built in.", False),
        ],
    )
    save(wb, "lead-tracker.xlsx")


def register():
    wb = Workbook()
    heard = ["Walk-in", "Phone", "Instagram", "Website", "Google", "Friend or family", "Board or banner"]
    stages = ["New", "Spoke to them", "Demo class", "Fees discussed", "Joined", "Not joining"]
    sheet(
        wb,
        "Register",
        [
            ("Date", 13),
            ("Student", 22),
            ("Class now", 12),
            ("Course wanted", 20),
            ("Parent", 20),
            ("WhatsApp number", 19),
            ("Heard from", 16),
            ("Wants to start", 14),
            ("Stage", 16),
            ("Counsellor", 13),
            ("Notes", 34),
            ("Next follow-up", 14),
            ("Status", 18),
        ],
        "M",
        "I",
        "L",
        "B",
        ["Joined", "Not joining"],
        {"G": heard, "I": stages},
        [
            ["=TODAY()-5", "Example: Aarav", "10th", "Science, weekday batch", "Example: Mrs Joshi", "+91 00000 00001", "Friend or family", "=TODAY()+20", "Demo class", "Nisha", "Liked the demo. Fees in parts?", "=TODAY()-1"],
            ["=TODAY()-1", "Example: Zoya", "12th", "Entrance exam, weekend", "Example: Mr Shaikh", "+91 00000 00002", "Instagram", "=TODAY()+10", "Spoke to them", "Nisha", "Father will visit", "=TODAY()"],
        ],
        {"A", "H", "L"},
    )
    col = lambda c: f"Register!${c}$2:${c}${ROWS}"  # noqa: E731
    summary(
        wb,
        "Enquiries this morning",
        [
            ("Late: call these first", f'=COUNTIF({col("M")},"LATE*")'),
            ("Due today", f'=COUNTIF({col("M")},"TODAY")'),
            ("Open, with no next date", f'=COUNTIF({col("M")},"SET A DATE")'),
            ("Enquiries so far", f'=COUNTA({col("B")})'),
            ("Joined", f'=COUNTIF({col("I")},"Joined")'),
        ],
        (
            ["How they heard of you", "Enquiries", "Joined", "Joined, of all"],
            heard,
            [
                f'=COUNTIF({col("G")},A{{r}})',
                f'=COUNTIFS({col("G")},A{{r}},{col("I")},"Joined")',
                '=IFERROR(C{r}/B{r},"")',
            ],
        ),
    )
    howto(
        wb,
        [
            ("Admission enquiry register", True),
            ("", False),
            ("1. Go to Register and delete the two example rows. Keep the Status column: it's a formula.", False),
            ("2. Enter every enquiry the same day, from paper, phone or WhatsApp.", False),
            ("3. Give each one a counsellor's name and the date of the next call or message.", False),
            ("4. Each morning, filter Status for LATE, then for TODAY, and work through them.", False),
            ("5. This week shows which source brings students who join.", False),
            ("", False),
            ("In Google Sheets", True),
            ("Upload this file to Google Drive, open it, then choose File, Save as Google Sheets.", False),
            ("", False),
            ("The guide behind it: https://lumecrm.in/guides/admission-enquiry-form", False),
            ("Free to use and change. Made by LUME, lead management software with WhatsApp built in.", False),
        ],
    )
    save(wb, "admission-enquiry-register.xlsx")


def form():
    """One A4 page, plain enough to print on anything, with no LUME name on it."""
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin = s.right_margin = Cm(2)
    s.top_margin = s.bottom_margin = Cm(1.6)
    base = d.styles["Normal"]
    base.font.name = "Calibri"
    base.font.size = Pt(11)
    base.paragraph_format.space_after = Pt(0)

    def para(text, size=11, bold=False, before=0, after=0, color=None):
        p = d.add_paragraph()
        p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(before), Pt(after)
        r = p.add_run(text)
        r.bold, r.font.size = bold, Pt(size)
        if color:
            r.font.color.rgb = RGBColor.from_string(color)
        return p

    def table(rows, widths):
        t = d.add_table(rows=0, cols=len(widths))
        t.style = "Table Grid"
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        t.autofit = False
        for row in rows:
            cells = t.add_row().cells
            tr = t.rows[-1]
            tr.height = Cm(0.95)
            for i, (c, w, v) in enumerate(zip(cells, widths, row)):
                c.width = Cm(w)
                c.vertical_alignment = 1
                c.paragraphs[0].add_run(v).font.size = Pt(10.5)
                if i % 2 == 0 and v:
                    shade = OxmlElement("w:shd")
                    shade.set(qn("w:val"), "clear")
                    shade.set(qn("w:fill"), SOFT)
                    c._tc.get_or_add_tcPr().append(shade)
        return t

    para("[Name of your institute]", 18, True)
    para("[Address]   [Phone]   [Website]", 10, color="5A6170", after=8)
    para("Admission enquiry form", 15, True, before=4, after=6)
    table(
        [["Date", "", "Enquiry no.", ""]],
        [4.0, 4.5, 4.0, 4.5],
    )
    para("The student", 12, True, before=10, after=4)
    table(
        [
            ["Full name", ""],
            ["Class now, and school or college", ""],
            ["Course, subject or exam wanted", ""],
            ["Would like to start", "☐ This month    ☐ Next month    ☐ Later: ____________"],
            ["Days and times that suit", "☐ Morning    ☐ Afternoon    ☐ Evening    ☐ Weekend"],
        ],
        [6.0, 11.0],
    )
    para("Parent or guardian", 12, True, before=10, after=4)
    table(
        [
            ["Name", ""],
            ["WhatsApp number", ""],
            ["Best time to call", ""],
        ],
        [6.0, 11.0],
    )
    para("How did you hear of us?", 12, True, before=10, after=4)
    para("☐ Friend or family    ☐ Instagram    ☐ Google    ☐ Board or banner    ☐ Other: ______________", 10.5)
    para("Anything you'd like to ask?", 12, True, before=10, after=4)
    table([["\n\n"]], [17.0]).rows[0].cells[0]
    para(
        "I agree that [institute] may contact me by phone and WhatsApp about admission for this student. "
        "I can ask for these details to be deleted at any time.",
        10,
        before=10,
        after=14,
    )
    para("Signature of parent, guardian or adult student: ______________________________", 10.5, after=8)
    para("For the office", 12, True, before=6, after=4)
    table(
        [
            ["Spoke to", "", "Counsellor", ""],
            ["Next follow-up on", "", "Demo class on", ""],
        ],
        [4.0, 4.5, 4.0, 4.5],
    )
    d.core_properties.author = d.core_properties.last_modified_by = "LUME"
    d.core_properties.title = "Admission enquiry form"
    d.core_properties.comments = ""
    d.core_properties.created = d.core_properties.modified = WHEN
    d.save(os.path.join(OUT, "admission-enquiry-form.docx"))


os.makedirs(OUT, exist_ok=True)
lead_tracker()
register()
form()
print(sorted(os.listdir(OUT)))
