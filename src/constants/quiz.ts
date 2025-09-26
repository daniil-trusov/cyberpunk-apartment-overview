import type { Quiz } from '@/types';

export const QUIZ: Quiz = {
  questions: [
    {
      id: 1,
      question: 'How do you start your day?',
      options: [
        { text: 'Three alarms + ton of coffee', score: 'practicality' },
        { text: 'Today will be different!', score: 'style' },
      ],
    },
    {
      id: 2,
      question: "What's your regular balanced meal?",
      options: [
        { text: 'Instant noodles + energy drink', score: 'solo' },
        { text: 'Salad with synthetic tomatoes', score: 'practicality' },
      ],
    },
    {
      id: 3,
      question: 'Your ideal work setup?',
      options: [
        { text: 'Dual monitors and chair', score: 'practicality' },
        { text: 'One screen, 147 tabs', score: 'solo' },
      ],
    },
    {
      id: 4,
      question: 'How do you relax?',
      options: [
        { text: 'Stare at neon ads', score: 'style' },
        { text: 'Listen to the sound of rain', score: 'solo' },
      ],
    },
    {
      id: 5,
      question: 'Spend time with your friends?',
      options: [
        { text: "I'm alone ;(", score: 'solo' },
        { text: 'Not at my place', score: 'style' },
      ],
    },
    {
      id: 6,
      question: 'Your fashion style?',
      options: [
        { text: 'Rainbow is not colorful enough', score: 'style' },
        { text: 'Anything on sale', score: 'practicality' },
      ],
    },
  ],
  results: {
    practicality:
      "You're a survivor of the neon jungle. Efficiency first, comfort optional. This apartment fits your lifestyle: small, reliable, and perfectly suited for someone who measures value in uptime and quick meals.",
    style:
      'You live to stand out, even if it means sacrificing comfort. Neon, bold choices, and eccentric furniture — this apartment is your stage. Every corner screams character, just like you.',
    solo: 'Independent, introspective, and maybe a little allergic to people. This apartment is perfect: rain on the window, loud ads for sense of company, and a bean bag that never judges. Your solitude has never looked so good.',
  },
};
