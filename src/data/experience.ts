// Images
import { software_cubes, ampcome } from '@/assets/images';

export type ExperienceItem = {
  id: number;
  organisation: string;
  designation: {
    role: string;
    period: string;
  };
  location: string;
  icon: string;
  description: string;
  highlights: string[];
};

const experience: ExperienceItem[] = [
  {
    id: 1,
    organisation: 'Ampcome',
    designation: {
      role: 'Software Developer',
      period: 'Oct 2021 - Present',
    },
    location: 'Bengaluru, India',
    icon: ampcome,
    description:
      'Building and maintaining web applications using React, Next.js, TypeScript, and Redux across insurance, crypto analytics, stock market analytics, cloud management, and AI-enabled tools.',
    highlights: [
      'Delivered key insurance modules including quotations, CRM workflows, claims processing, and master data management for Indian Ocean General Assurance (Mauritius).',
      'Worked onsite in Mauritius for 6 months with client stakeholders to gather requirements, resolve issues, and support project delivery.',
      'Integrated Okta SSO login along with Stripe and Razorpay payment gateways, partnering with backend teams to design APIs and business flows.',
      'Built end-to-end, data-driven features backed by GraphQL, Hasura, Nhost, and PostgreSQL.',
      'Improved page speed and rendering smoothness on data-heavy dashboards through lazy loading, refined state management, and rendering fixes.',
    ],
  },
  {
    id: 2,
    organisation: 'Software Cubes',
    designation: {
      role: 'Programmer (.NET Developer)',
      period: 'Jan 2018 - May 2018',
    },
    location: 'Chennai, India',
    icon: software_cubes,
    description:
      'Built responsive web applications using C#, ASP.NET, HTML, CSS, JavaScript, and SQL.',
    highlights: [
      'Developed responsive web pages using C#, ASP.NET, HTML, CSS, JavaScript, and SQL.',
      'Wrote faster database queries and assisted with debugging and performance improvements.',
    ],
  },
];

export { experience };
