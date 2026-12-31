// Images
import {
  h_property_home,
  h_property_home_2,
  h_property_property,
  h_property_property_2,
  h_property_saved_property,
  h_property_profile,
  h_shop_home,
  h_shop_product,
  h_shop_cart,
  h_shop_checkout_adress,
  h_shop_checkout_payment_method,
  h_shop_checkout_place_order,
  h_shop_stripe_payment,
  h_shop_my_order,
  h_shop_my_orders,
  h_shop_change_password,
  h_shop_admin_dashboard,
  h_shop_admin_product_list,
  h_shop_admin_order_list,
  sony_desktop,
  sony_desktop_2,
  sony_desktop_3,
  sony_mobile,
  strike_home,
  strike_advance_decline,
  crypto_lens_dashboard,
  crypto_lens_coin_analysis,
  crypto_lens_coin_comparison,
  agent_xyz_dashboard,
  agent_xyz_coin_analysis,
  agent_xyz_market_insights,
} from '@/assets/images';

export type ProjectTier = 'flagship' | 'experiment';

export type Project = {
  id: string;
  slug: string;
  name: string;
  tier: ProjectTier;
  description: string;
  associated: string;
  projectDomain: string;
  projectDomainKey: string;
  sourceCode: string | null;
  livePreview: string | null;
  stack: string[];
  screenshots: string[];
  problem: string;
  solution: string;
  highlights: string[];
};

