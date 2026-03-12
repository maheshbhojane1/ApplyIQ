const GEMINI_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

// ── Core API caller ───────────────────────────────────────
const callAI = async (prompt, systemPrompt) => {
  const response = await fetch(
    `${GEMINI_URL}?key=${GEMINI_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\n${prompt}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
        }
      })
    }
  );

  if (!response.ok) throw new Error("AI request failed");
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
};

// ── 1. Resume Analyzer ────────────────────────────────────
export const analyzeResume = async (resumeText, jobDescription) => {
  const system = `You are an expert resume reviewer and career coach.
    Always respond in clean JSON format only. No markdown, no extra text.`;

  const prompt = `Analyze this resume against the job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Respond with this exact JSON:
{
  "matchScore": <number 0-100>,
  "summary": "<2 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "gaps": ["<gap 1>", "<gap 2>", "<gap 3>"],
  "missingKeywords": ["<keyword 1>", "<keyword 2>", "<keyword 3>"],
  "suggestions": ["<suggestion 1>", "<suggestion 2>", "<suggestion 3>"],
  "rewrittenSummary": "<improved professional summary for this role>"
}`;

  const raw = await callAI(prompt, system);
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
};

// ── 2. Interview Question Generator ──────────────────────
export const generateInterviewQuestions = async (
  role, company, jobDescription
) => {
  const system = `You are an expert interview coach.
    Always respond in clean JSON format only. No markdown, no extra text.`;

  const prompt = `Generate interview questions for this role.

Role: ${role}
Company: ${company}
Job Description: ${jobDescription || "Not provided"}

Respond with this exact JSON:
{
  "technical": [
    {"question": "<question>", "tip": "<answer tip>"},
    {"question": "<question>", "tip": "<answer tip>"},
    {"question": "<question>", "tip": "<answer tip>"}
  ],
  "behavioral": [
    {"question": "<question>", "tip": "<answer tip>"},
    {"question": "<question>", "tip": "<answer tip>"},
    {"question": "<question>", "tip": "<answer tip>"}
  ],
  "companySpecific": [
    {"question": "<question>", "tip": "<answer tip>"},
    {"question": "<question>", "tip": "<answer tip>"}
  ],
  "questionsToAsk": [
    "<question to ask interviewer 1>",
    "<question to ask interviewer 2>",
    "<question to ask interviewer 3>"
  ]
}`;

  const raw = await callAI(prompt, system);
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
};

// ── 3. Cover Letter Generator ─────────────────────────────
export const generateCoverLetter = async (
  resumeText, jobDescription, company, role
) => {
  const system = `You are an expert career coach who writes
    compelling, human-sounding cover letters.
    Always respond in clean JSON format only. No markdown, no extra text.`;

  const prompt = `Write a cover letter for this application.

Company: ${company}
Role: ${role}
Resume: ${resumeText}
Job Description: ${jobDescription}

Respond with this exact JSON:
{
  "subject": "<email subject line>",
  "coverLetter": "<full cover letter text with paragraphs separated by \\n\\n>",
  "keyPoints": ["<key point 1>", "<key point 2>", "<key point 3>"]
}`;

  const raw = await callAI(prompt, system);
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
};

// ── 4. Rejection Analyzer ─────────────────────────────────
export const analyzeRejections = async (applications) => {
  const system = `You are a career coach analyzing job application
    patterns. Always respond in clean JSON format only. No markdown, no extra text.`;

  const rejected = applications
    .filter((a) => a.stage === "Rejected")
    .map((a) => ({
      role: a.role,
      company: a.company,
      platform: a.platform,
      resume: a.resume_version,
      notes: a.notes,
    }));

  if (rejected.length === 0) {
    return {
      patterns: [],
      suggestions: [
        "Apply to more jobs to get rejection pattern analysis"
      ],
      overallAdvice:
        "No rejections to analyze yet. Keep applying!",
    };
  }

  const prompt = `Analyze these job application rejections
    and find patterns.

Rejected Applications:
${JSON.stringify(rejected, null, 2)}

Respond with this exact JSON:
{
  "patterns": [
    {"pattern": "<pattern found>", "frequency": "<how often>"}
  ],
  "suggestions": [
    "<actionable suggestion 1>",
    "<actionable suggestion 2>",
    "<actionable suggestion 3>"
  ],
  "overallAdvice": "<2-3 sentence overall advice>",
  "bestResume": "<which resume version performs better or null>",
  "bestPlatform": "<which platform seems better for this profile>"
}`;

  const raw = await callAI(prompt, system);
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
};

// ── 5. Follow-up Email Generator ─────────────────────────
export const generateFollowUpEmail = async (
  company, role, contactName, daysSinceApplied
) => {
  const system = `You are a career coach who writes professional,
    concise follow-up emails.
    Always respond in clean JSON format only. No markdown, no extra text.`;

  const prompt = `Write a follow-up email for a job application.

Company: ${company}
Role: ${role}
Contact: ${contactName || "Hiring Manager"}
Days since applied: ${daysSinceApplied}

Respond with this exact JSON:
{
  "subject": "<email subject>",
  "email": "<full email text>",
  "tone": "<professional/friendly/assertive>"
}`;

  const raw = await callAI(prompt, system);
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
};