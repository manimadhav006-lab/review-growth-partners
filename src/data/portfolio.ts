import type { ServiceSlug } from './services';

export interface ProjectItem {
  slug: string;
  title: string;
  serviceSlug: ServiceSlug;
  serviceName: string;
  label: 'Concept Project' | 'Demonstration';
  subtitle: string;
  thumbnail: string;
  alt: string;
  accent: string;
  overview: string;
  challenge: string;
  strategy: string;
  scope: string[];
  relatedServiceSlugs: ServiceSlug[];
  designApproach: string;
  deliverables: string[];
  note: string;
  featuredOnHome?: boolean;
  gallery?: Array<{ src: string; alt: string }>;
}

// Original RGP Concept Project / Demonstration visuals stored in public/images/concepts/.
// Zero fabricated clients, results, or statistics.
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  // 01 Social Media Management
  {
    slug: 'monthly-content-calendar',
    title: 'Monthly Content Calendar',
    serviceSlug: 'social-media-management',
    serviceName: 'Social Media Management',
    label: 'Concept Project',
    subtitle: 'Structured weekday publishing rhythm across posts, carousels, Reels, and reviews.',
    thumbnail: '/assets/aistudio/Scadule_board_953f8ae8.jpg',
    alt: 'Monthly Content Calendar schedule board interface showing weekly planning columns and color-coded schedule cards',
    accent: '#14B8A6',
    overview:
      'A demonstration monthly scheduling view illustrating how Instagram, Facebook, and LinkedIn posts, carousels, Reels, and Stories are balanced consistently across each week.',
    challenge:
      'Last-minute posting leads to uneven quality, missed festive moments, and inconsistent brand voice across active social profiles.',
    strategy:
      'Build a repeatable Monday-to-Friday publishing cadence pairing varied visual formats with scheduled review gates before anything goes live.',
    scope: ['Instagram management', 'Facebook management', 'LinkedIn management', 'Content calendar preparation'],
    relatedServiceSlugs: ['social-media-management', 'video-editing-content-creation'],
    designApproach:
      'Scannable grid matrix colour-coded with teal progress indicators to make monthly review simple for business owners.',
    deliverables: [
      '4-week content calendar grid',
      'Format mix (Post, Carousel, Reel, Story)',
      'Caption & hashtag drafting sheet',
      'Pre-publishing approval workflow',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. Sample schedule layout only — no real client accounts shown.',
    featuredOnHome: true,
  },
  // 02 Performance Marketing
  {
    slug: 'meta-lead-campaign',
    title: 'Meta Lead Campaign',
    serviceSlug: 'performance-marketing',
    serviceName: 'Performance Marketing',
    label: 'Concept Project',
    subtitle: 'Paid social lead-generation blueprint linking audience, creative, form, and review.',
    thumbnail:
      '/assets/aistudio/__Meta_Ads_Campaign_Results__With_the_right_targeting__creative__and_optimization__we_achieved_strong_performance_across_our_campaigns___Always_focused_on_better_reach__engagement__and_conversions___Want_better_r_3a628acf.jpg',
    alt: 'Meta Ads Campaign Results illustration showing a Facebook Ads Manager dashboard overview',
    accent: '#2563EB',
    overview:
      'A demonstration workflow outlining how Facebook and Instagram lead generation campaigns align audience targeting, ad creative hooks, instant forms, and quality reviews.',
    challenge:
      'Running boosted posts without structured creative testing or lead-form qualification often brings low-intent clicks instead of useful enquiries.',
    strategy:
      'Map Audience, Creative, Form, and Review steps cleanly before launch so every campaign tracks real enquiry quality and follows disciplined optimisation.',
    scope: ['Meta Ads', 'Facebook Ads', 'Instagram Ads', 'Lead generation campaigns'],
    relatedServiceSlugs: ['performance-marketing', 'digital-marketing'],
    designApproach:
      'Crisp four-column campaign architecture keeping targeting, creative review, and enquiry follow-up visible in one view.',
    deliverables: [
      'Audience targeting structure',
      'Ad copy & creative variation plan',
      'Lead form question blueprint',
      'Campaign review & testing notes',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. No guaranteed lead volumes, costs, or fabricated ad metrics.',
    featuredOnHome: true,
  },
  // 03 Branding & Graphic Design
  {
    slug: 'brand-identity-system',
    title: 'Brand Identity System',
    serviceSlug: 'branding-graphic-design',
    serviceName: 'Branding & Graphic Design',
    label: 'Concept Project',
    subtitle: 'Cohesive colour palette, typography, visual system, and print application concept.',
    thumbnail:
      '/assets/aistudio/INOVA_Brandscape___Modern_Blue_Brand_Identity___Logo_Desig_23b13682.jpg',
    alt: 'INOVA Brandscape blue brand identity system showcasing logo, business cards, typography, color palette, signage, and merchandise',
    gallery: [
      {
        src: '/assets/aistudio/INOVA_Brandscape___Modern_Blue_Brand_Identity___Logo_Desig_23b13682.jpg',
        alt: 'INOVA Brandscape blue brand identity system showcasing logo, business cards, typography, color palette, signage, and merchandise',
      },
      {
        src: '/assets/aistudio/ReTech__fictif__75b36e61.jpg',
        alt: 'ReTech fictitious blue brand identity board featuring logo mark, social profile, app icon, stationery, t-shirt, and color palette',
      },
    ],
    accent: '#0F172A',
    overview:
      'A clean brand identity demonstration showcasing how navy, royal blue, teal, and crisp white tokens unify typography, digital graphics, and print applications.',
    challenge:
      'Businesses using mismatched colours and inconsistent fonts across flyers, slides, and websites struggle to build instant recognition.',
    strategy:
      'Establish a focused core palette, clear typographic hierarchy, and practical visual usage rules ready for both digital and print teams.',
    scope: ['Logo design', 'Brand identity', 'Typography pairing', 'Visual system'],
    relatedServiceSlugs: ['branding-graphic-design', 'website-development'],
    designApproach:
      'Minimal four-swatch palette board paired with structured visual application guidance for immediate legibility.',
    deliverables: [
      'Primary colour palette specification',
      'Typography & spacing direction',
      'Digital & print usage guide',
      'Logo placement overview',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. Original visual identity framework example.',
    featuredOnHome: true,
  },
  // 04 Website Development
  {
    slug: 'service-business-website',
    title: 'Service Business Website',
    serviceSlug: 'website-development',
    serviceName: 'Website Development',
    label: 'Concept Project',
    subtitle: 'Responsive desktop and mobile layout concept built for clear service discovery and enquiries.',
    thumbnail:
      '/assets/aistudio/SaaS_Development_Studio_Website_Design_With_Product_Case_Studies_9ac11a00.jpg',
    alt: 'Patchwork Labs software and SaaS service website layout showing hero section, selected work cards, services, build process, and contact footer',
    accent: '#2563EB',
    overview:
      'A responsive website wireframe demonstration illustrating how service businesses present Home, Services, Process, and Contact paths clearly across desktop and mobile screens.',
    challenge:
      'Cluttered multi-page sites hide key services and bury contact options, causing mobile visitors to leave before making an enquiry.',
    strategy:
      'Structure the layout around clear visual hierarchy, prominent primary actions, scannable service sections, and streamlined mobile navigation.',
    scope: ['Landing pages', 'Small business websites', 'Multi-page corporate websites', 'Responsive UI/UX design'],
    relatedServiceSlugs: ['website-development', 'seo-local-seo'],
    designApproach:
      'Side-by-side desktop and mobile preview demonstrating fluid layout reflow and accessible tap targets.',
    deliverables: [
      'Desktop & mobile page layouts',
      'Navigation & enquiry flow structure',
      'Responsive component blueprint',
      'SEO metadata & speed checklist',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. Wireframe example — no external client site claimed.',
    featuredOnHome: true,
  },
  {
    slug: 'ecommerce-experience',
    title: 'E-commerce Experience',
    serviceSlug: 'website-development',
    serviceName: 'Website Development',
    label: 'Demonstration',
    subtitle: 'Storefront journey preview from Browse and Product through Cart and Checkout.',
    thumbnail: '/assets/aistudio/Modern_eCommerce_UI_Inspiration_Hub_6e4f172d.jpg',
    alt: 'NovaShop e-commerce storefront UI concept featuring category navigation, product deals, shopping cart sidebar, and recommendations',
    accent: '#22D3EE',
    overview:
      'An illustrative e-commerce user-flow concept guiding shoppers smoothly from Browse and Product pages to Cart and Checkout on both desktop and phone.',
    challenge:
      'Shoppers abandon carts quickly when product navigation feels slow or checkout steps differ awkwardly between desktop and mobile.',
    strategy:
      'Design a consistent four-step path — Browse, Product, Cart, Checkout — with clear spacing and focused mobile ergonomics.',
    scope: ['E-commerce websites', 'Responsive UI/UX design', 'Website redesign', 'Website maintenance'],
    relatedServiceSlugs: ['website-development', 'performance-marketing'],
    designApproach:
      'Clean dual-device wireframe comparing widescreen storefront layout with compact vertical phone flow.',
    deliverables: [
      'Collection & browse page concept',
      'Product detail layout structure',
      'Cart & checkout step blueprint',
      'Mobile usability review checklist',
    ],
    note: 'Demonstration storefront concept created by Review Growth Partners. No live store metrics or fabricated sales figures.',
  },

  // 05 SEO & Local SEO
  {
    slug: 'local-search-visibility',
    title: 'Local Search Visibility',
    serviceSlug: 'seo-local-seo',
    serviceName: 'SEO & Local SEO',
    label: 'Concept Project',
    subtitle: 'Local SEO framework coordinating Profile, Listings, Reviews, and Reports.',
    thumbnail: '/assets/aistudio/SEARCHING__NEAR_ME___8e762d5a.jpg',
    alt: 'Local SEO illustration showing a Near Me search bar, map pins on a phone, star review card, and Google Business Profile icon',
    accent: '#14B8A6',
    overview:
      'A Local SEO workflow concept coordinating Google Business Profile setup, listing consistency, genuine customer review prompts, and ongoing visibility reports.',
    challenge:
      'Local businesses often miss nearby search enquiries because business profiles are incomplete or contact details vary across listings.',
    strategy:
      'Maintain accurate core details across Profile, Listings, Reviews, and Reports using structured monthly checks.',
    scope: ['Local SEO', 'Google Business Profile optimisation', 'Local search visibility', 'SEO content writing'],
    relatedServiceSlugs: ['seo-local-seo', 'digital-marketing'],
    designApproach:
      'Straightforward four-pillar roadmap highlighting plan, preparation, and review steps without misleading ranking guarantees.',
    deliverables: [
      'Google Business Profile checklist',
      'Local listing consistency audit',
      'Review request process guide',
      'Monthly visibility summary layout',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. No guaranteed search rankings or fabricated traffic numbers.',
    featuredOnHome: true,
  },
  {
    slug: 'website-seo-audit',
    title: 'Website SEO Audit',
    serviceSlug: 'seo-local-seo',
    serviceName: 'SEO & Local SEO',
    label: 'Demonstration',
    subtitle: 'Technical and on-page audit checklist covering Pages, Metadata, Speed, and Links.',
    thumbnail:
      '/assets/aistudio/SEO_Audit_Pricing_Breakdown__How_Much_Does_an_SEO____93fe8ccf.jpg',
    alt: 'What is an SEO Audit diagram covering Website Analysis, On-Page SEO, Content Evaluation, Technical SEO, Competitor Analysis, and Backlink Analysis',
    accent: '#22D3EE',
    overview:
      'A demonstration website SEO audit structure reviewing page hierarchy, metadata clarity, page loading speed, and internal/external link hygiene.',
    challenge:
      'Good service content often underperforms in search when titles, headings, canonical links, or mobile loading speed are overlooked.',
    strategy:
      'Audit websites systematically across Pages, Metadata, Speed, and Links to produce a prioritised fix list before creating new content.',
    scope: ['Website SEO', 'Keyword research', 'On-page optimisation', 'Technical SEO'],
    relatedServiceSlugs: ['seo-local-seo', 'website-development'],
    designApproach:
      'Clear four-column diagnostic card designed for transparent technical review with non-technical founders.',
    deliverables: [
      'Page structure & heading review',
      'Title, meta & canonical checklist',
      'Core loading & asset notes',
      'Internal link mapping sheet',
    ],
    note: 'Demonstration audit structure created by Review Growth Partners. Illustrates review methodology only.',
  },

  // 06 Video Editing & Content Creation
  {
    slug: 'vertical-reel-storyboard',
    title: 'Vertical Reel Storyboard',
    serviceSlug: 'video-editing-content-creation',
    serviceName: 'Video Editing & Content Creation',
    label: 'Concept Project',
    subtitle: '9:16 Reels pacing blueprint mapping Hook, Scene 1, Scene 2, and Call to Action.',
    thumbnail: '/assets/aistudio/download_ad5c8ae6.jpg',
    alt: 'Master Storyboard featuring 12 timed animated scenes, character reference, outfit details, and color palette for a 15-second vertical reel',
    gallery: [
      {
        src: '/assets/aistudio/download_ad5c8ae6.jpg',
        alt: 'Master Storyboard featuring 12 timed animated scenes, character reference, outfit details, and color palette for a 15-second vertical reel',
      },
      {
        src: '/assets/aistudio/_Gui_n_gr_fico_para_todos___Un_proyecto_de_bronco_studio___Domestika_9dc11127.jpg',
        alt: 'Side-by-side storyboard sketch panels paired with final live-action film frames showing shot framing and pacing',
      },
    ],
    accent: '#2563EB',
    overview:
      'A short-form vertical video storyboard illustrating how high-retention Reels and Shorts are paced across Hook, Scene 1, Scene 2, and CTA frames.',
    challenge:
      'Unstructured raw clips lose social viewers in the first two seconds before the offer or message ever appears.',
    strategy:
      'Plan the opening hook, key story beats, visual overlays, and final call to action inside a crisp four-frame timeline prior to editing.',
    scope: ['Instagram Reels editing', 'Scriptwriting', 'Motion graphics', 'Creative advertisements'],
    relatedServiceSlugs: ['video-editing-content-creation', 'social-media-management'],
    designApproach:
      'Four-frame vertical storyboard paired with dual blue/teal timeline tracks illustrating visual and audio sync.',
    deliverables: [
      '9:16 Reel pacing outline',
      'Opening hook & caption script',
      'Overlay & cut timing guide',
      'CTA end-card layout concept',
    ],
    note: 'Concept Project demonstration created by Review Growth Partners. Storyboard illustration only — no client video claimed.',
    featuredOnHome: true,
  },
  {
    slug: 'brand-video-timeline',
    title: 'Brand Video Timeline',
    serviceSlug: 'video-editing-content-creation',
    serviceName: 'Video Editing & Content Creation',
    label: 'Demonstration',
    subtitle: 'Widescreen promo edit structure sequencing Intro, Story, Proof, and CTA tracks.',
    thumbnail: '/assets/aistudio/Cinepacks_Contest_3ca61711.jpg',
    alt: 'Multi-track Adobe Premiere Pro video editing timeline with layered video, effect, and audio tracks',
    gallery: [
      {
        src: '/assets/aistudio/Cinepacks_Contest_3ca61711.jpg',
        alt: 'Multi-track Adobe Premiere Pro video editing timeline with layered video, effect, and audio tracks',
      },
      {
        src: '/assets/aistudio/Dream_Bound__Trailer_Releasing_Tomorrow__Expecting_Your_Support___Thank_You__ec3b11ed.jpg',
        alt: 'DaVinci Resolve trailer editing timeline displaying media pool clips, preview monitor, mixer, and layered video and audio tracks',
      },
    ],
    accent: '#14B8A6',
    overview:
      'A widescreen video editing timeline demonstration structuring corporate and promotional brand videos through Intro, Story, Proof, and Call to Action.',
    challenge:
      'Long, unfocused brand videos lose busy viewers before communicating what the business offers or how to get in touch.',
    strategy:
      'Map clear narrative beats and synced motion-graphics tracks so every second builds clarity toward the closing prompt.',
    scope: ['Promotional videos', 'Corporate video editing', 'AI-based advertisement videos', 'Copywriting & content writing'],
    relatedServiceSlugs: ['video-editing-content-creation', 'branding-graphic-design'],
    designApproach:
      'Clean multi-track timeline schematic showing Intro, Story, Proof, and CTA sequencing at a glance.',
    deliverables: [
      'Narrative beat sheet & script',
      'Motion-graphics & lower-third plan',
      'Sound & pacing sequence notes',
      'Widescreen & cutdown export spec',
    ],
    note: 'Demonstration timeline created by Review Growth Partners. Illustrates editing structure only.',
  },
];

export const FEATURED_HOME_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);

export const getProjectBySlug = (slug: string | undefined) =>
  PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
