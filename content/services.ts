/**
 * Complete VENQOR Studios service catalogue (Groups A–F and 10 dedicated service pages).
 * Single source of truth for /services, /services/[slug], Nav, Footer, and sitemap.
 */

export type ProcessStep = {
  n: string;
  title: string;
  text: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type AutomationSystem = {
  title: string;
  flow: string[];
  summary: string;
};

export type ServicePageData = {
  slug: string;
  group: "A" | "B" | "C" | "D" | "E" | "F";
  groupLabel: string;
  navLabel: string;
  h1: string;
  heroIntro: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  whatWeDo: string[];
  whoThisIsFor: string[];
  howWeWork: ProcessStep[];
  systems?: AutomationSystem[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
};

export type ServiceGroupSummary = {
  id: "A" | "B" | "C" | "D" | "E" | "F";
  code: string;
  title: string;
  description: string;
  highlights: string[];
  primarySlug: string;
  links: { label: string; slug: string }[];
  image: string;
};

const A = "/assets";

const DEV_PROCESS: ProcessStep[] = [
  {
    n: "[001]",
    title: "Discover",
    text: "Our strategy and leadership team clarifies your business goals, target audience, and technical scope before writing any code.",
  },
  {
    n: "[002]",
    title: "Define",
    text: "We turn goals into an actionable engineering roadmap, technical architecture, and milestones with documented scope and QA standards.",
  },
  {
    n: "[003]",
    title: "Design",
    text: "We lock a modular design system — layout, typography, UI components, and interactions built for clarity, speed, and conversion.",
  },
  {
    n: "[004]",
    title: "Build & Test",
    text: "Our developer team writes clean, modular code while our QA testing team runs multi-device verification, security checks, and performance audits.",
  },
  {
    n: "[005]",
    title: "Launch",
    text: "Our deployment team manages hosting configuration, Core Web Vitals optimization, tracking, and security headers with live launch support.",
  },
  {
    n: "[006]",
    title: "Maintain & Grow",
    text: "Our dedicated maintenance team handles uptime monitoring, updates, and patches while our marketing team supports ongoing growth.",
  },
];

const GROWTH_PROCESS: ProcessStep[] = [
  {
    n: "[001]",
    title: "Research",
    text: "We audit your market, competitors, audience behaviour, and current digital channels to identify high-leverage opportunities.",
  },
  {
    n: "[002]",
    title: "Strategy",
    text: "We define positioning, content pillars, channel architecture, and technical or campaign roadmaps aligned with business goals.",
  },
  {
    n: "[003]",
    title: "Production",
    text: "Our creative, marketing, and automation teams produce assets, build workflows, configure campaigns, or optimize pages.",
  },
  {
    n: "[004]",
    title: "Approval",
    text: "Every creative asset, copy set, campaign structure, and automation rule goes through clear human review and sign-off before release.",
  },
  {
    n: "[005]",
    title: "Publish & Deploy",
    text: "We launch campaigns, publish scheduled content, or deploy automated systems with clean tracking and QA verification.",
  },
  {
    n: "[006]",
    title: "Report & Improve",
    text: "We track real performance signals, deliver clear reporting, and continuously refine creative, targeting, and workflows.",
  },
];

export const SERVICE_GROUPS: ServiceGroupSummary[] = [
  {
    id: "A",
    code: "GROUP A",
    title: "Website Development",
    description:
      "Premium 3D and interactive websites, static and dynamic platforms, e-commerce stores, SaaS applications, dashboards, and full backend deployment with technical SEO foundations.",
    highlights: [
      "3D & Interactive Websites",
      "Static, Dynamic & Corporate Sites",
      "E-Commerce, SaaS & Admin Dashboards",
      "Backend, APIs, Payments & Maintenance",
    ],
    primarySlug: "website-development",
    links: [{ label: "Website Development", slug: "website-development" }],
    image: `${A}/services/3d-interactive.svg`,
  },
  {
    id: "B",
    code: "GROUP B",
    title: "Mobile Application Development",
    description:
      "Android, iOS, and cross-platform mobile applications engineered for businesses, customers, and internal operations — complete with backend APIs, store deployment, and care.",
    highlights: [
      "Android, iOS & Cross-Platform Apps",
      "Customer-Facing & Business Apps",
      "Admin Apps, APIs & Backend Systems",
      "App Store & Play Store Deployment",
    ],
    primarySlug: "mobile-app-development",
    links: [{ label: "Mobile App Development", slug: "mobile-app-development" }],
    image: `${A}/services/app-development.svg`,
  },
  {
    id: "C",
    code: "GROUP C",
    title: "Creative Production — Video, Motion & Animation",
    description:
      "High-retention video editing and bespoke motion design for brands and creators: Reels, YouTube, podcasts, documentaries, 2D/3D animation, explainers, and ad creatives.",
    highlights: [
      "Reels, YouTube & Educational Editing",
      "Podcast & Documentary-Style Editing",
      "Motion Graphics, 2D & 3D Animation",
      "Explainer Videos & Ad Creatives",
    ],
    primarySlug: "video-editing",
    links: [
      { label: "Video Editing", slug: "video-editing" },
      { label: "Motion Graphics & Animation", slug: "motion-graphics-animation" },
    ],
    image: `${A}/services/motion-3d.jpg`,
  },
  {
    id: "D",
    code: "GROUP D",
    title: "AI Product Photography & Commercial Videos",
    description:
      "Photorealistic product photography, lifestyle imagery, and cinematic AI-generated product commercials built to look like studio-grade commercial production.",
    highlights: [
      "Photorealistic Product Photography",
      "Lifestyle Product Imagery",
      "Cinematic Product Commercials",
      "Product Launch & Social Ad Creatives",
    ],
    primarySlug: "ai-product-photography",
    links: [{ label: "AI Product Photography", slug: "ai-product-photography" }],
    image: `${A}/services/content-art.jpg`,
  },
  {
    id: "E",
    code: "GROUP E",
    title: "Digital Marketing, SEO & Performance",
    description:
      "Full-funnel digital growth: website, local, technical, and social media SEO, Instagram and social account management, content strategy, and Meta Ads lead generation.",
    highlights: [
      "Digital Marketing & Brand Positioning",
      "Website, Local, Technical & Social SEO",
      "Social Media & Instagram Management",
      "Meta, Facebook & Instagram Ads",
    ],
    primarySlug: "digital-marketing",
    links: [
      { label: "Digital Marketing", slug: "digital-marketing" },
      { label: "SEO Services", slug: "seo" },
      { label: "Social Media Management", slug: "social-media-management" },
      { label: "Meta Ads", slug: "meta-ads" },
    ],
    image: `${A}/services/brand-strategy.jpg`,
  },
  {
    id: "F",
    code: "GROUP F",
    title: "AI & Business Automation",
    description:
      "Custom AI agents and end-to-end workflow automation for content publishing, video pipelines, competitor research, customer inquiry capture, CRM sync, and reporting.",
    highlights: [
      "Automated Content & Video Pipelines",
      "Competitor Monitoring & Research",
      "Lead Capture & CRM Inquiry Systems",
      "Custom AI Agents & Reporting",
    ],
    primarySlug: "ai-automation",
    links: [{ label: "AI & Business Automation", slug: "ai-automation" }],
    image: `${A}/services/launch-care.svg`,
  },
];

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "website-development",
    group: "A",
    groupLabel: "Group A — Website Development",
    navLabel: "Website Development",
    h1: "Website Development for Businesses, Brands & Startups",
    heroIntro:
      "We engineer high-performance websites and web platforms — from immersive 3D experiences and corporate sites to e-commerce stores, SaaS products, and custom dashboards. Every build is delivered by our developer and QA testing teams with clean backend architecture, Core Web Vitals performance, deployment, ongoing maintenance, and technical SEO foundations so your site ranks on Google and AI search.",
    metaTitle: "Website Development Services | VENQOR Studios",
    metaDescription:
      "Custom 3D websites, static & dynamic sites, e-commerce platforms, SaaS web apps, dashboards, APIs, and maintenance built by VENQOR Studios.",
    image: `${A}/services/web-development.jpg`,
    imageAlt: "VENQOR Studios website development engineering",
    whatWeDo: [
      "Premium 3D websites & interactive WebGL experiences",
      "Static websites & dynamic websites",
      "E-commerce platforms & payment gateway integration",
      "Corporate websites, portfolio websites & landing pages",
      "SaaS platforms & custom web applications",
      "Admin dashboards & business management dashboards",
      "API integrations, backend development & database integration",
      "Complete deployment, hosting configuration & website maintenance",
      "Performance optimisation & technical SEO foundations",
    ],
    whoThisIsFor: [
      "Growing businesses replacing slow or outdated websites with modern, conversion-focused platforms",
      "Founders launching SaaS products, custom web applications, or internal management dashboards",
      "D2C and retail brands needing fast, reliable e-commerce stores with secure checkout and inventory flows",
      "Creators, executives, and studios requiring distinctive 3D or portfolio websites",
    ],
    howWeWork: DEV_PROCESS,
    faqs: [
      {
        q: "What types of websites and web applications do you build?",
        a: "We build 3D and interactive websites, static and dynamic websites, corporate sites, portfolio websites, landing pages, e-commerce platforms, SaaS platforms, custom web applications, and admin or business management dashboards.",
      },
      {
        q: "Do you handle backend, databases, APIs, and payment gateways?",
        a: "Yes. Our developer team handles backend development, database integration, third-party API integrations, and payment gateway integration as part of complete end-to-end delivery.",
      },
      {
        q: "Do you take care of hosting, deployment, and post-launch maintenance?",
        a: "Yes. We manage complete deployment, hosting configuration, performance optimisation, security updates, and ongoing website maintenance after launch.",
      },
      {
        q: "Are your websites built with technical SEO foundations?",
        a: "Every website includes clean semantic HTML, fast Core Web Vitals, structured data, and technical SEO foundations so search engines and AI search systems can read and index your pages cleanly.",
      },
      {
        q: "How is pricing determined for a website project?",
        a: "Scope and pricing are confirmed after a discovery call. We provide a clear milestone-based proposal covering engineering, QA testing, deployment, and optional ongoing maintenance.",
      },
    ],
    relatedSlugs: ["mobile-app-development", "seo", "ai-automation", "digital-marketing"],
  },
  {
    slug: "mobile-app-development",
    group: "B",
    groupLabel: "Group B — Mobile Application Development",
    navLabel: "Mobile App Development",
    h1: "Mobile App Development for iOS, Android & Cross-Platform",
    heroIntro:
      "We design, engineer, test, and deploy mobile applications for Android, iOS, and cross-platform environments. Whether you need a customer-facing product, a business operations app, or an admin companion with custom APIs, our team supports you through store launch and maintenance.",
    metaTitle: "Mobile App Development Services | VENQOR Studios",
    metaDescription:
      "Android, iOS, and cross-platform mobile apps, business & admin apps, API backends, store deployment, and maintenance by VENQOR Studios.",
    image: `${A}/services/app-development.svg`,
    imageAlt: "VENQOR Studios mobile application development",
    whatWeDo: [
      "Android apps",
      "iOS apps",
      "Cross-platform apps (Flutter & modern mobile stacks)",
      "Business apps & internal workflow apps",
      "Customer-facing mobile apps",
      "Admin apps & companion management tools",
      "Backend integrations & custom API development",
      "App Store & Google Play deployment",
      "Ongoing app maintenance & updates",
    ],
    whoThisIsFor: [
      "Startups launching customer-facing iOS, Android, or cross-platform mobile products",
      "Businesses equipping field staff, operations teams, or managers with dedicated mobile and admin apps",
      "Existing web platform owners extending their service to mobile with unified backend APIs",
    ],
    howWeWork: DEV_PROCESS,
    faqs: [
      {
        q: "Do you build for both iOS and Android?",
        a: "Yes. We build native iOS apps, Android apps, and cross-platform apps depending on your product requirements, performance needs, and roadmap.",
      },
      {
        q: "Can you build the backend and APIs for our mobile app?",
        a: "Yes. Our team handles backend integrations, database architecture, and custom API development so your mobile app, web dashboard, and admin tools stay in sync.",
      },
      {
        q: "Do you handle App Store and Play Store submission?",
        a: "Yes. We prepare store builds, manage deployment requirements, and support your release through review and launch.",
      },
      {
        q: "How do you price mobile app development?",
        a: "Every app is scoped after discovery. Once features, platforms, and backend integrations are defined, we share a transparent milestone proposal.",
      },
    ],
    relatedSlugs: ["website-development", "ai-automation", "digital-marketing"],
  },
  {
    slug: "video-editing",
    group: "C",
    groupLabel: "Group C — Creative Production",
    navLabel: "Video Editing",
    h1: "Video Editing for Creators, Brands & Educational Channels",
    heroIntro:
      "We turn raw footage into crisp, high-retention video assets built for modern feeds and long-form platforms. From fast-paced Instagram Reels and podcast episodes to YouTube, educational, and documentary-style edits, our creative team pairs storytelling with AI-assisted production speed.",
    metaTitle: "Video Editing Services | VENQOR Studios",
    metaDescription:
      "Instagram Reels, YouTube, educational, podcast, documentary-style editing, promotional videos, and AI-assisted video production by VENQOR Studios.",
    image: `${A}/services/content-art.jpg`,
    imageAlt: "VENQOR Studios video editing and creative production",
    whatWeDo: [
      "Instagram Reels editing",
      "YouTube video editing",
      "Educational video editing",
      "Documentary-style editing",
      "Podcast editing (long-form & short-form clips)",
      "Product promotional videos",
      "AI-assisted video production workflows",
    ],
    whoThisIsFor: [
      "Founders, educators, and creators scaling consistent YouTube, podcast, and Reels publishing",
      "Brands running product launches and social campaigns that need polished promotional edits",
      "Media and coaching businesses needing structured, engaging educational and documentary-style videos",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "What formats of video editing do you offer?",
        a: "We edit short-form vertical content like Instagram Reels, long-form YouTube videos, educational modules, podcast episodes, documentary-style stories, and product promotional videos.",
      },
      {
        q: "Can you combine video editing with motion graphics?",
        a: "Yes. We integrate titles, callouts, 2D/3D motion elements, and visual pacing directly into edits, or pair editing with our dedicated Motion Graphics & Animation service.",
      },
      {
        q: "What does AI-assisted video production mean?",
        a: "We use AI-assisted workflows where appropriate to speed up rough assembly, visual enhancement, and repetitive formatting while keeping human creative direction and editorial quality control at the center.",
      },
      {
        q: "How is video editing scoped and priced?",
        a: "Scope is confirmed after discovery based on video volume, length, and complexity. We share a clear proposal once we review your content goals.",
      },
    ],
    relatedSlugs: ["motion-graphics-animation", "ai-product-photography", "social-media-management", "meta-ads"],
  },
  {
    slug: "motion-graphics-animation",
    group: "C",
    groupLabel: "Group C — Creative Production",
    navLabel: "Motion Graphics & Animation",
    h1: "Motion Graphics, 2D & 3D Animation for Brands & Products",
    heroIntro:
      "We create custom motion graphics, 2D animation, 3D animation, and explainer videos that simplify complex ideas and elevate brand perception. Built for product launches, websites, social feeds, and paid advertisement creatives.",
    metaTitle: "Motion Graphics & 2D/3D Animation | VENQOR Studios",
    metaDescription:
      "Motion graphics, 2D animation, 3D animation, explainer videos, product promos, and ad creatives produced by VENQOR Studios.",
    image: `${A}/services/motion-3d.jpg`,
    imageAlt: "VENQOR Studios motion graphics and 3D animation",
    whatWeDo: [
      "Motion graphics & kinetic typography",
      "2D animation",
      "3D animation",
      "Explainer videos for products & SaaS",
      "Product promotional videos",
      "Advertisement creatives for social & paid campaigns",
      "AI-assisted video production",
    ],
    whoThisIsFor: [
      "Tech, SaaS, and service companies needing clear explainer videos to communicate their product fast",
      "Consumer and e-commerce brands wanting 3D motion and high-impact advertisement creatives",
      "Marketing teams upgrading static brand assets into dynamic motion systems",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "What is the difference between your 2D and 3D animation services?",
        a: "2D animation and motion graphics work well for explainers, UI walkthroughs, and typographic storytelling, while 3D animation brings physical products, depth, and cinematic camera movement to life.",
      },
      {
        q: "Do you produce explainer videos from scratch?",
        a: "Yes. We handle concept structure, visual direction, animation, editing, and delivery formatted for your website, YouTube, or ad campaigns.",
      },
      {
        q: "Can these animations be used in Meta Ads and landing pages?",
        a: "Yes. We deliver assets tailored for both web embeds and social or paid advertisement placements.",
      },
      {
        q: "How do you price motion graphics and animation projects?",
        a: "Pricing is confirmed after discovery once we align on duration, 2D vs. 3D style, and deliverables.",
      },
    ],
    relatedSlugs: ["video-editing", "ai-product-photography", "website-development", "meta-ads"],
  },
  {
    slug: "ai-product-photography",
    group: "D",
    groupLabel: "Group D — AI Product Photography & Commercials",
    navLabel: "AI Product Photography",
    h1: "AI Product Photography & Commercial Videos for Modern Brands",
    heroIntro:
      "We produce photorealistic product photography, lifestyle product imagery, and cinematic AI-generated product commercials that look like high-budget studio shoots. Launch campaigns faster with commercial-grade visuals built for e-commerce, landing pages, and paid ads.",
    metaTitle: "AI Product Photography & Commercial Videos | VENQOR Studios",
    metaDescription:
      "Photorealistic AI product photography, lifestyle imagery, product showcase videos, and cinematic commercials by VENQOR Studios.",
    image: `${A}/works/morpho-1.jpg`,
    imageAlt: "VENQOR Studios AI product photography and commercial visuals",
    whatWeDo: [
      "Photorealistic product photography",
      "Lifestyle product imagery",
      "AI-generated product advertisements",
      "Product showcase videos",
      "Cinematic product commercials",
      "Product launch campaigns",
      "Social media advertisement creatives",
    ],
    whoThisIsFor: [
      "E-commerce and D2C brands launching new SKUs without the logistics of repeated physical studio shoots",
      "Performance marketers testing multiple visual angles and lifestyle scenes for Meta and social ads",
      "Founders building premium product pages and launch campaigns that require studio-grade imagery",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "Will AI product photography look artificial or distorted?",
        a: "Our goal is realistic, premium commercial visuals that look like professional photography and videography. Every frame goes through strict art direction, product fidelity checks, and human approval.",
      },
      {
        q: "Can you create both still product photos and commercial videos?",
        a: "Yes. We produce photorealistic product photography, lifestyle scenes, product showcase videos, and cinematic product commercials.",
      },
      {
        q: "Are these visuals ready for e-commerce stores and Meta Ads?",
        a: "Yes. We format deliverables for product pages, hero banners, social feeds, and paid advertisement creatives.",
      },
      {
        q: "How is a product photography or commercial campaign priced?",
        a: "Scope and pricing are confirmed after discovery based on the number of products, scenes, and video deliverables required.",
      },
    ],
    relatedSlugs: ["meta-ads", "motion-graphics-animation", "video-editing", "website-development"],
  },
  {
    slug: "digital-marketing",
    group: "E",
    groupLabel: "Group E — Digital Marketing",
    navLabel: "Digital Marketing",
    h1: "Digital Marketing & Growth Strategy for Scaling Businesses",
    heroIntro:
      "We connect brand positioning, content marketing, SEO, social media management, and paid acquisition into one measurable growth system. Our marketing team works alongside our developers and creative producers so your traffic, messaging, and conversion pages pull in the same direction.",
    metaTitle: "Digital Marketing & Growth Services | VENQOR Studios",
    metaDescription:
      "Full-funnel digital marketing: brand positioning, content strategy, SEO, social media management, Meta Ads, and lead generation by VENQOR Studios.",
    image: `${A}/services/brand-strategy.jpg`,
    imageAlt: "VENQOR Studios digital marketing and growth strategy",
    whatWeDo: [
      "Digital marketing strategy & brand positioning",
      "Content strategy & content marketing",
      "Lead generation systems & funnel alignment",
      "Performance marketing across paid and organic channels",
      "Website SEO, local SEO, technical SEO & social media SEO",
      "Social media & Instagram account management",
      "Meta Ads (Facebook Ads & Instagram Ads)",
    ],
    whoThisIsFor: [
      "Businesses with a website or product that need consistent qualified leads and brand visibility",
      "Brands looking for one unified partner across creative production, SEO, social, and paid ads",
      "Founders who want clear reporting and accountable execution rather than disconnected freelancers",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "What does VENQOR’s digital marketing service cover?",
        a: "It covers brand positioning, content strategy, content marketing, SEO (website, local, technical, social), social media management, Meta Ads, and lead generation.",
      },
      {
        q: "Can we engage VENQOR for a specific channel like SEO or Meta Ads only?",
        a: "Yes. You can partner with us for full-funnel digital marketing or start with dedicated SEO, Social Media Management, or Meta Ads.",
      },
      {
        q: "How does your marketing team work with your development team?",
        a: "Because both teams sit under one roof at VENQOR Studios, landing pages, tracking, technical SEO, and creative assets are updated together without handoff friction.",
      },
      {
        q: "How is digital marketing priced?",
        a: "Scope is confirmed after discovery based on your channels, creative requirements, and growth objectives.",
      },
    ],
    relatedSlugs: ["seo", "social-media-management", "meta-ads", "ai-automation"],
  },
  {
    slug: "seo",
    group: "E",
    groupLabel: "Group E — Digital Marketing & Search",
    navLabel: "SEO Services",
    h1: "SEO Services — Technical, Website, Local & Social Search",
    heroIntro:
      "We offer dedicated SEO services alongside building every website SEO-ready by default. From technical site architecture and website SEO to local search visibility and social media SEO, we help businesses rank across Google and AI-assisted search.",
    metaTitle: "SEO Services — Website, Local & Technical SEO | VENQOR Studios",
    metaDescription:
      "Dedicated website SEO, local SEO, technical SEO, and social media SEO services by VENQOR Studios to grow organic visibility and leads.",
    image: `${A}/insights/post-3.svg`,
    imageAlt: "VENQOR Studios SEO services",
    whatWeDo: [
      "Website SEO (on-page structure, keyword mapping & content optimisation)",
      "Technical SEO (Core Web Vitals, crawlability, schema markup, sitemaps & indexing)",
      "Local SEO (regional search visibility & local intent optimisation)",
      "Social media SEO (discoverable profiles, captions & search-indexed social content)",
      "AI-search readiness (clean semantics & structured data)",
    ],
    whoThisIsFor: [
      "Businesses wanting sustained organic traffic from Google and AI search without relying solely on ads",
      "Local and regional service providers competing for high-intent local search queries",
      "Websites with design or speed issues holding back their search rankings and crawl performance",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "Do you sell SEO as a dedicated service?",
        a: "Yes. While every website we build is SEO-compatible by default, VENQOR Studios also provides ongoing SEO services covering website SEO, local SEO, technical SEO, and social media SEO.",
      },
      {
        q: "What is the difference between technical SEO and website SEO?",
        a: "Technical SEO focuses on speed, Core Web Vitals, indexing, sitemaps, and structured data, while website SEO aligns page structure, headings, and content with what your customers search for.",
      },
      {
        q: "What is social media SEO?",
        a: "Social media SEO optimizes profiles, captions, topics, and formats so your brand is discovered through in-app search on platforms like Instagram and YouTube as well as Google.",
      },
      {
        q: "How do you price SEO engagements?",
        a: "Scope is confirmed after a discovery audit of your current site, competition, and target regions.",
      },
    ],
    relatedSlugs: ["digital-marketing", "website-development", "social-media-management", "ai-automation"],
  },
  {
    slug: "social-media-management",
    group: "E",
    groupLabel: "Group E — Digital Marketing & Social",
    navLabel: "Social Media Management",
    h1: "Social Media & Instagram Management for Growing Brands",
    heroIntro:
      "We manage your social presence end to end — from content strategy and AI-assisted content calendars to creative production, social SEO, and consistent publishing. Built for brands and founders who want active, cohesive channels without daily operational overhead.",
    metaTitle: "Social Media & Instagram Management | VENQOR Studios",
    metaDescription:
      "End-to-end social media marketing, Instagram account management, content strategy, and publishing workflows by VENQOR Studios.",
    image: `${A}/services/visual-identity.jpg`,
    imageAlt: "VENQOR Studios social media management",
    whatWeDo: [
      "Social media marketing & channel positioning",
      "Instagram account management",
      "Content strategy & monthly content calendars",
      "Creative direction with Reels, carousels & product visuals",
      "Social media SEO & caption optimisation",
      "Consistent scheduling, publishing & performance reporting",
    ],
    whoThisIsFor: [
      "Brands and D2C businesses that need a consistent, high-craft Instagram and social presence",
      "Founders and executives building authority online without spending hours managing calendars",
      "Businesses pairing organic social content with Meta Ads and product launches",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "What is included in Instagram and social media management?",
        a: "We handle content strategy, content calendar planning, creative coordination (Reels, graphics, product visuals), caption and social SEO optimisation, scheduling, and performance reporting.",
      },
      {
        q: "Do we approve content before it goes live?",
        a: "Yes. Human approval is built into our workflow so your team reviews and signs off on scheduled content before publishing.",
      },
      {
        q: "Can you produce the Reels and product visuals too?",
        a: "Yes. Our video editing, motion graphics, and AI product photography teams work directly with our social media team.",
      },
      {
        q: "How is social media management priced?",
        a: "Scope is confirmed after discovery based on target platforms, monthly output volume, and creative production needs.",
      },
    ],
    relatedSlugs: ["video-editing", "digital-marketing", "meta-ads", "ai-automation"],
  },
  {
    slug: "meta-ads",
    group: "E",
    groupLabel: "Group E — Digital Marketing & Paid Media",
    navLabel: "Meta Ads",
    h1: "Meta Ads — Facebook & Instagram Performance Campaigns",
    heroIntro:
      "We plan, launch, and optimize Meta Ads across Facebook and Instagram to drive qualified leads and product sales. By uniting creative production, audience targeting, landing page alignment, and conversion tracking, we turn ad spend into measurable pipeline.",
    metaTitle: "Meta Ads — Facebook & Instagram Ads | VENQOR Studios",
    metaDescription:
      "Performance Meta Ads, Facebook & Instagram campaigns, ad creative production, and lead generation by VENQOR Studios.",
    image: `${A}/services/web-design.jpg`,
    imageAlt: "VENQOR Studios Meta Ads performance marketing",
    whatWeDo: [
      "Meta Ads strategy & campaign architecture",
      "Facebook Ads & Instagram Ads management",
      "Lead generation & conversion campaigns",
      "Performance marketing & audience testing",
      "Advertisement creative production (video, motion & AI product visuals)",
      "Landing page & tracking alignment",
    ],
    whoThisIsFor: [
      "Service businesses and B2B brands seeking predictable, qualified lead generation",
      "E-commerce stores scaling product launches and retargeting funnels on Facebook and Instagram",
      "Teams tired of weak ad creatives that need high-converting video and product ad production",
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "Do you create the ad creatives as well as manage the Meta Ads?",
        a: "Yes. Our creative and AI product photography teams produce video ads, motion creatives, and product visuals designed specifically for Meta placements.",
      },
      {
        q: "Do you run both Facebook Ads and Instagram Ads?",
        a: "Yes. We manage campaigns across the Meta ecosystem, tailoring placements, aspect ratios, and messaging for Facebook and Instagram.",
      },
      {
        q: "Can you also build or optimize the landing pages our ads point to?",
        a: "Yes. Our web development team builds fast, conversion-focused landing pages and ensures clean tracking setup.",
      },
      {
        q: "How is Meta Ads management priced?",
        a: "Management scope is confirmed after discovery based on campaign complexity and creative production requirements.",
      },
    ],
    relatedSlugs: ["digital-marketing", "ai-product-photography", "video-editing", "website-development"],
  },
  {
    slug: "ai-automation",
    group: "F",
    groupLabel: "Group F — AI & Business Automation",
    navLabel: "AI & Business Automation",
    h1: "AI & Business Automation for Content, Leads & Operations",
    heroIntro:
      "We design and deploy custom AI agents and business workflow automation that eliminate repetitive manual work. From automated content and video pipelines to competitor monitoring, customer inquiry routing, CRM integration, and reporting — built with human-in-the-loop control.",
    metaTitle: "AI & Business Automation Services | VENQOR Studios",
    metaDescription:
      "Custom AI agents, automated content & video pipelines, competitor monitoring, CRM inquiry automation, and workflow systems by VENQOR Studios.",
    image: `${A}/services/launch-care.svg`,
    imageAlt: "VENQOR Studios AI and business workflow automation",
    whatWeDo: [
      "Automated social media content generation & caption generation",
      "Automated publishing workflows & AI content calendars",
      "Automated video production pipelines",
      "Automated research systems & competitor monitoring",
      "Lead generation automation & customer inquiry automation",
      "CRM integrations & automated reporting",
      "Custom AI agents & business workflow automation",
    ],
    whoThisIsFor: [
      "Founders and lean teams spending too many hours on manual content prep, lead routing, and reporting",
      "Marketing teams scaling daily publishing and competitor tracking with human approval gates",
      "Service and sales organisations wanting instant inquiry capture, CRM entry, and follow-up reminders",
    ],
    systems: [
      {
        title: "01. Automated Content Generation System",
        flow: ["Research", "Topic", "Caption", "Creative", "Human Approval", "Scheduling", "Publishing"],
        summary:
          "Researches trending topics, drafts captions and creatives, routes everything through human approval, and schedules and publishes automatically.",
      },
      {
        title: "02. Automated Video Production System",
        flow: ["Topic", "Script", "Voiceover", "Production", "Editing", "Approval", "Publishing"],
        summary:
          "Turns validated topics into structured scripts, voiceovers, assembled video edits, and approval-ready deliverables for scheduled publishing.",
      },
      {
        title: "03. Automated Business Research & Competitor Monitoring",
        flow: ["Source Tracking", "Competitor Signals", "Synthesis", "Structured Reports"],
        summary:
          "Continuously monitors competitors, market updates, and industry shifts, compiling actionable executive reports automatically.",
      },
      {
        title: "04. Customer Inquiry & CRM Automation",
        flow: ["Lead Capture", "Categorisation", "CRM Entry", "Notifications", "Follow-Up Reminders"],
        summary:
          "Captures inbound leads, categorises intent, logs records into your CRM, triggers instant team notifications, and schedules follow-up reminders.",
      },
    ],
    howWeWork: GROWTH_PROCESS,
    faqs: [
      {
        q: "Do your AI automation workflows include human approval before publishing?",
        a: "Yes. Both our automated content generation and automated video production systems include explicit human approval checkpoints before anything is scheduled or published.",
      },
      {
        q: "Can you integrate automation with our existing CRM and tools?",
        a: "Yes. We build CRM integrations, API connections, notification pipelines, and automated reporting around the tools your team already uses.",
      },
      {
        q: "What are custom AI agents used for?",
        a: "Custom AI agents handle structured multi-step tasks such as research synthesis, competitor monitoring, lead qualification, internal knowledge workflows, and operational reporting.",
      },
      {
        q: "How do you price AI and business automation projects?",
        a: "Scope and pricing are confirmed after discovery once we map your existing tools, workflow steps, and reliability requirements.",
      },
    ],
    relatedSlugs: ["website-development", "digital-marketing", "social-media-management", "seo"],
  },
];

export const getServiceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
