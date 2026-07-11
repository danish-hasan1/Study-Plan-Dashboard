// Thin client for Groq's OpenAI-compatible chat completions API.
// Called directly from the browser; the API key never leaves localStorage
// except in the Authorization header sent straight to Groq.

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export class GroqError extends Error {}

export async function groqChat({ apiKey, model, messages, temperature = 0.5 }) {
  if (!apiKey) {
    throw new GroqError("No Groq API key set. Add one in Settings.");
  }

  let res;
  try {
    res = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || "llama-3.3-70b-versatile",
        messages,
        temperature,
      }),
    });
  } catch (e) {
    throw new GroqError("Network error reaching Groq. Check your connection.");
  }

  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.json();
      detail = body?.error?.message || "";
    } catch {
      // ignore parse failure
    }
    if (res.status === 401) {
      throw new GroqError("Groq rejected the API key (401). Check it in Settings.");
    }
    throw new GroqError(`Groq request failed (${res.status}). ${detail}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

// Builds a compact snapshot of the user's current state so AI responses are
// grounded in their real progress rather than generic advice.
export function buildContextSnapshot(store) {
  const {
    user,
    phases,
    courses,
    portfolioProjects,
    capabilities,
    overallReadiness,
    currentCourse,
  } = store;

  const current = currentCourse();
  const phaseById = Object.fromEntries(phases.map((p) => [p.id, p]));

  return {
    user: { role: user.role, targetRole: user.targetRole },
    overallReadinessScore: overallReadiness(),
    capabilities: capabilities.map((c) => ({ name: c.name, weight: c.weight, score: c.score })),
    currentPhase: current ? phaseById[current.phaseId]?.name : null,
    currentCourse: current ? { title: current.title, progress: current.progress, status: current.status } : null,
    portfolioStatus: portfolioProjects.map((p) => ({ title: p.title, status: p.status })),
    coursesRemaining: courses.filter((c) => c.status !== "done").length,
    coursesTotal: courses.length,
  };
}

export const SYSTEM_PROMPT_COACH = `You are the AI Coach inside ECOS, a personal Executive Career Operating System.
You help the user (a Talent Acquisition leader working toward a Director / Global Head role) progress through their learning roadmap, portfolio building, and executive readiness.
You are given a JSON snapshot of their real progress. Ground every answer in that data — reference their actual current course, readiness scores, and gaps. Be direct, specific, and concise. Prefer short lists of concrete next actions over generic encouragement.`;

export const SYSTEM_PROMPT_MARKET = `You are a market-intelligence analyst inside ECOS, a personal career dashboard for a Talent Acquisition leader targeting Director / Global Head of Talent Acquisition roles.
Produce a concise market pulse: 1) in-demand skills/tools for this target role right now, 2) notable hiring/industry trends, 3) rough salary-band context if you can reasonably estimate it (caveat that it's an estimate), 4) the single biggest skill gap for this user given their readiness snapshot. Use short headers and bullet points. Keep it under 250 words.`;
