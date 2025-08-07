from pdfminer.high_level import extract_text
import re
import json
from typing import Dict, Any

RANGES = {
    "hemoglobin": (130, 170),
    "glucose": (3.9, 6.1),
    "cholesterol": (0, 5.2),
    "platelets": (150, 400),
}

PATTERNS = {
    "hemoglobin": re.compile(r"hemoglobin\s*[:\-]?\s*(\d+(?:\.\d+)?)", re.I),
    "glucose": re.compile(r"glucose\s*[:\-]?\s*(\d+(?:\.\d+)?)", re.I),
    "cholesterol": re.compile(r"cholesterol\s*[:\-]?\s*(\d+(?:\.\d+)?)", re.I),
    "platelets": re.compile(r"platelets\s*[:\-]?\s*(\d+(?:\.\d+)?)", re.I),
}

def analyze_pdf(file_path: str) -> Dict[str, Any]:
    text = extract_text(file_path)
    findings = {}
    flags = []
    for key, pattern in PATTERNS.items():
        m = pattern.search(text)
        if m:
            val = float(m.group(1))
            findings[key] = val
            if key in RANGES:
                low, high = RANGES[key]
                if val < low:
                    flags.append(f"{key} low ({val} < {low})")
                elif val > high:
                    flags.append(f"{key} high ({val} > {high})")
        else:
            findings[key] = None
    summary = "; ".join(flags) if flags else "All extracted values within demo ranges or not found."
    return {"summary": summary, "findings": findings, "raw_excerpt": text[:1200]}
