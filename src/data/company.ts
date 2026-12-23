// Centralized editable configuration for Review Growth Partners (RGP).
// Keep missing phone, WhatsApp, address, and social profile URLs empty until verified.

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  designation: string;
  feedback: string;
  rating: number;
  category: string;
  photoUrl?: string;
}

export const COMPANY_CONFIG = {
  name: 'Review Growth Partners',
  shortName: 'RGP',
  tagline: 'Build. Create. Connect. Grow.',
  website: 'https://reviewgrowthpartners.in/',
  email: 'reviewgrowthpartners@gmail.com',
  country: 'India',
  logoUrl: '/assets/aistudio/ChatGPT_Image_Jun_6__2026__01_16_29_PM_89c4e66a.png',
  showreelImage: '/images/concepts/enquiry-website.png',
  // Unconfirmed contact details remain empty and are hidden automatically until provided
  phone: '',
  whatsapp: '',
  address: '',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/reviewgrowthpartners/posts/?viewAsMember=true',
    },
    {
      id: 'threads',
      label: 'Threads',
      url: 'https://www.threads.com/@reviewgrowthpartners',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/share/1EH9e66tDZ/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/reviewgrowthpartners?avpt=MTZ0ZzFwbWltbzZvcw==',
    },
  ] as Array<{ id: string; label: string; url: string }>,
  description:
    'Review Growth Partners is a digital growth and technology company helping businesses build their brand identity, strengthen their online presence, attract potential customers and improve operations through creative marketing and technology solutions.',
};

export const BRAND_COLORS = {
  navy: '#0F172A',
  royal: '#2563EB',
  teal: '#14B8A6',
  white: '#FFFFFF',
  deepBlack: '#07080D',
  darkBg: '#090C14',
  secondaryBg: '#111827',
  darkCard: '#151B2B',
  electricBlue: '#3B82F6',
  brightCyan: '#22D3EE',
  creativePurple: '#7C3AED',
  neonLime: '#CCFF00',
  softGrey: '#94A3B8',
};

