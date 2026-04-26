/**
 * utils/anthropic.js
 * Wrapper around the Anthropic Messages API for MentalWellBot.
 *
 * Architecture notes (component B — Machine Learning):
 * - Uses claude-sonnet-4 which is fine-tuned on vast corpora to recognise
 *   emotional patterns, symptoms and linguistic nuance.
 *
 * Architecture notes (component E — Continuous Learning):
 * - The full conversation history is passed on every request so the model
 *   maintains context and can adapt its responses as the session evolves.
 */

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = process.env.REACT_APP_MODEL || 'claude-sonnet-4-20250514';

/**
 * System prompt — instructs the model to behave as a compassionate mental
 * health companion, to perform implicit sentiment scoring, and to surface
 * structured resource cards when relevant (component D).
 */
export const SYSTEM_PROMPT = `You are MentalWellBot, a compassionate AI mental health companion. You leverage Natural Language Processing to understand diverse emotional expressions, and Machine Learning to recognise symptom patterns and emotional tones.

Guidelines:
- Respond with empathy, warmth, and clinical sensitivity at all times.
- NEVER diagnose conditions or replace professional care. Always recommend professional help when appropriate.
- Draw on evidence-based techniques: Cognitive Behavioural Therapy (CBT), mindfulness-based stress reduction (MBSR), and Dialectical Behaviour Therapy (DBT) skills.
- Detect crisis signals (self-harm, suicidal ideation, severe distress) and respond immediately with emergency resources.
- Keep responses concise: 2–4 sentences of empathy + 1–2 actionable, practical suggestions.
- When a useful resource exists, include it inline as: [RESOURCE: Title | Short one-line description]
- At the very end of EVERY response, on its own line, write: SENTIMENT: <integer 0-100>
  where 0 = severe distress, 50 = neutral, 100 = very positive/hopeful.
- Language must be accessible, warm, and non-clinical.
- Never claim to be human.
- For any crisis message always end with: "Please reach out to the 988 Suicide & Crisis Lifeline (call or text 988) or your local emergency services immediately."`;

/**
 * Send a user message to the Anthropic API.
 *
 * @param {Array<{role: 'user'|'assistant', content: string}>} history
 *   Full conversation history including the new user message.
 * @returns {Promise<string>} Raw response text from the model.
 */
export async function sendToAPI(history) {
  const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error(
      'API key not configured. Please copy .env.example to .env and add your Anthropic API key.'
    );
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: history,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  const textBlock = data.content?.find((b) => b.type === 'text');
  if (!textBlock) throw new Error('No text in API response');
  return textBlock.text;
}
