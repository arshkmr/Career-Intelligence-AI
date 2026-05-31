import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


def analyze_resume(text):

    prompt = f"""
    Analyze the following resume.

    Return ONLY valid JSON.

    Format:

    {{
      "career_score": 85,
      "skills_match": 80,
      "skills": [],
      "missing_skills": [],
      "salary_potential": "",
      "roles": [],
      "career_advice": ""
    }}

    Instructions:
    - career_score should be between 0 and 100
    - skills_match should be between 0 and 100
    - skills should contain all identified skills
    - missing_skills should contain important missing skills
    - salary_potential should be a realistic salary range
    - roles should contain suitable job roles
    - career_advice should contain a short actionable recommendation
    - Return ONLY JSON
    - Do not include markdown
    - Do not include explanations

    Resume:

    {text}
    """

    response = model.generate_content(prompt)

    cleaned = (
        response.text
        .replace("```json", "")
        .replace("```", "")
        .strip()
    )

    return cleaned