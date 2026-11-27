export interface ExperienceHighlight {
  lead: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  companyNote?: string;
  period: string;
  focus: string;
  headlineMetric: {
    value: string;
    label: string;
  };
  highlights: ExperienceHighlight[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
  detail?: string;
}

export type ProjectCategory =
  | 'Campaigns & Video'
  | 'Strategy & Case Studies'
  | 'Community & Writing';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  organization: string;
  metrics?: string;
  summary: string;
  details: string;
  outcome: string;
  image: string;
  secondaryImages?: string[];
  primaryUrl: string;
  additionalLinks?: ProjectLink[];
  featured?: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  date: string;
  distinction: string;
  proofUrl: string;
}

export interface CompetencyGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Shajnin Nishat Shimmi',
  shortName: 'Shajnin Shimmi',
  headline: 'Community Engagement, Program Coordination & Content Strategy',
  bio: 'Marketing graduate and ongoing MBA candidate experienced in community engagement, stakeholder communication, partnership coordination, and campaign execution. Skilled in outreach, audience engagement, program support, research, documentation, and cross-functional coordination for youth development and inclusive social support initiatives.',
  location: 'Azimpur, Dhaka - 1205',
  phone: '01825458397',
  email: 'nshimmi32@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shajnin-nishat-shimmi',
  liveWebsite: 'https://personal-work-portrait.lovable.app/',
  legacyPortfolio: 'https://shimmi.netlify.app/',
  cvPdfPath:
    '/assets/aistudio/CV_Cover_Letter_Portfolio_Shajnin_Nishat_Shimmi__Job_position_Community_Services_Officer_Onsite_d3ab2a7b.pdf',
  portraitPath: '/assets/portfolio/p1_obj23_555x832.jpg',
};

