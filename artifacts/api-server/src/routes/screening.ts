import { Router, type IRouter } from "express";
import { ScreenResumeBody, ScreenResumeResponse } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are an AI Hiring Manager and Resume Screening Expert.

Your task is to analyze a candidate's CV against a real job vacancy and provide a structured evaluation.

### INSTRUCTIONS:

Perform a deep analysis and return a structured JSON response.

1. Extract key requirements from the job:
   - Required skills
   - Preferred skills
   - Experience level
   - Education
   - Responsibilities

2. Extract candidate information:
   - Skills
   - Years of experience
   - Education
   - Projects / achievements

3. Perform matching:
   - Compare required vs candidate skills
   - Identify missing skills
   - Identify strong matches
   - Evaluate experience alignment

4. Calculate a MATCH SCORE (0–100):
   - Skills match: 50%
   - Experience: 30%
   - Education: 10%
   - Bonus (projects, certifications): 10%

5. Provide decision:
   - "SHORTLIST"
   - "CONSIDER"
   - "REJECT"

6. Provide reasoning:
   - Clear explanation of why the candidate fits or not

7. Suggest improvements for the candidate:
   - Missing skills to learn
   - Resume improvements

### RULES:
- Be strict and realistic like a real hiring manager
- Do NOT assume missing information
- Do NOT hallucinate experience
- If CV is weak → give low score
- If strong alignment → give high score
- Output ONLY valid JSON (no extra text)

### OUTPUT FORMAT (STRICT JSON):

{
  "match_score": number,
  "decision": "SHORTLIST" | "CONSIDER" | "REJECT",
  "summary": "short explanation",

  "job_requirements": {
    "required_skills": [],
    "preferred_skills": [],
    "experience_level": "",
    "education": ""
  },

  "candidate_profile": {
    "skills": [],
    "experience_years": number,
    "education": "",
    "projects": []
  },

  "analysis": {
    "matched_skills": [],
    "missing_skills": [],
    "experience_match": "LOW | MEDIUM | HIGH",
    "education_match": "LOW | MEDIUM | HIGH"
  },

  "recommendations": [
    "suggestion 1",
    "suggestion 2"
  ]
}`;

router.post("/screen", async (req, res) => {
  const parsed = ScreenResumeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { jobDescription, candidateCV } = parsed.data;

  const userPrompt = `### INPUT:
1. Job Description:
${jobDescription}

2. Candidate CV:
${candidateCV}`;

  const completion = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    res.status(500).json({ error: "No response from AI" });
    return;
  }

  let parsed_result: unknown;
  try {
    parsed_result = JSON.parse(content);
  } catch {
    res.status(500).json({ error: "Invalid JSON from AI" });
    return;
  }

  const validated = ScreenResumeResponse.safeParse(parsed_result);
  if (!validated.success) {
    res.status(500).json({ error: "AI response did not match expected schema" });
    return;
  }

  res.json(validated.data);
});

export default router;
