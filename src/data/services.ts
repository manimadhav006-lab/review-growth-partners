export type ServiceSlug =
  | 'digital-marketing'
  | 'social-media-management'
  | 'performance-marketing'
  | 'branding-graphic-design'
  | 'website-development'
  | 'software-development'
  | 'seo-local-seo'
  | 'video-editing-content-creation';

export interface ServiceItem {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroHeadline: string;
  summary: string;
  problem: string;
  intro: string;
  accent: string;
  deliverables: string[];
  benefits: Array<{ title: string; detail: string }>;
  process: Array<{ step: string; detail: string }>;
  demoType:
    | 'campaign'
    | 'social'
    | 'performance'
    | 'branding'
    | 'web'
    | 'software'
    | 'seo'
    | 'video';
  relatedPortfolioSlugs: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'digital-marketing',
    number: '01',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Coordinated strategy that turns attention into enquiries.',
    heroHeadline: 'Turn Online Visibility Into Consistent Business Growth.',
    summary: 'Strategy, account setup, brand promotion, content planning, and multi-channel campaigns built for real businesses.',
    problem:
      'Many businesses post sporadically, try disconnected promotions, or run ads without a clear funnel — leaving potential customers confused and budgets stretched thin.',
    intro:
      'Review Growth Partners plans and coordinates every layer of your digital marketing presence so your website, social profiles, content, and paid campaigns work as one clear system.',
    accent: '#2563EB',
    deliverables: [
      'Digital marketing strategy',
      'Digital account setup',
      'Online brand promotion',
      'Campaign planning',
      'Content strategy',
      'Digital advertising',
      'Marketing consultation',
    ],
    benefits: [
      { title: 'Unified Brand Voice', detail: 'Consistent messaging across search, social, ads, and your website.' },
      { title: 'Goal-Aligned Channels', detail: 'Focus effort on the platforms your actual buyers use.' },
      { title: 'Clear Reporting', detail: 'Track campaign progress and enquiry trends without confusing jargon.' },
    ],
    process: [
      { step: 'Channel Audit', detail: 'Review existing accounts, messaging gaps, and competitor activity.' },
      { step: 'Strategy Map', detail: 'Define target audience segments, offers, and priority channels.' },
      { step: 'Campaign Rollout', detail: 'Launch creatives, setup tracking, and align landing destinations.' },
      { step: 'Ongoing Review', detail: 'Refine messaging and spend focus based on real enquiry feedback.' },
    ],
    demoType: 'campaign',
    relatedPortfolioSlugs: [],
    faqs: [
      {
        q: 'Can you set up our digital accounts from scratch?',
        a: 'Yes. We help configure Google Business Profiles, Meta Business Manager, social channels, analytics tracking, and campaign foundations cleanly.',
      },
      {
        q: 'Is digital marketing suitable for small or local businesses?',
        a: 'Yes. Starting with clear local positioning, focused messaging, and practical enquiry pathways works well for both emerging and established businesses.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    number: '02',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    tagline: 'Consistent content that keeps your brand memorable.',
    heroHeadline: 'Show Up Every Week With Content People Actually Notice.',
    summary: 'Instagram, Facebook, and LinkedIn management with content calendars, posts, Reels, and community care.',
    problem:
      'Inconsistent posting, generic templates, and unanswered comments quickly make an active business look quiet online right when prospects check your profile.',
    intro:
      'We build structured monthly content calendars combining bold static designs, engaging Reels, helpful educational posts, and responsive community management tailored to your brand personality.',
    accent: '#14B8A6',
    deliverables: [
      'Instagram management',
      'Facebook management',
      'LinkedIn management',
      'Content strategy',
      'Content calendar preparation',
      'Post creation',
      'Reels creation',
      'Community management',
      'Performance reporting',
    ],
    benefits: [
      { title: 'Reliable Consistency', detail: 'No more last-minute scrambling for festive or weekly posts.' },
      { title: 'Scroll-Stopping Design', detail: 'Custom visual systems built around your brand colours and tone.' },
      { title: 'Audience Trust', detail: 'Helpful storytelling that turns profile visitors into warm leads.' },
    ],
    process: [
      { step: 'Content Pillars', detail: 'Select 4–5 repeating themes that educate, inspire, and convert.' },
      { step: 'Calendar Planning', detail: 'Draft topics, formats, captions, and visual briefs ahead of schedule.' },
      { step: 'Design & Edit', detail: 'Produce cohesive posts, carousels, and vertical Reels.' },
      { step: 'Publish & Report', detail: 'Schedule posts, engage comments, and review audience insights.' },
    ],
    demoType: 'social',
    relatedPortfolioSlugs: ['monthly-content-calendar'],
    faqs: [
      {
        q: 'Do you create both static posts and Reels?',
        a: 'Yes. We combine single graphics, informative carousels, and short-form Reels depending on what fits your industry and audience best.',
      },
      {
        q: 'Will we approve content before it goes live?',
        a: 'Yes. Every monthly calendar and creative batch goes through your review so messaging stays accurate.',
      },
    ],
  },
  {
    slug: 'performance-marketing',
    number: '03',
    title: 'Performance Marketing',
    shortTitle: 'Performance Ads',
    tagline: 'Targeted Meta & Google Ads engineered for enquiries.',
    heroHeadline: 'Reach High-Intent Buyers With Tracked Paid Campaigns.',
    summary: 'Meta Ads, Google Ads, lead generation, retargeting, creative testing, and conversion tracking.',
    problem:
      'Boosting posts blindly or launching unoptimized search ads burns ad budget on irrelevant clicks instead of reaching people genuinely ready to enquire.',
    intro:
      'Our performance marketing workflows pair sharp ad creatives with structured audience targeting, retargeting, landing page alignment, and accurate conversion tracking across Meta and Google.',
    accent: '#CCFF00',
    deliverables: [
      'Meta Ads',
      'Facebook Ads',
      'Instagram Ads',
      'Google Ads',
      'Search advertising',
      'Lead generation campaigns',
      'Retargeting campaigns',
      'Campaign optimisation',
      'Conversion tracking',
    ],
    benefits: [
      { title: 'Targeted Reach', detail: 'Show relevant offers to audiences actively searching or matching your buyer profile.' },
      { title: 'Full Tracking Clarity', detail: 'Configure conversion events so decisions are guided by real data.' },
      { title: 'Creative + Data Loop', detail: 'Continuously refresh ad visuals and hooks based on response.' },
    ],
    process: [
      { step: 'Tracking Setup', detail: 'Install pixels, conversion tags, and enquiry attribution checks.' },
      { step: 'Creative & Copy', detail: 'Build distinct ad angles for cold, warm, and retargeting audiences.' },
      { step: 'Launch & Test', detail: 'Test audiences, placements, and offers methodically.' },
      { step: 'Optimise', detail: 'Trim waste and shift focus toward better-performing lead sources.' },
    ],
    demoType: 'performance',
    relatedPortfolioSlugs: ['meta-lead-campaign'],
    faqs: [
      {
        q: 'Do you guarantee a specific number of leads?',
        a: 'No honest agency can guarantee fixed lead volume or ad returns because market demand, pricing, and competition vary. We focus on disciplined testing, tracking, and optimisation.',
      },
      {
        q: 'Is ad spend included in management fees?',
        a: 'Ad spend is paid directly to Meta or Google from your business ad account so you retain full ownership and billing transparency.',
      },
    ],
  },
  {
    slug: 'branding-graphic-design',
    number: '04',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding & Design',
    tagline: 'Distinctive identities that earn instant recognition.',
    heroHeadline: 'Look Unmistakable Everywhere Your Brand Appears.',
    summary: 'Logos, visual identity systems, company profiles, catalogues, brochures, posters, and marketing collateral.',
    problem:
      'Mismatched fonts, dated visuals, and inconsistent layouts make strong businesses feel forgettable next to sharper competitors.',
    intro:
      'We craft memorable brand identities and cohesive print-and-digital collateral — from primary logos and colour systems to polished corporate profiles, product catalogues, and social creatives.',
    accent: '#7C3AED',
    deliverables: [
      'Logo design',
      'Brand identity',
      'Business cards',
      'Company catalogues',
      'Corporate profiles',
      'Advertisement posters',
      'Social media creatives',
      'Brochures',
      'Marketing materials',
    ],
    benefits: [
      { title: 'Instant Recognition', detail: 'Cohesive visual language across digital screens and print materials.' },
      { title: 'Stronger Credibility', detail: 'Professionally structured corporate profiles and catalogues support sales conversations.' },
      { title: 'Flexible Asset Kits', detail: 'Ready-to-use formats built for social, web, presentations, and print.' },
    ],
    process: [
      { step: 'Brand Discovery', detail: 'Clarify personality, positioning, audience expectations, and competitors.' },
      { step: 'Concept Exploration', detail: 'Develop creative directions, type pairings, and colour palettes.' },
      { step: 'System Refinement', detail: 'Finalise logo lockups, guidelines, and supporting brand assets.' },
      { step: 'Collateral Rollout', detail: 'Apply identity across profiles, posters, cards, and digital templates.' },
    ],
    demoType: 'branding',
    relatedPortfolioSlugs: ['brand-identity-system'],
    faqs: [
      {
        q: 'Can you refresh our existing identity without replacing our logo?',
        a: 'Yes. We frequently preserve established logos while modernising typography, layouts, colour usage, corporate profiles, and marketing collateral.',
      },
      {
        q: 'Do you deliver print-ready files?',
        a: 'Yes. Final assets are prepared cleanly for both high-resolution print production and sharp digital display.',
      },
    ],
  },
  {
    slug: 'website-development',
    number: '05',
    title: 'Website Development',
    shortTitle: 'Web Development',
    tagline: 'Fast, responsive websites designed to convert visitors.',
    heroHeadline: 'Websites Built to Impress Visitors and Drive Enquiries.',
    summary: 'Landing pages, business sites, corporate websites, e-commerce stores, UI/UX redesigns, and maintenance.',
    problem:
      'Slow, cluttered, or outdated websites hurt first impressions — especially on mobile screens where most local and social visitors arrive first.',
    intro:
      'We design and engineer custom responsive websites spanning focused landing pages, small business websites, multi-page corporate platforms, and e-commerce storefronts with crisp UI/UX and SEO foundations.',
    accent: '#22D3EE',
    deliverables: [
      'Landing pages',
      'Small business websites',
      'Multi-page corporate websites',
      'E-commerce websites',
      'Responsive UI/UX design',
      'Website redesign',
      'Website maintenance',
    ],
    benefits: [
      { title: 'Mobile-First Craft', detail: 'Sharp layouts, legible typography, and smooth touch controls on every screen size.' },
      { title: 'Built for Speed & SEO', detail: 'Clean semantic structure, metadata, fast assets, and conversion-focused CTAs.' },
      { title: 'Memorable Interactions', detail: 'Optional 3D visuals and purposeful motion that distinguish your brand.' },
    ],
    process: [
      { step: 'Sitemap & UX', detail: 'Plan page hierarchy, content flow, and enquiry touchpoints.' },
      { step: 'Visual Design', detail: 'Create bespoke desktop and mobile layouts matching your brand.' },
      { step: 'Development', detail: 'Build responsive frontend, forms, animations, and integrations.' },
      { step: 'QA & Launch', detail: 'Verify accessibility, speed, forms, SEO tags, and device compatibility.' },
    ],
    demoType: 'web',
    relatedPortfolioSlugs: ['service-business-website', 'ecommerce-experience'],
    faqs: [
      {
        q: 'Which website size is right for my business?',
        a: 'Campaign-focused launches work well with a single landing page, emerging service businesses usually need a concise multi-section small business site, and multi-service organisations benefit from broader corporate structures. Exact page counts are confirmed during discovery.',
      },
      {
        q: 'Will my website work properly on phones?',
        a: 'Yes. Every site we build is tested across desktop monitors, laptops, tablets, and mobile phones down to compact screen widths.',
      },
    ],
  },
  {
    slug: 'software-development',
    number: '06',
    title: 'Software Development',
    shortTitle: 'Software & CRM',
    tagline: 'Custom digital tools built around your real workflow.',
    heroHeadline: 'Replace Scattered Spreadsheets With Smart Business Software.',
    summary: 'CRM systems, lead trackers, owner management dashboards, workflow automation, and internal business tools.',
    problem:
      'Managing enquiries across notebooks, WhatsApp threads, and disconnected spreadsheets causes missed follow-ups and zero visibility for business owners.',
    intro:
      'Review Growth Partners builds practical custom software — CRMs, lead pipelines, management dashboards, and internal tools — tailored cleanly to how your team captures leads, assigns tasks, and serves clients.',
    accent: '#3B82F6',
    deliverables: [
      'CRM systems',
      'Business owner management software',
      'Custom business software',
      'Lead management systems',
      'Business dashboards',
      'Workflow automation',
      'Internal business tools',
    ],
    benefits: [
      { title: 'Zero Missed Follow-Ups', detail: 'Centralise every enquiry, status, owner note, and next action in one place.' },
      { title: 'Built Around You', detail: 'No bloated menus you never touch — only workflows your team genuinely uses.' },
      { title: 'Owner Visibility', detail: 'Clean visual summaries of pipeline movement and team activity.' },
    ],
    process: [
      { step: 'Workflow Mapping', detail: 'Document how enquiries, approvals, and daily tasks currently move.' },
      { step: 'Interface Blueprint', detail: 'Design simple screens for owners, managers, and staff roles.' },
      { step: 'Build & Integrate', detail: 'Develop modules, database layers, validation, and form connections.' },
      { step: 'Train & Support', detail: 'Onboard your team cleanly and refine features as usage grows.' },
    ],
    demoType: 'software',
    relatedPortfolioSlugs: [],
    faqs: [
      {
        q: 'Can our website enquiry form connect directly to a CRM?',
        a: 'Yes. We can connect contact and quotation forms directly into your custom CRM pipeline, notification email, or structured backend store.',
      },
      {
        q: 'Do you build internal tools for non-technical teams?',
        a: 'Yes. Usability is a core priority so business owners and staff can adopt the tool quickly without steep training.',
      },
    ],
  },
  {
    slug: 'seo-local-seo',
    number: '07',
    title: 'SEO & Local SEO',
    shortTitle: 'SEO & Local SEO',
    tagline: 'Help ready-to-buy customers find your business first.',
    heroHeadline: 'Show Up When Local & Online Customers Search for You.',
    summary: 'Website SEO, Google Business Profile optimisation, keyword research, on-page fixes, technical SEO, and content.',
    problem:
      'Even a great website struggles to generate organic enquiries when search engines cannot clearly understand your services, locations, or customer intent.',
    intro:
      'We strengthen both organic website visibility and local map discovery through thoughtful keyword strategy, Google Business Profile optimisation, technical hygiene, structured data, and helpful content.',
    accent: '#14B8A6',
    deliverables: [
      'Website SEO',
      'Local SEO',
      'Google Business Profile optimisation',
      'Keyword research',
      'On-page optimisation',
      'Technical SEO',
      'SEO content writing',
      'Local search visibility',
    ],
    benefits: [
      { title: 'Stronger Local Discovery', detail: 'Optimised Google Business Profile signals help nearby customers find and contact you.' },
      { title: 'Cleaner Site Architecture', detail: 'Clear titles, headings, internal links, and schema improve crawlability.' },
      { title: 'Compounding Visibility', detail: 'Well-structured pages and articles continue attracting searchers over time.' },
    ],
    process: [
      { step: 'SEO Audit', detail: 'Review indexing, speed, metadata, content gaps, and local listing accuracy.' },
      { step: 'Keyword Mapping', detail: 'Match real buyer search terms to relevant service and location pages.' },
      { step: 'On-Page & Local Fixes', detail: 'Optimise copy, structure, schema markup, and Google Business Profile.' },
      { step: 'Content & Tracking', detail: 'Publish helpful articles and monitor organic visibility shifts.' },
    ],
    demoType: 'seo',
    relatedPortfolioSlugs: ['local-search-visibility', 'website-seo-audit'],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Search visibility builds gradually over months depending on competition, site health, and consistency. We avoid exaggerated ranking promises and focus on sustainable fundamentals.',
      },
      {
        q: 'Do you help optimise Google Business Profiles?',
        a: 'Yes. We review categories, descriptions, service lists, visual updates, Q&A clarity, and local NAP consistency using confirmed business details.',
      },
    ],
  },
  {
    slug: 'video-editing-content-creation',
    number: '08',
    title: 'Video Editing & Content Creation',
    shortTitle: 'Video & Content',
    tagline: 'Scroll-stopping Reels, promos, scripts, and motion design.',
    heroHeadline: 'Bring Your Brand Story to Life With Dynamic Video.',
    summary: 'Instagram Reels, promo videos, corporate edits, AI-assisted ads, motion graphics, and persuasive copywriting.',
    problem:
      'Raw phone clips and wall-of-text ads rarely hold attention past the first two seconds on crowded social feeds.',
    intro:
      'We edit high-energy Reels, promotional films, corporate profiles, and AI-enhanced ad concepts — supported by crisp scripting, copywriting, pacing, sound design, and custom motion graphics.',
    accent: '#CCFF00',
    deliverables: [
      'Instagram Reels editing',
      'Promotional videos',
      'Corporate video editing',
      'AI-based advertisement videos',
      'Motion graphics',
      'Scriptwriting',
      'Copywriting',
      'Content writing',
      'Creative advertisements',
    ],
    benefits: [
      { title: 'Stronger Retention', detail: 'Tight pacing, bold captions, and clean visual hooks keep viewers watching.' },
      { title: 'Platform-Ready Cuts', detail: 'Delivered properly in vertical 9:16 for Reels/Shorts and horizontal 16:9 for web/YouTube.' },
      { title: 'Words That Sell', detail: 'Paired scriptwriting and copywriting turn views into action.' },
    ],
    process: [
      { step: 'Script & Hook', detail: 'Outline pacing, opening hook, visual cues, and call to action.' },
      { step: 'Assembly & Motion', detail: 'Cut footage cleanly with kinetic typography, overlays, and transitions.' },
      { step: 'Grade & Sound', detail: 'Balance colour, music, voiceover clarity, and subtle SFX.' },
      { step: 'Final Export', detail: 'Deliver crisp vertical and widescreen masters ready to publish.' },
    ],
    demoType: 'video',
    relatedPortfolioSlugs: ['vertical-reel-storyboard', 'brand-video-timeline'],
    faqs: [
      {
        q: 'Can you help with AI-assisted visual and video concepts?',
        a: 'Yes. We can incorporate AI-assisted ideation, visual prototyping, and motion concepts into our creative workflow alongside human scripting, editing, and brand direction.',
      },
      {
        q: 'Do you write scripts as well as edit videos?',
        a: 'Yes. We can plan hooks, write scripts, refine captions, and edit the final video as one coordinated deliverable.',
      },
    ],
  },
];

export const getServiceBySlug = (slug: string | undefined) =>
  SERVICES.find((s) => s.slug === slug);