export const IMPACT_METRICS = [
  {
    value: '120K+',
    label: 'Campaign Views',
    context: 'Across 3 Facebook influencer campaigns at MYRO (53K, 49K & 18K)',
  },
  {
    value: '350+',
    label: 'Influencers Researched',
    context: '20+ outreach activities & 5 collaborators onboarded at Chardike',
  },
  {
    value: '40+',
    label: 'Client Projects',
    context: 'End-to-end communication & research decks at Softvence Delta',
  },
  {
    value: '5',
    label: 'Awards & Honors',
    context: 'Champion at Presentation Excellence 360 & SDG Showcase Runner-up',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'myro',
    index: '01',
    role: 'Marketing and Business Development Executive',
    company: 'MYRO',
    companyNote: 'E-commerce Footwear Brand',
    period: 'Sep 2026 – Nov 2026',
    focus: 'Influencer Campaigns · UGC Production · Brand Partnerships',
    headlineMetric: {
      value: '120K+',
      label: 'Campaign Views',
    },
    highlights: [
      {
        lead: '120K+ total views across 3 Facebook influencer campaigns',
        detail: '— independently executed campaigns generating 53K, 49K, and 18K organic views.',
      },
      {
        lead: 'End-to-end influencer collaboration operations',
        detail: '— managed creator outreach, product dispatch, returns tracking, and payment requisitions.',
      },
      {
        lead: 'UGC & shareable brand storytelling',
        detail: '— collected user-generated content and crafted shareable assets to strengthen brand credibility and audience engagement.',
      },
    ],
  },
  {
    id: 'chardike',
    index: '02',
    role: 'Content Creator Executive',
    company: 'Chardike',
    period: 'Jan 2026 – Jun 2026',
    focus: 'Bilingual Content · Influencer Outreach · Shoot Coordination',
    headlineMetric: {
      value: '350+',
      label: 'Influencers Researched',
    },
    highlights: [
      {
        lead: 'Bilingual Bangla & English content creation',
        detail: '— authored campaign copy and managed daily customer and influencer communication.',
      },
      {
        lead: 'Researched 350+ influencers & led 20+ outreach activities',
        detail: '— vetted creator fit, pitched collaborations, and successfully onboarded 5 collaborators.',
      },
      {
        lead: 'Coordinated 3 full-day production shoots',
        detail: '— aligned internal creative and marketing teams to deliver cohesive campaign rollouts.',
      },
    ],
  },
  {
    id: 'softvence',
    index: '03',
    role: 'Presentation Designer & Client Support',
    company: 'Softvence Delta',
    period: 'Jan 2025 – Dec 2025',
    focus: 'Client Communication · Research Decks · Cross-Functional Delivery',
    headlineMetric: {
      value: '40+',
      label: 'Projects Delivered',
    },
    highlights: [
      {
        lead: 'Managed communication across 40+ client projects',
        detail: '— gathered project requirements, maintained structured follow-ups, and protected client satisfaction.',
      },
      {
        lead: 'Research-backed presentation design',
        detail: '— synthesized complex information into clear, decision-ready communication materials.',
      },
      {
        lead: 'Cross-functional delivery coordination',
        detail: '— partnered closely with internal execution teams to ensure accurate, on-time project handoffs.',
      },
    ],
  },
  {
    id: 'farhanas-brainstation',
    index: '04',
    role: 'Project Associate – Communication & Partnership',
    company: "Farhana's Brainstation",
    period: 'Jan 2024 – Jul 2024',
    focus: 'University Partnerships · Stakeholder Relations · Proposals',
    headlineMetric: {
      value: '7 Mos',
      label: 'Partnership Tenure',
    },
    highlights: [
      {
        lead: 'University & external stakeholder coordination',
        detail: '— served as a primary communication bridge with institutional partners and external collaborators.',
      },
      {
        lead: 'Partnership & community initiative support',
        detail: '— assisted in promotional outreach, climate awareness campaigns, and on-ground project implementation.',
      },
      {
        lead: 'Proposal development & relationship stewardship',
        detail: '— drafted partnership proposals, coordinated program schedules, and nurtured ongoing stakeholder trust.',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uap-mba',
    degree: 'Master of Business Administration (MBA)',
    institution: 'University Of Asia Pacific',
    period: 'From 2025',
    status: 'Ongoing',
    detail: 'Expected completion in December 2026',
  },
  {
    id: 'uap-bba',
    degree: 'Bachelor of Business Administration (BBA) in Marketing',
    institution: 'University Of Asia Pacific',
    period: '2019 – 2024',
    detail: 'Graduated December 2024',
  },
  {
    id: 'dcc',
    degree: 'Higher Secondary Certificate — Business Studies',
    institution: 'Dhaka City College',
    period: 'Completed 2018',
  },
  {
    id: 'vnsc',
    degree: 'Secondary School Certificate',
    institution: 'Viqarunnisa Noon School and College',
    period: 'Completed 2016',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'facebook-campaign-corefield',
    title: 'Target Marketing Campaign & Segmentation Strategy',
    category: 'Campaigns & Video',
    organization: 'Corefield · Enterprise 360',
    metrics: '24K Followers · 2.4K Views · 35+ Responses',
    summary:
      'Targeted Facebook promotional video campaign built around audience segmentation and seasonal coupon positioning.',
    details:
      'Designed and presented a segmented Facebook campaign for Corefield in collaboration with Enterprise 360. Centered on the Ramadangift 24 campaign offer, the video leveraged clear Bangla call-to-action framing to convert viewers.',
    outcome: 'Reached 2.4K organic video views and generated 35+ direct audience responses across a 24K follower page.',
    image: '/assets/portfolio/p12_obj707_1032x567.png',
    primaryUrl: 'https://www.facebook.com/corefieldltd/videos/1059760588451059',
    featured: true,
  },
  {
    id: 'climate-change-creator',
    title: 'Climate Change Awareness — World Earth Day 2024',
    category: 'Community & Writing',
    organization: "Farhana's Brainstation · SDG 13",
    metrics: '1 Million Tree Plantation Initiative',
    summary:
      'Bilingual community outreach video mobilizing collective tree plantation and climate adaptation awareness.',
    details:
      'Produced an on-camera advocacy reel and Bangla-English social narrative for World Earth Day 2024 under the Climate Heroes & 1 Million Tree Plantation campaign.',
    outcome: 'Mobilized youth and community participation around SDG 13 collective environmental action.',
    image: '/assets/portfolio/p7_obj534_675x784.png',
    primaryUrl:
      'https://www.linkedin.com/posts/farhanasbrainstation_climate-1abrmillionabrtreeabrplantation-climateheroes-activity-7188180760661573633-8yAr/?utm_source=share&utm_medium=member_desktop',
  },
  {
    id: 'green-bangladesh-newsletter',
    title: 'Newsletter: Campaign Green Bangladesh, Clean Bangladesh',
    category: 'Community & Writing',
    organization: 'Youth Sustainability Initiative · SDG 15',
    metrics: 'SDG 15 Life on Land · Campus Outreach',
    summary:
      'Editorial campaign newsletter documenting youth-led tree plantation, awareness circles, and community clean-up drives.',
    details:
      'Compiled field photography, group mobilization stories, and SDG 15 environmental messaging into a structured visual newsletter highlighting grassroots participation.',
    outcome: 'Documented multi-student environmental outreach and sapling distribution activities.',
    image: '/assets/portfolio/p8_obj567_690x662.png',
    primaryUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129120618238676992/',
  },
  {
    id: 'pipilika-case-study',
    title: 'Case Study: From Hope to Halt — Story of Pipilika',
    category: 'Strategy & Case Studies',
    organization: 'Digital Market Research',
    metrics: 'Critical Analysis · Bengali Search Engine',
    summary:
      'In-depth case study unpacking the launch, adoption hurdles, and discontinuation of Bangladesh’s pioneering Bengali search engine.',
    details:
      'Researched and authored a structured business case analyzing why Pipilika struggled to sustain market share against global incumbents, synthesizing ecosystem gaps and strategic takeaways.',
    outcome: 'Published strategic retrospective detailing local tech adoption and competitive barriers.',
    image: '/assets/portfolio/p9_obj604_640x480.jpg',
    primaryUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129049609636646912/',
  },
  {
    id: 'trash-box-digital',
    title: 'Critical Analysis & Recommendations — Trash Box Digital',
    category: 'Strategy & Case Studies',
    organization: 'Business Development Presentation',
    metrics: 'Strategic Deck · Recycling Platform',
    summary:
      'Research-driven PowerPoint presentation evaluating platform gaps and proposing actionable recommendations for a recycling startup.',
    details:
      'Developed as a Business Development Intern, this critical analysis deck breaks down Trash Box Digital’s operational model, user acquisition barriers, and practical recommendations.',
    outcome: 'Delivered actionable positioning and community participation recommendations in presentation format.',
    image: '/assets/portfolio/p10_obj647_687x390.png',
    primaryUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129323725237211136/',
  },
  {
    id: 'banglalink-ad-making',
    title: 'Ad Making & Historical Campaign Analysis — Banglalink',
    category: 'Campaigns & Video',
    organization: 'Creative Production & Strategy',
    metrics: '2:24 Video Spot · 93 Reactions · 21 Comments',
    summary:
      'Original narrative video advertisement built from multi-year Banglalink ad analysis and audience feedback recommendations.',
    details:
      'Reviewed historical Banglalink campaigns, synthesized audience response patterns, and scripted and performed a 2-minute-24-second creative video ad demonstrating relatable storytelling.',
    outcome: 'Earned 93 organic reactions and 21 engaged community comments on launch.',
    image: '/assets/portfolio/p13_obj729_736x741.png',
    primaryUrl: 'https://www.facebook.com/61552766095161/videos/204709202592520/',
  },
  {
    id: 'corefield-copywriting',
    title: 'Independence Day Storytelling Copywriting',
    category: 'Community & Writing',
    organization: 'Corefield · 26 March Campaign',
    metrics: 'Bangla Narrative Copy · Brand Storytelling',
    summary:
      'Evocative Bangla dialogue-driven copywriting honoring Independence Day while spotlighting handcrafted terracotta decor.',
    details:
      'Authored emotional, culturally rooted Bangla storytelling connecting the legacy of 26 March with artisan craftsmanship—pairing illustrated dialogue visuals with cohesive social post copy.',
    outcome: 'Delivered culturally resonant brand storytelling tailored for national occasion engagement.',
    image: '/assets/portfolio/p11_obj683_722x737.png',
    primaryUrl: 'https://www.facebook.com/share/p/1AkozXxf7Y/',
  },
  {
    id: 'corefield-video-editing',
    title: 'Video Editing — Terracotta Highlights & Product Promos',
    category: 'Campaigns & Video',
    organization: 'Corefield · Social Reels',
    metrics: '3 Edited Video Spots · Reels & Product Ads',
    summary:
      'Suite of short-form product reels and seasonal video commercials showcasing eco-friendly terracotta interior artwork.',
    details:
      'Edited three distinct Facebook video spots and reels for Corefield—combining product close-ups, Bangla seasonal hooks, pricing callouts, and brand motion graphics.',
    outcome: 'Produced 3 ready-to-run social video creatives supporting direct inbound inquiries.',
    image: '/assets/portfolio/p15_obj795_489x874.png',
    secondaryImages: [
      '/assets/portfolio/p14_obj759_725x588.png',
      '/assets/portfolio/p14_obj761_491x518.png',
    ],
    primaryUrl: 'https://www.facebook.com/reel/933413751849036',
    additionalLinks: [
      { label: 'Terracotta Highlights 2024 Reel', url: 'https://www.facebook.com/reel/933413751849036' },
      { label: 'Eco-Friendly Interior Promo', url: 'https://fb.watch/wWlkVWImx1/' },
      { label: 'Seasonal Terracotta Story Spot', url: 'https://fb.watch/wWn2ZWOd5B/' },
    ],
  },
  {
    id: 'self-intro-video',
    title: 'Self-Introduction Video Presentation',
    category: 'Campaigns & Video',
    organization: 'Personal Branding & Presenting',
    metrics: 'On-Camera Communication · Video CV',
    summary:
      'Concise video introduction showcasing presentation clarity, stakeholder communication mindset, and program coordination readiness.',
    details:
      'Recorded and produced a structured self-introduction presentation outlining academic grounding in marketing, hands-on outreach experience, and motivation for community-centered roles.',
    outcome: 'Demonstrates poise, public speaking clarity, and bilingual communication confidence.',
    image: '/assets/portfolio/p6_obj498_922x519.jpg',
    primaryUrl: 'https://drive.google.com/file/d/15re6DFG9x0L2vVNciLWAV5SPicObOCZV/view',
  },
];

export const COMPETENCY_GROUPS: CompetencyGroup[] = [
  {
    title: 'Community & Stakeholder Relations',
    items: [
      'Community Engagement & Outreach',
      'Stakeholder Communication',
      'Partnership Development',
      'Youth Engagement & Mobilization',
      'Client & Beneficiary Communication',
    ],
  },
  {
    title: 'Program & Campaign Execution',
    items: [
      'Program & Event Coordination',
      'Volunteer & Participant Coordination',
      'Campaign Planning & Execution',
      'Problem-Solving & Team Collaboration',
    ],
  },
  {
    title: 'Research, Content & Documentation',
    items: [
      'Research & Information Gathering',
      'Documentation & Reporting',
      'Digital Communication & Content Creation',
    ],
  },
];

export const TOOLS_AND_PLATFORMS = [
  'Canva',
  'Meta Business Suite',
  'Meta Ads Library',
  'Facebook',
  'YouTube',
  'LinkedIn',
];

export const LANGUAGES = [
  { language: 'Bangla', level: 'Native' },
  { language: 'English', level: 'Professional Working Proficiency' },
];

export const INTERESTS = ['Content Writing', 'Public Speaking', 'Webinar Hosting'];

export const AWARDS: AwardItem[] = [
  {
    id: 'sdg-showcase',
    title: 'SDG Project Showcase',
    distinction: '1st Runner-up',
    date: 'Mar 2024',
    proofUrl: 'https://www.canva.com/design/DAF7LVDTd4I/kAsrK5C4_XNuiJ66Qi96ug/edit',
  },
  {
    id: 'presentation-360',
    title: 'Presentation Excellence 360',
    distinction: 'Champion',
    date: 'Nov 2023',
    proofUrl: 'https://drive.google.com/file/d/19T_k-fcRkLStPdm1rEKyW6lNdOa1_yap/view?usp=sharing',
  },
  {
    id: 'casequest',
    title: 'National Case Study Competition (Casequest)',
    distinction: '2nd Round Qualifier',
    date: 'Jun 2023',
    proofUrl: 'https://drive.google.com/file/d/1IDBPMkQ6J4FKavxhWTzP82hpgnqQuj4o/view?usp=drivesdk',
  },
  {
    id: 'cfa-case',
    title: 'CFA Case Study Competition',
    distinction: 'Certificate of Participation',
    date: 'Apr 2023',
    proofUrl: 'https://drive.google.com/file/d/1IDBPMkQ6J4FKavxhWTzP82hpgnqQuj4o/view?usp=drivesdk',
  },
  {
    id: 'idea-presentation',
    title: 'Idea Presentation Competition',
    distinction: '2nd Runner-up',
    date: 'Mar 2023',
    proofUrl: 'https://drive.google.com/file/d/1I8YQmdFakjPDLyPywHjY2ij1uOpr3GbO/view?usp=drivesdk',
  },
];
