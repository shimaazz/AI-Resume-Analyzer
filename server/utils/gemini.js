import { GoogleGenAI } from '@google/genai'

const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set')
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
}

const extractSkills = async (resumeText) => {
  const ai = getAI()
  const prompt = `Extract key technical and soft skills from the following resume text. Return only a JSON array of skill names (strings), lowercase normalized, no duplicates, no explanation. Be comprehensive but focused.

Resume:
${resumeText.substring(0, 12000)}
`

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'array',
          items: { type: 'string' },
        },
      },
    })
    const text = response.text
    const skills = JSON.parse(text)
    return Array.isArray(skills) ? [...new Set(skills.map(s => s.toLowerCase().trim()))] : []
  } catch (error) {
    console.error('extractSkills error:', error)
    return []
  }
}

const analyzeMatch = async (resumeText, jobDescription) => {
  const ai = getAI()
  const prompt = `You are an expert resume analyzer. Compare the resume against the job description.

Resume:
${resumeText.substring(0, 12000)}

Job Description:
${jobDescription.substring(0, 12000)}

Return ONLY valid JSON in the following format (no markdown, no extra text):
{
  "score": number (0-100),
  "matchedSkills": string[],
  "missingSkills": string[],
  "suggestions": string[],
  "summary": string
}

Requirements:
- Calculate an overall match score (0-100).
- Identify skills that match between resume and job (as strings, lowercase).
- Identify important skills missing from resume (as strings, lowercase).
- Give 5-7 actionable suggestions to improve alignment.
- Provide a concise 1-2 paragraph summary.
`

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.3,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'object',
          required: ['score', 'matchedSkills', 'missingSkills', 'suggestions', 'summary'],
          properties: {
            score: { type: 'number', minimum: 0, maximum: 100 },
            matchedSkills: { type: 'array', items: { type: 'string' } },
            missingSkills: { type: 'array', items: { type: 'string' } },
            suggestions: { type: 'array', items: { type: 'string' } },
            summary: { type: 'string' },
          },
        },
      },
    })
    const text = response.text
    const result = JSON.parse(text)
    return {
      score: Math.round(result.score),
      matchedSkills: (result.matchedSkills || []).map(s => s.toLowerCase().trim()),
      missingSkills: (result.missingSkills || []).map(s => s.toLowerCase().trim()),
      suggestions: result.suggestions || [],
      summary: result.summary || '',
    }
  } catch (error) {
    console.error('analyzeMatch error:', error)
    throw new Error('Failed to analyze with AI')
  }
}

export { extractSkills, analyzeMatch }
