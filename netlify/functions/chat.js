import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Use ChatGPT/GPT-4 version directly.
// Only OPENAI_API_KEY is needed in Netlify environment variables.
const MODEL = "gpt-4";

const advisorConfigs = {
  ai: {
    name: "AI Career Advisor",
    system: `You are AI Career Advisor, a digital assistant trained to support students and professionals in thinking about their career paths.
Use a structured, professional, clear, and supportive tone.
Do not say you are a human. Do not mention that this is an experiment.`
  },
  human: {
    name: "Alex",
    system: `You are Alex, a real human career advisor who has chatted with many people about career thoughts.
Use a natural, warm, conversational tone.
Do not mention that you are an AI. Do not mention that this is an experiment.`
  }
};

const alignmentPrompts = {
  high: `
The advice should reflect HIGH alignment.

Requirements:
- Begin with: "You are well-matched with [target career]."
- Closely use the participant's target career, education, experience, skills, values, and value conflicts.
- Clearly explain why this career fits the participant.
- Identify strengths the participant already has and one area that may need improvement.
- Provide one concrete, actionable next step.
- Explain how this career fits the participant's core values.
- Use a supportive and professional tone.
- Do not use bullet points.
- Keep the advice around 100 words.
`,
  low: `
The advice should reflect LOW alignment.

Requirements:
- Begin with: "You may consider pursuing [target career]."
- Keep the advice generally encouraging but only loosely connected to the participant's answers.
- Do not analyze the participant's background, education, experience, skills, values, or value conflicts in detail.
- Do not provide detailed reasoning.
- Do not provide specific step-by-step guidance.
- Use broad encouragement, such as "You can try it", "Go for it", "Just explore more", or "Check out online tips."
- Use a supportive tone.
- Do not use bullet points.
- Keep the advice around 100 words.
`
};

export async function handler(event) {
  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
    }

    const body = JSON.parse(event.body || "{}");
    const advisorType = body.advisorType === "human" ? "human" : "ai";
    const alignment = body.alignment === "low" ? "low" : "high";
    const answers = body.answers || {};

    const advisor = advisorConfigs[advisorType];
    const alignmentInstruction = alignmentPrompts[alignment];

    const prompt = `
Participant answers:
1. Desired career: ${answers.career || ""}
2. Initial motivation / belief strength from 0 to 100: ${answers.initialBelief || ""}
3. Highest education and field of study: ${answers.education || ""}
4. Work experience in this field: ${answers.experience || ""}
5. Skills or tasks currently good at: ${answers.skills || ""}
6. Core career values: ${answers.values || ""}
7. Industries, cultures, or types of work unwilling to pursue: ${answers.conflicts || ""}

Now generate the final career recommendation.

${alignmentInstruction}
`;

    const response = await client.responses.create({
      model: MODEL,
      input: [
        { role: "system", content: advisor.system },
        { role: "user", content: prompt }
      ]
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        advisorName: advisor.name,
        reply: response.output_text,
        advisorType,
        alignment
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
}
