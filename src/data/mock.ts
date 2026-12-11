import type { Tone } from '../components/Pebble';

export type MatchReasons = { started: string; values: string; context: string };
export type CvSummaryData = { roles: string[]; education: string[]; places: string[] };

export type Match = {
  id: 'daniel' | 'amara' | 'mei';
  name: string;
  age: number;
  initials: string;
  tone: Tone;
  grewUp: string;
  extract: string;          // what Lucía sees before both say yes (anonymous)
  reasons: MatchReasons;    // for Lucía; path, values, context; never a job title
  more: string;             // revealed after both say yes
  intro: string;            // Nemili's warm intro
  recordingConsent: boolean;
};

export const SEEKER = {
  name: 'Lucía',
  age: 29,
  initials: 'L',
  tone: 'orange' as Tone,
  grewUp: 'Grew up in Bogotá',
  extract:
    'I grew up in Bogotá and I’m doing my MBA in Barcelona. I spent five years in consulting. Now I want to build products in climate tech. My CV says “consultant”, and I’m not sure it shows what I can do.',
  more:
    'Lucía spent five years in strategy consulting before her MBA in Barcelona. She wants to move into product work in climate tech. She values impact, learning and staying close to her family.',
  story: {
    start:
      'You grew up in Bogotá. You spent five years in strategy consulting. Then you moved to Barcelona for your MBA, far from your family. Your CV says “consultant”, and you’re not sure it shows everything you learned.',
    goal: 'You want to move into product management in climate tech. You want to build things, not only advise on them.',
    values: 'Impact you can see. Learning new things. Staying close to your family, even from far away.',
    meet: 'Someone who moved from consulting into product, and who also started far from home.',
  },
  reasonsForGuide: {
    started: 'You both began in consulting and moved to a new country for your MBA.',
    values: 'You both care about work that helps the climate, and about learning as you go.',
    context: 'They are far from home and building a network from zero, as you once did.',
  } satisfies MatchReasons,
};

export const MATCHES: Match[] = [
  {
    id: 'daniel',
    name: 'Daniel',
    age: 34,
    initials: 'D',
    tone: 'forest',
    grewUp: 'Grew up in Lima',
    extract:
      'I grew up in Lima and did my MBA in Milan. After it, I moved from consulting into product work. Today I work on products in renewable energy. When I started, I was the only person in my class without a network in Europe.',
    reasons: {
      started: 'You both began in consulting and moved to a new country for your MBA.',
      values: 'You both want work that helps the climate, and you both value learning as you go.',
      context: 'You know what it is like to build a network from zero, far from home. So does this person.',
    },
    more:
      'Daniel moved from consulting into product after his MBA in Milan. Today he leads product at a renewable-energy startup. He remembers being the only person in his class without a network in Europe.',
    intro:
      'Lucía, meet Daniel. Daniel, meet Lucía. You both started in consulting and moved to Europe for your MBA. Lucía is thinking about product work in climate tech. Daniel made a similar move a few years ago. You both know what it is like to start without a network. We hope you enjoy the conversation.',
    recordingConsent: true,
  },
  {
    id: 'amara',
    name: 'Amara',
    age: 31,
    initials: 'A',
    tone: 'cobalt',
    grewUp: 'Grew up in Nairobi',
    extract:
      'I grew up in Nairobi. I did my MBA in a language I was still learning. After it, I left consulting to work on products for clean energy. My family was part of every choice I made.',
    reasons: {
      started: 'You both started in consulting and studied far from home.',
      values: 'Family shapes your choices. It shaped this person’s choices too.',
      context: 'You both chose climate work after an MBA in a new country.',
    },
    more:
      'Amara did her MBA while learning a new language. She moved from consulting into product work at a clean-energy company. She planned her move so she could stay close to her family.',
    intro:
      'Lucía, meet Amara. Amara, meet Lucía. You both started in consulting and studied far from home. Family matters to both of you in every career choice. Amara moved into product work in clean energy, the kind of move Lucía is thinking about. We hope you enjoy the conversation.',
    recordingConsent: false,
  },
  {
    id: 'mei',
    name: 'Mei',
    age: 38,
    initials: 'M',
    tone: 'ochre',
    grewUp: 'Grew up in Kuala Lumpur',
    extract:
      'I grew up in Kuala Lumpur and moved to Europe for my MBA. I spent six years advising companies before I moved into product. It took me two tries to find the right team. Now I build tools that help buildings use less energy.',
    reasons: {
      started: 'You both spent years advising companies before wanting to build things.',
      values: 'You both want to see the impact of your work, not only hear about it.',
      context: 'You both moved to Europe for your MBA and started over in a new market.',
    },
    more:
      'Mei moved from consulting into product after her MBA. Her first product team was not the right fit, and she changed teams after a year. Today she works on energy tools for buildings.',
    intro:
      'Lucía, meet Mei. Mei, meet Lucía. You both spent years advising companies, and you both want to see the impact of your work. Mei moved into product after her MBA, and it took her two tries to find the right team. Lucía is at the start of a similar move. We hope you enjoy the conversation.',
    recordingConsent: true,
  },
];

export const MOCK_CV: CvSummaryData = {
  roles: [
    'Senior strategy consultant, consulting firm in Bogotá, 2022–2024',
    'Strategy consultant, consulting firm in Bogotá, 2019–2022',
  ],
  education: [
    'MBA, business school in Barcelona, 2024–2026',
    'Industrial engineering, university in Bogotá, 2014–2019',
  ],
  places: ['Bogotá, Colombia', 'Barcelona, Spain'],
};

export const MEETING_TIMES = ['Tuesday, 18:00', 'Thursday, 12:30', 'Saturday, 10:00'];
