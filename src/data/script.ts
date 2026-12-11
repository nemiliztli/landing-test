export type ScriptSession = { title: string; opener: string; samples: string[]; replies: string[] };

export const REPLY_DELAY_MS = 600;
export const SPEAKING_MS = 1200;

// Nemili asks one question at a time, reflects back, and never gives advice.
export const SESSIONS: ScriptSession[] = [
  {
    title: 'Where you want to go',
    opener:
      'Hi, I’m Nemili. I’ll ask you a few questions, one at a time. There are no right answers. What would you like to achieve in the next year or two?',
    samples: [
      'I want to move from consulting into product management, in climate tech.',
      'Someone who made the same move. Ideally someone who also started far from home.',
    ],
    replies: [
      'So you want to build things, not only advise on them. And you want that work to help the climate. Who would you like to meet to think this through?',
      'Someone who made this move, and who knows what it is like to start far from home. Thank you. That’s the end of this session.',
    ],
  },
  {
    title: 'Where you come from',
    opener: 'Let’s talk about where you come from. Where did you grow up, and what brought you to where you are now?',
    samples: [
      'I grew up in Bogotá. I worked in strategy consulting for five years. Then I moved to Barcelona for my MBA.',
      'Being far from my family. And my CV only says “consultant”. I’m not sure it shows what I can do.',
    ],
    replies: [
      'You have already made one big move: a new city and a new way of studying. What was hardest about it?',
      'So you feel your CV shows a job title, but not everything you learned. Thank you for telling me. That’s the end of this session.',
    ],
  },
  {
    title: 'What drives you',
    opener: 'What matters most to you in your work?',
    samples: [
      'Impact I can see. Learning new things. And staying close to my family.',
      'Working with a team on a product that helps people use less energy. And still having time to call home.',
    ],
    replies: [
      'Impact you can see, learning, and family. Picture a good workday a few years from now. What are you doing?',
      'Thank you, Lucía. I understand your story better now. That’s the end of the last session.',
    ],
  },
];

export const UPDATE_SESSION: ScriptSession = {
  title: 'Update your story',
  opener: 'Welcome back. What has changed, or what would you like to add?',
  samples: ['I started a short course on energy markets.'],
  replies: ['Thank you. I’ve added that to your story. You can check it on the “Your story” page.'],
};
