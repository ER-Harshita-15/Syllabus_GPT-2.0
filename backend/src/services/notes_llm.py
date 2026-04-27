import os
import re
from typing import List, Dict, Optional

from dotenv import load_dotenv
from groq import Groq

# Import your existing services
from backend.src.services.hyde_llm import generate_hyde_document
from backend.src.services.vector_store import retrieve_relevant_context

# Load API key from .env file (at project root)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
env_path = os.path.join(BASE_DIR, ".env")
load_dotenv(dotenv_path=env_path)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise RuntimeError("GROQ_API_KEY is missing in .env")

client = Groq(api_key=GROQ_API_KEY)

MODEL_NAME = "meta-llama/llama-4-scout-17b-16e-instruct"

# -------------------------------------------------

# 1. Syllabus Parsing Utilities

# -------------------------------------------------

def split_syllabus_into_units(syllabus_text: str) -> List[Dict[str, str]]:
    text = syllabus_text.replace("\r", " ").strip()
    pattern = r"(?i)(UNIT[\s-]*(?:[IVX]+|\d+))[:\s]*"

    parts = re.split(pattern, text)

    if len(parts) < 2:
        return [{"unit_title": "UNIT-I", "unit_text": text}]

    units = []
    start_index = 1 if parts[0].strip() == "" else 0

    for i in range(start_index, len(parts) - 1, 2):
        unit_title = parts[i].strip().replace(":", "")
        unit_text = parts[i+1].strip()
        if unit_text:
            units.append({"unit_title": unit_title, "unit_text": unit_text})

    return units


def extract_subtopics(unit_text: str) -> List[str]:
    text = re.sub(r"\s+", " ", unit_text)
    raw_parts = re.split(r"[.,;]|\sand\s|\sor\s|\n", text)
    subtopics = [p.strip(" -–—:•") for p in raw_parts if len(p.strip()) > 3]
    return list(set(subtopics))


def _truncate_context(text: str, max_chars: int = 6000) -> str:
    if len(text) <= max_chars:
        return text
    return text[:max_chars] + "\n\n...[context truncated]..."

# -------------------------------------------------

# 2. Core Note Generation Logic

# -------------------------------------------------

def generate_unit_notes(
    unit_title: str,
    unit_text: str,
    subject: Optional[str],
    use_pyq: bool,
    top_k: int,
) -> str:
    subtopics = extract_subtopics(unit_text)

    hyde_seed = f"Explain the concepts of {unit_title} in {subject or 'Data Science'}: {unit_text}"
    hyde_doc = generate_hyde_document(hyde_seed)

    book_context = retrieve_relevant_context(
        syllabus_text=hyde_doc,
        subject=subject,
        use_pyq=False,
        top_k=min(top_k, 25),
    )

    pyq_context = ""
    if use_pyq:
        pyq_raw = retrieve_relevant_context(
            syllabus_text=hyde_doc,
            subject=subject,
            use_pyq=True,
            top_k=5,
        )
        pyq_context = f"\nRELEVANT PAST EXAM QUESTIONS:\n{pyq_raw}\n"

    book_context = _truncate_context(book_context, 5000)

    subtopic_list_str = "\n".join([f"- {s}" for s in subtopics])

    system_prompt = """You are an expert academic author and university professor.

GOAL:
Convert syllabus into detailed, structured, exam-ready notes.

RULES:

* Use proper headings (#, ##, ###)
* Include diagrams using ASCII like: Input -> Processing -> Output
* Use LaTeX for formulas
* Use tables for comparison
* No fluff, only clear academic explanation"""

    user_prompt = f"""Subject: {subject}
Unit: {unit_title}

Topics:
{unit_text}

Context:
{book_context}

{subtopic_list_str}

Generate detailed structured notes."""

    try:
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.3,
            max_tokens=4000,
        )
        return response.choices[0].message.content

    except Exception as e:
        return f"Error generating notes: {str(e)}"

# -------------------------------------------------

# 3. Final Orchestrator

# -------------------------------------------------

def generate_final_notes(
    syllabus_text: str,
    subject: Optional[str] = None,
    use_pyq: bool = False,
    top_k: int = 40,
) -> str:
    units = split_syllabus_into_units(syllabus_text)

    all_unit_content = []

    for unit in units:
        unit_content = generate_unit_notes(
            unit_title=unit["unit_title"],
            unit_text=unit["unit_text"],
            subject=subject,
            use_pyq=use_pyq,
            top_k=top_k,
        )
        all_unit_content.append(unit_content)

    return "\n\n".join(all_unit_content)