export const MARQUEE_ITEMS = [
  'DIGITAL MARKETING',
  'BRANDING',
  'WEB DEVELOPMENT',
  'META ADS',
  'GOOGLE ADS',
  'LOCAL SEO',
  'VIDEO EDITING',
  'SOFTWARE DEVELOPMENT',
  'SOCIAL MEDIA',
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Creative Thinking',
    description: 'Fresh campaign concepts and visual stories shaped around your audience and category.',
    accent: '#CCFF00',
  },
  {
    number: '02',
    title: 'Marketing & Technology',
    description: 'Brand creative, paid acquisition, websites, and custom software built by one coordinated team.',
    accent: '#2563EB',
  },
  {
    number: '03',
    title: 'Tailored Solutions',
    description: 'Strategies scoped to your business model, local market, and current stage of growth.',
    accent: '#14B8A6',
  },
  {
    number: '04',
    title: 'Clear Communication',
    description: 'Straightforward milestones, collaborative reviews, and plain-language updates throughout delivery.',
    accent: '#22D3EE',
  },
  {
    number: '05',
    title: 'Performance-Focused Marketing',
    description: 'Campaign optimization guided by real enquiry quality, conversion tracking, and search visibility.',
    accent: '#7C3AED',
  },
  {
    number: '06',
    title: 'Long-Term Partnership',
    description: 'Ongoing creative, technical, and strategic support designed to evolve alongside your business.',
    accent: '#3B82F6',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    short: 'Understand your business, audience and goals.',
    details:
      'We begin with a focused discovery conversation to audit your existing online presence, target customers, competitors, and primary growth objectives.',
    deliverables: ['Brand & Digital Audit', 'Audience Notes', 'Goal Alignment Brief'],
    clientSupplies: 'Business background, existing links or profiles, and primary goals.',
    approvalGate: 'Shared discovery summary and confirmed project objectives.',
    movesForward: 'Approved brief unlocks strategy planning and scope definition.',
    color: '#3B82F6',
  },
  {
    step: '02',
    title: 'Strategise',
    short: 'Develop a clear project and marketing strategy.',
    details:
      'We translate goals into a practical roadmap covering visual direction, channel mix, site architecture, feature scope, and milestone checkpoints.',
    deliverables: ['Channel / Project Roadmap', 'Wireframes & Sitemap', 'Creative Direction'],
    clientSupplies: 'Feedback on audience priorities, brand preferences, and required pages or channels.',
    approvalGate: 'Signed-off sitemap, scope, or campaign roadmap.',
    movesForward: 'Confirmed direction greenlights design and production.',
    color: '#14B8A6',
  },
  {
    step: '03',
    title: 'Create',
    short: 'Design, develop and produce creative assets.',
    details:
      'Our designers, editors, marketers, and developers craft responsive interfaces, ad creatives, brand kits, reels, and custom workflows with regular check-ins.',
    deliverables: ['UI & Brand Assets', 'Development Builds', 'Video & Copy Production'],
    clientSupplies: 'Approved logos, product photos, raw footage, and factual business details.',
    approvalGate: 'Review of staging build, creative proofs, or draft edits.',
    movesForward: 'Finalised assets proceed to pre-launch checks.',
    color: '#CCFF00',
  },
  {
    step: '04',
    title: 'Launch',
    short: 'Deliver the website, campaign or digital solution.',
    details:
      'Before going live, we verify mobile responsiveness, tracking setup, SEO metadata, form handling, and cross-browser stability for a smooth launch.',
    deliverables: ['Production Deployment', 'Analytics & Tracking Setup', 'Quality Assurance'],
    clientSupplies: 'Required domain, hosting, ad account access, and final go-live sign-off.',
    approvalGate: 'Go-live checklist confirmation and owner approval.',
    movesForward: 'Live asset transitions into monitoring and optimisation.',
    color: '#22D3EE',
  },
  {
    step: '05',
    title: 'Optimise',
    short: 'Review performance and identify improvements.',
    details:
      'We monitor user behavior, lead quality, ad efficiency, and search signals to refine creatives, pages, and targeting based on real evidence.',
    deliverables: ['Performance Reviews', 'Creative Iterations', 'Conversion Refinements'],
    clientSupplies: 'Feedback on enquiry quality and business priorities.',
    approvalGate: 'Agreement on next refinement priorities.',
    movesForward: 'Validated learnings guide iterative updates and scaling.',
    color: '#7C3AED',
  },
  {
    step: '06',
    title: 'Grow',
    short: 'Develop the next stage of business growth.',
    details:
      'With a reliable foundation running, we help you expand into new campaigns, automated lead workflows, fresh content formats, and stronger brand reach.',
    deliverables: ['Scaling Plan', 'Automation Upgrades', 'Ongoing Partnership'],
    clientSupplies: 'New offers, seasonal goals, or expansion plans.',
    approvalGate: 'Next-phase scope review and priority alignment.',
    movesForward: 'Continues through structured monthly or phase-based support.',
    color: '#2563EB',
  },
];

