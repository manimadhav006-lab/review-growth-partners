export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  accent: string;
  relatedServiceSlug: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'digital-marketing-helps-small-businesses-grow',
    title: 'How Digital Marketing Helps Small Businesses Grow',
    category: 'Digital Marketing',
    readTime: '5 min read',
    publishedDate: 'March 2026',
    excerpt:
      'A practical look at how local and growing businesses turn search, social content, and targeted ads into consistent customer enquiries.',
    accent: '#2563EB',
    relatedServiceSlug: 'digital-marketing',
    sections: [
      {
        heading: 'Start Where Your Customers Already Look',
        paragraphs: [
          'Before contacting a business today, most customers check Google search results, skim a website, or browse recent social media posts. Digital marketing gives smaller businesses the ability to show up clearly in those exact moments without needing enterprise-sized print or billboard budgets.',
          'Rather than trying to be everywhere at once, successful teams pick two or three channels that match how their customers discover and trust their category.',
        ],
      },
      {
        heading: 'Connect Content, Ads, and Enquiry Paths',
        paragraphs: [
          'Visibility only pays off when visitors have a straightforward next step. Pairing helpful social posts or search ads with a clear, mobile-friendly enquiry form or booking link reduces friction and improves the quality of conversations your sales team receives.',
        ],
      },
      {
        heading: 'Measure What Actually Matters',
        paragraphs: [
          'Likes and impressions help gauge awareness, while phone enquiries, form submissions, and booked consultations tell you what moves revenue. Reviewing those signals monthly lets you refine messaging, creative formats, and ad focus over time.',
          'Illustrative example: A local clinic pairing an updated Google Business Profile with one dedicated appointment landing page can measure enquiry form submissions separately from social engagement.',
        ],
      },
    ],
  },
  {
    slug: 'why-every-business-needs-a-professional-website',
    title: 'Why Every Business Needs a Professional Website',
    category: 'Website Development',
    readTime: '4 min read',
    publishedDate: 'March 2026',
    excerpt:
      'Social media profiles build awareness, but your website is the home base you own — shaping trust, clarity, and search discoverability.',
    accent: '#14B8A6',
    relatedServiceSlug: 'website-development',
    sections: [
      {
        heading: 'First Impressions Happen on Mobile First',
        paragraphs: [
          'When someone discovers you on Instagram, receives a forwarded link, or searches your name on Google, your website acts as your digital storefront. Clear typography, crisp structure, and fast mobile loading immediately signal professionalism.',
        ],
      },
      {
        heading: 'Full Control Over Your Story and Enquiries',
        paragraphs: [
          'Social platforms change algorithms regularly, while a well-structured website stays completely under your control. You decide how services are explained, how case studies are presented, and how effortlessly visitors can request a quote.',
        ],
      },
      {
        heading: 'Built to Support Ads and SEO',
        paragraphs: [
          'Paid campaigns and organic search both perform better when they land on dedicated, fast pages answering specific customer questions rather than a generic homepage with buried contact details.',
        ],
      },
    ],
  },
  {
    slug: 'meta-ads-vs-google-ads',
    title: 'Meta Ads vs Google Ads: Choosing the Right Channel',
    category: 'Performance Marketing',
    readTime: '6 min read',
    publishedDate: 'February 2026',
    excerpt:
      'Understand the practical difference between capturing active search demand on Google and sparking discovery across Instagram and Facebook.',
    accent: '#CCFF00',
    relatedServiceSlug: 'performance-marketing',
    sections: [
      {
        heading: 'Google Ads Capture Active Intent',
        paragraphs: [
          'Search ads shine when people already know what they need and type queries such as a specific service near their city. Because intent is high, clear landing pages and tightly matched keywords make Google Ads particularly effective for service enquiries.',
        ],
      },
      {
        heading: 'Meta Ads Spark Visual Discovery',
        paragraphs: [
          'Instagram and Facebook excel at introducing visual brands, offers, courses, events, and products to people who match your audience profile — even if they were not searching that exact day. Strong creative hooks and retargeting play the biggest role here.',
        ],
      },
      {
        heading: 'How They Work Together',
        paragraphs: [
          'Many growing businesses combine both: Google captures urgent demand while Meta introduces the brand with Reels and carousels and retargets website visitors who need a second reminder before enquiring.',
          'Illustrative example: An education institute can run Google Search ads for active admission queries while running Instagram Reels to share campus highlights and remind past site visitors of enquiry dates.',
        ],
      },
    ],
  },
  {
    slug: 'how-local-seo-helps-customers-find-your-business',
    title: 'How Local SEO Helps Customers Find Your Business',
    category: 'SEO & Local SEO',
    readTime: '5 min read',
    publishedDate: 'February 2026',
    excerpt:
      'Practical steps to strengthen your Google Business Profile, local service pages, and search visibility for nearby buyers.',
    accent: '#22D3EE',
    relatedServiceSlug: 'seo-local-seo',
    sections: [
      {
        heading: 'Keep Your Google Business Profile Complete',
        paragraphs: [
          'Accurate business categories, confirmed contact details, clear service descriptions, authentic photos, and timely responses to customer questions help nearby searchers pick you with confidence.',
        ],
      },
      {
        heading: 'Build Dedicated Service Clarity on Your Site',
        paragraphs: [
          'Search engines understand what you offer best when each major service has its own readable page with clear headings, real answers to common questions, and natural internal links.',
        ],
      },
      {
        heading: 'Consistency Builds Long-Term Trust',
        paragraphs: [
          'Local SEO is not a one-day trick. Maintaining consistent details across listings, publishing useful local updates, and collecting genuine customer reviews over time steadily improves visibility.',
        ],
      },
    ],
  },
  {
    slug: 'role-of-branding-in-business-growth',
    title: 'The Role of Branding in Business Growth',
    category: 'Branding',
    readTime: '5 min read',
    publishedDate: 'January 2026',
    excerpt:
      'Branding goes far beyond a logo. Learn how cohesive visuals, tone, and collateral help businesses stand out and earn faster trust.',
    accent: '#7C3AED',
    relatedServiceSlug: 'branding-graphic-design',
    sections: [
      {
        heading: 'More Than Just a Logo Mark',
        paragraphs: [
          'Your brand is the complete impression people carry after viewing your website, Instagram grid, corporate profile, brochure, or quotation document. Consistency across colours, typography, and tone makes your business feel organised and dependable.',
        ],
      },
      {
        heading: 'Standing Out in Crowded Categories',
        paragraphs: [
          'When several businesses offer similar pricing and services, memorable branding often breaks the tie. A confident, original identity helps prospects recognise your posts immediately without even checking the account handle.',
        ],
      },
    ],
  },
  {
    slug: 'how-crm-software-helps-manage-business-leads',
    title: 'How CRM Software Helps Manage Business Leads',
    category: 'Software Development',
    readTime: '5 min read',
    publishedDate: 'January 2026',
    excerpt:
      'Stop losing warm enquiries in scattered messages. A tailored CRM gives teams clear ownership, follow-up timing, and owner visibility.',
    accent: '#3B82F6',
    relatedServiceSlug: 'software-development',
    sections: [
      {
        heading: 'The Hidden Cost of Scattered Follow-Ups',
        paragraphs: [
          'Generating enquiries takes effort and budget. When leads sit inside personal chats or unshared spreadsheets, follow-ups slip and business owners lose track of which marketing channels actually produced paying customers.',
        ],
      },
      {
        heading: 'Simpler Workflows Win Adoption',
        paragraphs: [
          'Custom CRM workspaces designed around your exact lead stages — New, Contacted, Proposal Sent, Won, Follow Up Later — are far easier for growing teams to adopt daily than overly complex enterprise software.',
        ],
      },
    ],
  },
  {
    slug: 'how-ai-can-support-digital-marketing',
    title: 'How AI Can Support Digital Marketing Workflows',
    category: 'AI & Automation',
    readTime: '4 min read',
    publishedDate: 'December 2025',
    excerpt:
      'Use AI tools thoughtfully to speed up creative prototyping, storyboard concepts, and research while keeping human strategy in control.',
    accent: '#2563EB',
    relatedServiceSlug: 'video-editing-content-creation',
    sections: [
      {
        heading: 'Faster Concept Prototyping',
        paragraphs: [
          'Modern visual and video generation tools allow creative teams to test moodboards, ad visual directions, and short motion concepts rapidly before committing full production time.',
        ],
      },
      {
        heading: 'Human Taste and Strategy Still Lead',
        paragraphs: [
          'Tools accelerate execution, yet brand positioning, factual accuracy, cultural nuance, and genuine customer empathy always require thoughtful human creative direction and review.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-a-social-media-content-calendar',
    title: 'How to Plan a Social Media Content Calendar',
    category: 'Social Media',
    readTime: '5 min read',
    publishedDate: 'December 2025',
    excerpt:
      'A repeatable monthly framework that balances educational posts, proof of work, Reels, and direct enquiry calls to action.',
    accent: '#14B8A6',
    relatedServiceSlug: 'social-media-management',
    sections: [
      {
        heading: 'Organise Around Four Practical Pillars',
        paragraphs: [
          'Rotate cleanly between Educational tips, Showcase/Process previews, Brand Personality moments, and Direct Offer/Enquiry posts. This keeps feeds engaging instead of turning every post into a hard sales pitch.',
        ],
      },
      {
        heading: 'Batch Creation Saves Time and Quality',
        paragraphs: [
          'Planning topics, captions, visuals, and Reels two to four weeks ahead keeps your brand voice consistent and frees your team to focus on engaging real comments and enquiries as they arrive.',
        ],
      },
    ],
  },
];

export const getArticleBySlug = (slug: string | undefined) =>
  BLOG_ARTICLES.find((a) => a.slug === slug);
