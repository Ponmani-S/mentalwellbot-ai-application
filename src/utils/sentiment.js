/**
 * utils/sentiment.js
 * Utility functions for parsing sentiment scores and classifying emotional states.
 * MentalWellBot uses the Anthropic API to generate a numeric sentiment score (0–100)
 * embedded in each response. These helpers extract and categorise that score.
 */

/**
 * Extract the SENTIMENT score from a raw API response string.
 * The model is instructed to append "SENTIMENT: <0-100>" at the end of every reply.
 * @param {string} rawText - Full response text from the API
 * @returns {number} Score between 0 and 100 (defaults to 50 if not found)
 */
export function parseSentimentScore(rawText) {
  const match = rawText.match(/SENTIMENT:\s*(\d+)/i);
  if (!match) return 50;
  return Math.min(100, Math.max(0, parseInt(match[1], 10)));
}

/**
 * Classify a numeric sentiment score into a human-readable category.
 * @param {number} score
 * @returns {{ label: string, color: string, bgColor: string, fillColor: string }}
 */
export function classifySentiment(score) {
  if (score >= 70) {
    return {
      label: 'Positive',
      color: 'var(--teal-800)',
      bgColor: 'var(--teal-50)',
      fillColor: 'var(--teal-200)',
    };
  }
  if (score >= 40) {
    return {
      label: 'Neutral',
      color: 'var(--amber-600)',
      bgColor: 'var(--amber-50)',
      fillColor: 'var(--amber-200)',
    };
  }
  return {
    label: 'Distressed',
    color: 'var(--red-600)',
    bgColor: 'var(--red-50)',
    fillColor: 'var(--red-200)',
  };
}

/**
 * Calculate the average sentiment score across an array of scores.
 * @param {number[]} scores
 * @returns {number}
 */
export function averageSentiment(scores) {
  if (!scores.length) return 50;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

/**
 * Parse inline [RESOURCE: Title | Description] tags from the bot response.
 * @param {string} rawText
 * @returns {{ title: string, desc: string }[]}
 */
export function parseResources(rawText) {
  const matches = [...rawText.matchAll(/\[RESOURCE:\s*([^|]+)\|([^\]]+)\]/g)];
  return matches.map((m) => ({
    title: m[1].trim(),
    desc: m[2].trim(),
  }));
}

/**
 * Strip metadata tags (SENTIMENT, RESOURCE) from the raw API response,
 * returning clean display text.
 * @param {string} rawText
 * @returns {string}
 */
export function cleanBotText(rawText) {
  return rawText
    .replace(/SENTIMENT:\s*\d+/gi, '')
    .replace(/\[RESOURCE:[^\]]+\]/g, '')
    .trim();
}