export const INDUSTRIES = [
  { name: 'Education', note: 'Admissions campaigns, websites & achievement showcases', color: '#2563EB', code: 'EDU' },
  { name: 'Healthcare', note: 'Local SEO, trust-first sites & patient enquiry funnels', color: '#14B8A6', code: 'MED' },
  { name: 'Real Estate', note: 'Lead generation ads, microsites & brochure branding', color: '#3B82F6', code: 'EST' },
  { name: 'Retail', note: 'Social media calendars, offer posters & footfall SEO', color: '#CCFF00', code: 'RTL' },
  { name: 'E-Commerce', note: 'Storefronts, product reels & Meta/Google ad funnels', color: '#22D3EE', code: 'ECM' },
  { name: 'Restaurants', note: 'Menu branding, reels editing & local search visibility', color: '#7C3AED', code: 'F&B' },
  { name: 'Travel & Transport', note: 'Corporate profiles, booking sites & digital ads', color: '#14B8A6', code: 'TRV' },
  { name: 'Manufacturing', note: 'Corporate websites, catalogues & B2B enquiry systems', color: '#2563EB', code: 'MFG' },
  { name: 'Technology', note: 'Product launches, UI systems & custom web platforms', color: '#3B82F6', code: 'TCH' },
  { name: 'Professional Services', note: 'Personal branding, LinkedIn presence & CRM setup', color: '#22D3EE', code: 'PRO' },
  { name: 'Startups', note: 'Brand identity, MVP websites & launch campaigns', color: '#CCFF00', code: 'STP' },
  { name: 'Local Businesses', note: 'Google Business Profile, WhatsApp enquiries & ads', color: '#7C3AED', code: 'LOC' },
];

export interface ToolboxItem {
  name: string;
  category: 'Design' | 'Video' | 'Marketing' | 'Development' | 'AI & Automation';
  description: string;
  color: string;
  short: string;
}

export const TOOLBOX_ITEMS: ToolboxItem[] = [
  { name: 'Figma', category: 'Design', short: 'Fg', color: '#7C3AED', description: 'UI/UX wireframes, component libraries, and interactive prototypes.' },
  { name: 'Photoshop', category: 'Design', short: 'Ps', color: '#2563EB', description: 'Ad creative compositing, retouching, and visual campaign artwork.' },
  { name: 'Illustrator', category: 'Design', short: 'Ai', color: '#14B8A6', description: 'Vector logos, brand marks, icons, and print-ready catalogues.' },
  { name: 'Canva', category: 'Design', short: 'Cv', color: '#22D3EE', description: 'Rapid collaborative templates for social calendars and decks.' },
  { name: 'Premiere Pro', category: 'Video', short: 'Pr', color: '#7C3AED', description: 'Commercial video editing, pacing, sound balancing, and Reels cuts.' },
  { name: 'After Effects', category: 'Video', short: 'Ae', color: '#3B82F6', description: 'Motion graphics, kinetic typography, and animated brand bumpers.' },
  { name: 'DaVinci Resolve', category: 'Video', short: 'Dr', color: '#14B8A6', description: 'Color grading, finishing, and high-dynamic-range video delivery.' },
  { name: 'Meta Ads', category: 'Marketing', short: 'Ma', color: '#2563EB', description: 'Facebook & Instagram lead, awareness, and retargeting campaigns.' },
  { name: 'Google Ads', category: 'Marketing', short: 'Ga', color: '#CCFF00', description: 'High-intent search advertising and local enquiry campaigns.' },
  { name: 'Google Analytics', category: 'Marketing', short: 'G4', color: '#22D3EE', description: 'Traffic attribution, event tracking, and conversion measurement.' },
  { name: 'React', category: 'Development', short: 'Re', color: '#22D3EE', description: 'Fast component-driven websites, portals, and interactive web apps.' },
  { name: 'Node.js', category: 'Development', short: 'Nd', color: '#14B8A6', description: 'Reliable backend APIs, enquiry workflows, and CRM integrations.' },
  { name: 'JavaScript', category: 'Development', short: 'JS', color: '#CCFF00', description: 'Interactive animations, responsive logic, and dynamic browser experiences.' },
  { name: 'HTML & CSS', category: 'Development', short: '</>', color: '#3B82F6', description: 'Semantic, accessible, SEO-ready structure and fluid styling.' },
  { name: 'Gemini', category: 'AI & Automation', short: 'Gm', color: '#2563EB', description: 'Creative ideation, visual prototyping, video animation, and workflow automation.' },
  { name: 'ChatGPT', category: 'AI & Automation', short: 'AI', color: '#14B8A6', description: 'Content drafting, research assistance, and structured marketing support.' },
];

