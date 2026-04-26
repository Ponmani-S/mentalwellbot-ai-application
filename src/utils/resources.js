/**
 * utils/resources.js
 * Static mental health resource database (component D — Database Integration).
 * In a production deployment this would be fetched from a backend API / CMS.
 */

export const CRISIS_LINES = [
  { name: '988 Suicide & Crisis Lifeline', contact: 'Call or text 988', region: 'US' },
  { name: 'Crisis Text Line', contact: 'Text HOME to 741741', region: 'US/UK/CA/IE' },
  { name: 'International Association for Suicide Prevention', contact: 'https://www.iasp.info/resources/Crisis_Centres/', region: 'Global' },
  { name: 'Samaritans', contact: '116 123', region: 'UK/Ireland' },
  { name: 'iCall', contact: '9152987821', region: 'India' },
];

export const RESOURCES = [
  {
    id: 'anxiety',
    icon: '🌀',
    color: 'var(--teal-50)',
    title: 'Understanding Anxiety',
    description:
      'Learn about anxiety disorders, common triggers, physical symptoms, and evidence-based coping strategies including CBT and breathing techniques.',
    tags: ['anxiety', 'worry', 'panic', 'fear'],
    tips: [
      '4-7-8 breathing: inhale 4s, hold 7s, exhale 8s',
      'Name 5 things you can see — grounding technique',
      'Progressive muscle relaxation for physical tension',
    ],
  },
  {
    id: 'depression',
    icon: '💜',
    color: 'var(--purple-50)',
    title: 'Depression Support',
    description:
      'Information on depression types, treatment options including therapy and medication, and daily management strategies like behavioural activation.',
    tags: ['depression', 'sad', 'hopeless', 'low', 'empty'],
    tips: [
      'Behavioural activation: schedule one small enjoyable activity daily',
      'Maintain a consistent sleep-wake cycle',
      'Reach out to one trusted person today',
    ],
  },
  {
    id: 'stress',
    icon: '😮‍💨',
    color: 'var(--amber-50)',
    title: 'Stress Management',
    description:
      'Practical tools for managing chronic and acute stress: time management, relaxation techniques, and lifestyle adjustments.',
    tags: ['stress', 'overwhelmed', 'pressure', 'burnout'],
    tips: [
      'Identify your top 3 stressors and what is in your control',
      'Take 5-minute micro-breaks every hour',
      'Physical exercise for 20 min reduces cortisol significantly',
    ],
  },
  {
    id: 'mindfulness',
    icon: '🧘',
    color: 'var(--green-50)',
    title: 'Mindfulness & Meditation',
    description:
      'Guided practices for mindfulness-based stress reduction (MBSR), body scans, loving-kindness meditation, and present-moment awareness.',
    tags: ['mindfulness', 'meditation', 'calm', 'present'],
    tips: [
      'Start with just 5 minutes of mindful breathing daily',
      'Body scan: notice sensations from toes to head without judgement',
      'Mindful eating — taste each bite fully',
    ],
  },
  {
    id: 'sleep',
    icon: '🌙',
    color: 'var(--purple-50)',
    title: 'Sleep Hygiene',
    description:
      'Improve sleep quality with cognitive behavioural therapy for insomnia (CBT-I), sleep restriction therapy, and evidence-based sleep hygiene.',
    tags: ['sleep', 'insomnia', 'tired', 'exhausted'],
    tips: [
      'Keep a consistent sleep schedule — even weekends',
      'No screens 1 hour before bed; try reading instead',
      'Keep your bedroom cool, dark, and quiet',
    ],
  },
  {
    id: 'grief',
    icon: '🫂',
    color: 'var(--coral-50)',
    title: 'Grief & Loss',
    description:
      'Compassionate guidance on navigating grief stages, complicated grief, and finding meaning after loss.',
    tags: ['grief', 'loss', 'death', 'mourning', 'bereavement'],
    tips: [
      'Grief has no timeline — be patient with yourself',
      'Allow yourself to feel without judgment',
      'Honour the person through small rituals or memories',
    ],
  },
];

/**
 * Find resources matching keywords in a user message.
 * @param {string} text
 * @returns {typeof RESOURCES[number][]}
 */
export function findMatchingResources(text) {
  const lower = text.toLowerCase();
  return RESOURCES.filter((r) => r.tags.some((tag) => lower.includes(tag)));
}
