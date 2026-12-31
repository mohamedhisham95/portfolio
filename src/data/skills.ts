export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: 'Core Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux',
      'Zustand',
      'Refine',
      'Tailwind CSS',
      'Ant Design',
      'ShadCN UI',
    ],
  },
  {
    category: 'Full-Stack & Backend',
    items: [
      'NestJS',
      'REST APIs',
      'GraphQL',
      'Hasura',
      'Nhost',
      'PostgreSQL',
      'MongoDB',
      'Express.js',
    ],
  },
  {
    category: 'Integrations & Tools',
    items: [
      'TradingView APIs',
      'CoinGecko API',
      'Okta SSO',
      'Stripe',
      'Razorpay',
      'AI APIs',
      'Git & GitHub',
      'Postman',
    ],
  },
  {
    category: 'Charts & Foundations',
    items: ['Recharts', 'ECharts', 'SQL', 'HTML', 'CSS'],
  },
];
