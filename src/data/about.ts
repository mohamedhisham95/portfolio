// Images
import { hisham } from '@/assets/images';

// Files
import { resume } from '@/assets/files';

const social = {
  linkedin: 'https://www.linkedin.com/in/hisham-hm/',
  github: 'https://github.com/mohamedhisham95',
};

const about = {
  photo: hisham,
  name: 'MOHAMED HISHAM',
  role: 'Software Developer — Frontend & Full-Stack',
  tagline: 'React · Next.js · TypeScript · Full-Stack (Frontend Focused)',
  resume: resume,
  social: social,
  description:
    'Frontend and Full-Stack Developer with 5+ years of experience building web applications for insurance, fintech, stock and crypto analytics, cloud portals, and AI-enabled tools. Focused on React, Next.js, and TypeScript—especially data-heavy dashboards, TradingView charts, Okta SSO login flows, and Stripe/Razorpay payments—with backend experience in GraphQL, Hasura, Nhost, PostgreSQL, and AI-assisted NestJS prototypes.',
};

const contact = {
  email: 'mohamedhishamhaja@gmail.com',
  mobile: '+91 77086 40182',
  address: 'Bengaluru, India',
  social: social,
};

export { about, contact };