// Only populate with real, approved client testimonials.
// When empty, the Testimonials section stays hidden gracefully.
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];

export const HOMEPAGE_FAQS = [
  {
    q: 'What services does Review Growth Partners provide?',
    a: 'We bring together digital marketing, social media management, performance advertising (Meta Ads & Google Ads), branding and graphic design, website development, custom software/CRM development, SEO & Local SEO, and video editing & content creation.',
  },
  {
    q: 'How much does a business website cost?',
    a: 'Every website is scoped around its page count, design complexity, content needs, and interactive features. Share your requirements through our Get a Quote wizard and we will prepare a clear, tailored proposal.',
  },
  {
    q: 'How long does website development take?',
    a: 'Timelines depend on project scope, feedback speed, and whether copywriting, photography, or custom integrations are included. During discovery, we map out a realistic milestone schedule before starting.',
  },
  {
    q: 'Do you manage social media accounts?',
    a: 'Yes. We handle content calendars, post design, Reels editing, captions, publishing consistency, community engagement, and performance reporting across Instagram, Facebook, and LinkedIn.',
  },
  {
    q: 'Can you run Meta Ads and Google Ads?',
    a: 'Yes. We plan, launch, monitor, and optimise lead generation, awareness, search, and retargeting campaigns on Meta (Facebook & Instagram) and Google Ads with proper conversion tracking.',
  },
  {
    q: 'Do you provide custom software development?',
    a: 'Yes. We design and build tailored CRM systems, lead management tools, business owner dashboards, internal portals, and workflow automation fitted to how your team actually operates.',
  },
  {
    q: 'Can you redesign an existing website?',
    a: 'Absolutely. We audit your current site for usability, mobile experience, speed, visual identity, and SEO structure, then redesign and rebuild it without losing what already works.',
  },
  {
    q: 'Do you provide monthly marketing packages?',
    a: 'Yes. Ongoing monthly retainers can combine social media management, ad management, Local SEO, video production, and creative design based on your business priorities.',
  },
  {
    q: 'Can you help a newly started business?',
    a: 'Yes. Many of our workflows are structured specifically for startups, entrepreneurs, and local businesses launching their first brand identity, website, Google Business Profile, and digital campaigns.',
  },
  {
    q: 'How do I request a quotation?',
    a: 'Use our multi-step Get a Quote page or send a message via the Contact Us page. You can also reach us directly at reviewgrowthpartners@gmail.com.',
  },
];

// Disciplines RGP collaborates with. Active vacancy status is not confirmed until owner verification.
export const COLLABORATION_AREAS = [
  {
    title: 'Graphic & Social Media Design',
    type: 'Full-Time / Freelance',
    location: 'Availability pending confirmation',
    summary: 'Bold social media creatives, ad posters, carousels, corporate profiles, and brand kits using Figma, Photoshop, and Illustrator.',
  },
  {
    title: 'Video Editing & Motion Design',
    type: 'Full-Time / Freelance',
    location: 'Availability pending confirmation',
    summary: 'Instagram Reels, promotional brand films, and kinetic typography promos in Premiere Pro, After Effects, or DaVinci Resolve.',
  },
  {
    title: 'Performance Marketing (Meta & Google Ads)',
    type: 'Full-Time / Contract',
    location: 'Availability pending confirmation',
    summary: 'Planning, tracking, and optimising lead generation and search campaigns with clear reporting and creative testing discipline.',
  },
  {
    title: 'Frontend / Full-Stack Web Development',
    type: 'Full-Time / Project-Based',
    location: 'Availability pending confirmation',
    summary: 'Fast, accessible, interactive websites and custom CRM dashboards with React, TypeScript, and Node.js.',
  },
];

// Keep OPEN_ROLES exported empty until active vacancies are explicitly confirmed by the owner.
export const OPEN_ROLES = COLLABORATION_AREAS;