const project: Project[] = [
  {
    id: '9',
    slug: 'assistents-ai',
    name: 'Assistents AI — Smart Analytics Engine',
    tier: 'flagship',
    description:
      'A standalone analytics app using a compact ontology. When a user asks a question, the AI reads only the needed business rules to create a structured query, and tested code converts it safely into SQL.',
    associated: 'Ampcome',
    projectDomain: 'React / NestJS',
    projectDomainKey: 'react',
    sourceCode: null,
    livePreview: null,
    stack: ['React', 'NestJS', 'TypeScript', 'AI APIs', 'SQL'],
    screenshots: [],
    problem:
      'Direct-SQL AI prompts were slow and token-heavy, averaging ~200,000 tokens (10–30s) for easy questions and 500,000–600,000 tokens (30–90s) for hard questions.',
    solution:
      'Built an AI-assisted full-stack prototype with a compact ontology that selects only relevant business rule definitions per question, produces structured queries, and compiles them safely to SQL.',
    highlights: [
      'Cut easy query usage to 10,000–15,000 tokens (<6s) and hard queries to 45,000–80,000 tokens (20–40s).',
      'Refined rule selection to send only relevant definitions per question, reducing token usage further.',
      'Validated identical questions across multiple data sources against the existing app, fixing discrepancies before production rollout.',
    ],
  },
  {
    id: '1',
    slug: 'ioga',
    name: 'IOGA — Insurance Admin Platform',
    tier: 'flagship',
    description:
      'Internal insurance platform for Indian Ocean General Assurance (Mauritius) covering quotations, policies, claims, CRM workflows, and master data for motor and non-motor insurance.',
    associated: 'Ampcome',
    projectDomain: 'React',
    projectDomainKey: 'react',
    sourceCode: null,
    livePreview: null,
    stack: [
      'React',
      'TypeScript',
      'Refine',
      'Ant Design',
      'GraphQL',
      'Hasura',
      'Nhost',
    ],
    screenshots: [],
    problem:
      'Motor and non-motor insurance teams needed a unified internal workspace to manage quotations, policies, claims, CRM workflows, and master data.',
    solution:
      'Built master data setup screens, CRM forms, motor quotation flows, and claims features using React, Refine, Ant Design, Hasura, and Nhost.',
    highlights: [
      'Worked onsite in Mauritius for 6 months with business teams to gather requirements and support project completion.',
      'Delivered master data setup, CRM forms, motor quotation flows, and claims processing modules.',
      'Improved usability, speed, and code maintainability through clean components and better data handling.',
    ],
  },
  {
    id: '2',
    slug: 'agent-xyz',
    name: 'Agent XYZ — Crypto Analytics & AI Assistant',
    tier: 'flagship',
    description:
      'Crypto analytics app showing market charts for assets like BTC, ETH, and PEPE along with an AI assistant for crypto questions.',
    associated: 'Ampcome',
    projectDomain: 'Next.js',
    projectDomainKey: 'nextjs',
    sourceCode: null,
    livePreview: null,
    stack: [
      'Next.js',
      'Next.js API Routes',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'ShadCN UI',
      'TradingView APIs',
      'AI APIs',
      'Recharts',
      'ECharts',
    ],
    screenshots: [
      agent_xyz_dashboard,
      agent_xyz_coin_analysis,
      agent_xyz_market_insights,
    ],
    problem:
      'Crypto traders needed near real-time token charts, market analytics, and AI-assisted research inside a single responsive terminal.',
    solution:
      'Built the Next.js frontend connecting Next.js API routes and external crypto analytics APIs, paired with TradingView charts and AI assistant workflows.',
    highlights: [
      'Connected crypto analytics APIs through Next.js API routes and external services.',
      'Processed analytics data to display custom chart overlays using TradingView APIs.',
      'Combined near real-time charts for assets like BTC, ETH, and PEPE with an AI assistant.',
    ],
  },
  {
    id: '3',
    slug: 'sony-cloud-analytics',
    name: 'Sony — Cloud Analytics Platform',
    tier: 'flagship',
    description:
      'Internal cloud portal where users activate GitHub/GitLab access, request AWS/Azure services, manage Okta roles, and view training resources.',
    associated: 'Ampcome',
    projectDomain: 'React',
    projectDomainKey: 'react',
    sourceCode: null,
    livePreview: null,
    stack: ['React', 'Redux', 'JavaScript', 'Okta SSO', 'Bootstrap', 'SASS'],
    screenshots: [sony_desktop, sony_desktop_2, sony_desktop_3, sony_mobile],
    problem:
      'Internal engineering teams needed a single self-service portal to provision developer tools, request cloud services, and manage Okta access roles.',
    solution:
      'Built responsive frontend screens, integrated Okta SSO login, and created reusable UI components for service requests in close collaboration with the Sony backend team.',
    highlights: [
      'Integrated Okta SSO login across the internal cloud portal.',
      'Created reusable UI components covering GitHub/GitLab activation and AWS/Azure requests.',
      'Partnered closely with the Sony backend team to identify bugs, suggest fixes, and refine workflows.',
    ],
  },
  {
    id: '4',
    slug: 'strike-analytics',
    name: 'Strike — Stock Market Analytics',
    tier: 'flagship',
    description:
      'Stock market tool offering data and insights on stocks, options, and futures with strategy builders, screeners, and charts for traders and investors.',
    associated: 'Ampcome',
    projectDomain: 'Next.js',
    projectDomainKey: 'nextjs',
    sourceCode: null,
    livePreview: 'https://web.strike.money/dashboard',
    stack: [
      'Next.js',
      'React',
      'Redux',
      'JavaScript',
      'TradingView APIs',
      'SASS',
      'Razorpay',
    ],
    screenshots: [strike_home, strike_advance_decline],
    problem:
      'Traders needed responsive, data-heavy dashboards for stocks, options, and futures without slow initial rendering or laggy chart sections.',
    solution:
      'Built responsive trading dashboards in Next.js with TradingView charts, custom backend-driven overlays, lazy-loaded heavy sections, and Razorpay billing.',
    highlights: [
      'Integrated TradingView charts with custom indicators powered by backend-driven chart overlays.',
      'Applied lazy loading to heavy dashboard sections for smoother rendering and faster load times.',
      'Supported options strategy builders, screeners, and Razorpay subscription checkout.',
    ],
  },
  {
    id: '6',
    slug: 'crypto-lens',
    name: 'Crypto Lens',
    tier: 'experiment',
    description:
      'Crypto Lens is a personal hobby project built to explore financial APIs and gain deeper insights into the cryptocurrency market. It provides a sleek and interactive dashboard where users can track market trends, analyze coins, compare performance, and visualize data fetched from the CoinGecko API.',
    associated: 'Hobby Project',
    projectDomain: 'Next.js',
    projectDomainKey: 'nextjs',
    sourceCode: 'https://github.com/mohamedhisham95/crypto-lens',
    livePreview: 'https://crypto-lens-h.vercel.app/',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'ShadCN UI',
      'CoinGecko API',
      'Recharts',
      'ECharts',
    ],
    screenshots: [
      crypto_lens_dashboard,
      crypto_lens_coin_analysis,
      crypto_lens_coin_comparison,
    ],
    problem:
      'Exploring financial APIs often stops at raw tables; I wanted a hands-on dashboard to compare coins and visualize market momentum cleanly.',
    solution:
      'Built a Next.js and TypeScript web app backed by the CoinGecko API with side-by-side coin comparisons, trend charts, and reusable shadcn/ui components.',
    highlights: [
      'Live market data integration with the CoinGecko API.',
      'Interactive coin comparison and detailed analysis charts via Recharts and ECharts.',
      'Responsive dashboard deployed on Vercel.',
    ],
  },
  {
    id: '7',
    slug: 'h-property',
    name: 'H Property',
    tier: 'experiment',
    description:
      'Real estate platform allowing users to browse properties for buying or renting, contact owners directly, save favorite listings, and authenticate with Google OAuth. Admins manage listings and monitor views and interactions from a dashboard.',
    associated: 'Udemy Certification',
    projectDomain: 'Next.js',
    projectDomainKey: 'nextjs',
    sourceCode: 'https://github.com/mohamedhisham95/h-property',
    livePreview: 'https://h-property.vercel.app/',
    stack: [
      'Next.js',
      'React',
      'Google OAuth',
      'JavaScript',
      'MongoDB',
      'Tailwind CSS',
      'Vercel',
    ],
    screenshots: [
      h_property_home,
      h_property_home_2,
      h_property_property,
      h_property_property_2,
      h_property_saved_property,
      h_property_profile,
    ],
    problem:
      'Wanted a full-stack Next.js project covering authentication, CRUD management, saved items, and direct user-to-owner messaging.',
    solution:
      'Built a property listing platform with Next.js, MongoDB, Tailwind CSS, and Google OAuth supporting browsing, saving favorites, messaging, and admin management.',
    highlights: [
      'Secure sign-in powered by Google OAuth.',
      'Saved listings, profile management, and owner messaging workflows.',
      'Admin CRUD dashboard for managing listings and monitoring interactions.',
    ],
  },
  {
    id: '8',
    slug: 'h-shop',
    name: 'H Shop',
    tier: 'experiment',
    description:
      'Online shopping application with Stripe payment integration, customer order tracking, and an admin dashboard for managing products, orders, and sales charts.',
    associated: 'Udemy Certification',
    projectDomain: 'React',
    projectDomainKey: 'react',
    sourceCode: 'https://github.com/mohamedhisham95/h-shop-client',
    livePreview: 'https://h-shop.onrender.com',
    stack: [
      'React',
      'Redux',
      'TypeScript',
      'JavaScript',
      'MongoDB',
      'Express.js',
      'Stripe',
      'Bootstrap',
      'SASS',
      'Render',
    ],
    screenshots: [
      h_shop_home,
      h_shop_product,
      h_shop_cart,
      h_shop_checkout_adress,
      h_shop_checkout_payment_method,
      h_shop_checkout_place_order,
      h_shop_stripe_payment,
      h_shop_my_order,
      h_shop_my_orders,
      h_shop_change_password,
      h_shop_admin_dashboard,
      h_shop_admin_product_list,
      h_shop_admin_order_list,
    ],
    problem:
      'Needed an end-to-end e-commerce build covering cart state, multi-step checkout, real payment gateway integration, and admin sales reporting.',
    solution:
      'Built a MERN stack store with React, Redux, Express.js, MongoDB, and Stripe payments, plus an admin dashboard for products, orders, and sales charts.',
    highlights: [
      'Multi-step checkout flow with integrated Stripe payments.',
      'Customer order tracking and profile/password management.',
      'Admin dashboard for product CRUD, order management, and sales stats.',
    ],
  },
];

export { project };
