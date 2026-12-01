// All website text lives here. Every visible string has an English (en) and Hindi (hi) version.
// Numbers and project details are SAMPLE data: replace them with Anoop's real figures.

export const site = {
  name: 'ANOOP SRIVASTAV',
  role: { en: 'Digital Marketing Professional', hi: 'डिजिटल मार्केटिंग प्रोफेशनल' },
  email: 'anoopgjnv@gmail.com',
  phone: '+91 00000 00000',
  location: { en: 'India', hi: 'भारत' },
  watermark: { en: 'Your Digital Professional', hi: 'आपका डिजिटल प्रोफेशनल' },
  metaDescription:
    'Portfolio of Anoop Srivastav, digital marketing professional. Work, profile, performance and market expertise.',
};

export const nav = [
  { id: 'profile', label: { en: 'Profile', hi: 'प्रोफ़ाइल' } },
  { id: 'work', label: { en: 'Work', hi: 'कार्य' } },
  { id: 'performance', label: { en: 'Performance', hi: 'प्रदर्शन' } },
  { id: 'market', label: { en: 'Market', hi: 'बाज़ार' } },
];

export const heroContent = {
  tagline: {
    en: 'I turn attention into customers, and customers into steady growth.',
    hi: 'मैं लोगों के ध्यान को ग्राहकों में और ग्राहकों को लगातार बढ़ती ग्रोथ में बदलता हूँ।',
  },
  intro: {
    en: 'I plan, run and measure digital campaigns for brands that want results they can count: leads, sales and repeat customers.',
    hi: 'मैं उन ब्रांड्स के लिए डिजिटल कैंपेन प्लान करता, चलाता और मापता हूँ जो गिनने लायक नतीजे चाहते हैं: लीड्स, सेल्स और दोबारा आने वाले ग्राहक।',
  },
  primaryCta: { id: 'work', label: { en: 'View my work', hi: 'मेरा काम देखें' } },
  secondaryCta: { id: 'contact', label: { en: 'Get in touch', hi: 'संपर्क करें' } },
};

export const profileContent = {
  title: { en: 'Profile', hi: 'प्रोफ़ाइल' },
  intro: { en: 'Who I am and how I work.', hi: 'मैं कौन हूँ और कैसे काम करता हूँ।' },
  about: [
    {
      en: 'Every rupee of ad spend is a decision that should be measurable. I start from the core business or app growth goal, focus on the highest-leverage channels, and optimize around what actually drives installs, leads, and revenue.',
      hi: 'विज्ञापन पर खर्च होने वाला हर रुपया मापने योग्य होना चाहिए। मैं बिज़नेस या ऐप ग्रोथ के लक्ष्य से शुरू करता हूँ, सबसे प्रभावी चैनल चुनता हूँ और असल नतीजों पर ध्यान देता हूँ।',
    },
    {
      en: 'I work in Hindi and English, so every campaign speaks to customers in the language they actually use.',
      hi: 'मैं हिंदी और अंग्रेज़ी, दोनों में काम करता हूँ, ताकि हर कैंपेन ग्राहकों से उसी भाषा में बात करे जो वे असल में इस्तेमाल करते हैं।',
    },
  ],
  facts: [
    { label: { en: 'Experience', hi: 'अनुभव' }, value: { en: '3+ years', hi: '3+ वर्ष' } },
    {
      label: { en: 'Specialisation', hi: 'विशेषज्ञता' },
      value: { en: 'Performance marketing and SEO', hi: 'परफ़ॉर्मेंस मार्केटिंग और SEO' },
    },
    {
      label: { en: 'Languages', hi: 'भाषाएँ' },
      value: { en: 'Hindi, English', hi: 'हिंदी, अंग्रेज़ी' },
    },
    { label: { en: 'Based in', hi: 'स्थान' }, value: site.location },
  ],
  skills: [
    { en: 'CPI & CPS Campaign Management', hi: 'CPI और CPS कैंपेन मैनेजमेंट' },
    { en: 'SSP & DSP Platforms', hi: 'SSP और DSP प्लेटफ़ॉर्म' },
    { en: 'Publisher Relationship Management', hi: 'पब्लिशर रिलेशनशिप मैनेजमेंट' },
    { en: 'Campaign Analysis & Optimization', hi: 'कैंपेन एनालिसिस और ऑप्टिमाइज़ेशन' },
    { en: 'Team Management & Training', hi: 'टीम मैनेजमेंट और ट्रेनिंग' },
    { en: 'Trackier • AppsFlyer • Branch • Appsamurai', hi: 'Trackier • AppsFlyer • Branch • Appsamurai' },
  ],
};

export const workContent = {
  title: { en: 'Work', hi: 'कार्य' },
  intro: {
    en: 'Selected projects and what they delivered.',
    hi: 'चुने हुए प्रोजेक्ट और उनके नतीजे।',
  },
  items: [
    {
      image: 'retail',
      client: { en: 'Retail chain', hi: 'रिटेल चेन' },
      title: { en: 'From shop floor to online orders', hi: 'दुकान से ऑनलाइन ऑर्डर तक' },
      summary: {
        en: 'Built a Google and Instagram plan around store locations and festival offers, then moved walk-in customers to online ordering.',
        hi: 'दुकानों की लोकेशन और त्योहारों के ऑफ़र के आधार पर गूगल और इंस्टाग्राम की योजना बनाई, और दुकान पर आने वाले ग्राहकों को ऑनलाइन ऑर्डर तक पहुँचाया।',
      },
      result: { en: '3.4x online orders in 6 months', hi: '6 महीने में ऑनलाइन ऑर्डर 3.4 गुना' },
    },
    {
      image: 'education',
      client: { en: 'Education institute', hi: 'शिक्षण संस्थान' },
      title: {
        en: 'A steady flow of admission enquiries',
        hi: 'दाखिले की पूछताछ का लगातार प्रवाह',
      },
      summary: {
        en: 'Set up search ads, landing pages and WhatsApp follow-ups so counsellors received parents ready to talk, not cold enquiries.',
        hi: 'सर्च विज्ञापन, लैंडिंग पेज और व्हाट्सऐप फ़ॉलो-अप तैयार किए, ताकि काउंसलर के पास बात करने को तैयार अभिभावक पहुँचें, ठंडी पूछताछ नहीं।',
      },
      result: {
        en: '2,400 qualified leads in one admission season',
        hi: 'एक एडमिशन सीज़न में 2,400 योग्य लीड्स',
      },
    },
    {
      image: 'ecommerce',
      client: { en: 'D2C brand', hi: 'D2C ब्रांड' },
      title: { en: 'Paid ads that paid back', hi: 'विज्ञापन जो खर्च से ज़्यादा लौटाएँ' },
      summary: {
        en: 'Rebuilt the ad account around best-selling products, cut weak audiences and tested new creatives every week.',
        hi: 'सबसे ज़्यादा बिकने वाले प्रोडक्ट के आसपास विज्ञापन अकाउंट दोबारा बनाया, कमज़ोर ऑडियंस हटाईं और हर हफ़्ते नए क्रिएटिव टेस्ट किए।',
      },
      result: {
        en: 'Return on ad spend from 1.8x to 4.2x',
        hi: 'विज्ञापन खर्च पर रिटर्न 1.8 गुना से 4.2 गुना',
      },
    },
  ],
};

export const portfolioGalleryData = {
  centerCard: {
    tag: 'Headline Impact',
    metric: '$30K / Month',
    title: 'Revenue Growth & Portfolio Scale',
    desc: 'Independently managed ad campaigns generating $30K in a single month while overseeing 20+ active campaigns over 6 months with consistent revenue.',
    badges: ['20+ Campaigns', '6-Month Streak', 'Profitable ROAS'],
  },
  cards: [
    {
      tag: 'Project 01',
      iconType: 'users',
      title: 'Publisher Onboarding & Partnerships',
      desc: 'Successfully onboarded multiple publishers, ensured smooth integration, and maintained long-term profitable partnerships.',
      bg: 'bg-[#E0CEFF]',
      panelBg: 'bg-[#CBB2FF]/45 text-[#4C1D95]',
      tagColor: 'text-[#4C1D95] bg-white/80',
    },
    {
      tag: 'Project 02',
      iconType: 'target',
      title: 'Demand-Side Platform (DSP) Campaigns',
      desc: 'Set up and managed campaigns on DSP platforms, selected placements, optimized performance, and customized setups per client needs.',
      bg: 'bg-[#FFEAD2]',
      panelBg: 'bg-[#FAD1A5]/45 text-[#9A3412]',
      tagColor: 'text-[#9A3412] bg-white/80',
    },
    {
      tag: 'Project 03',
      iconType: 'link',
      title: 'Advertiser & Publisher Coordination',
      desc: 'Acted as the bridge between advertisers and publishers, ensuring smooth campaign execution and meeting client objectives.',
      bg: 'bg-[#C5F8E2]',
      panelBg: 'bg-[#94E8C4]/45 text-[#14532D]',
      tagColor: 'text-[#14532D] bg-white/80',
    },
    {
      tag: 'Project 04',
      iconType: 'shield',
      title: 'Campaign Research & Quality Assurance',
      desc: 'Conducted in-depth market research and implemented QA measures to maximize campaign effectiveness and maintain compliance.',
      bg: 'bg-[#DFF1FF]',
      panelBg: 'bg-[#B3DCFF]/45 text-[#1E3A8A]',
      tagColor: 'text-[#1E3A8A] bg-white/80',
    },
    {
      tag: 'Project 05',
      iconType: 'trend',
      title: 'Revenue Growth Management',
      desc: 'Directed performance campaigns that achieved $30K revenue in a single month through sharp optimization and media buying.',
      bg: 'bg-[#FFE0EA]',
      panelBg: 'bg-[#FBBCD1]/45 text-[#831843]',
      tagColor: 'text-[#831843] bg-white/80',
    },
    {
      tag: 'Project 06',
      iconType: 'layers',
      title: 'Campaign Portfolio Oversight',
      desc: 'Oversaw 20+ advertising campaigns over a 6-month period, consistently maintaining stable and sustainable revenue streams.',
      bg: 'bg-[#FFEAD2]',
      panelBg: 'bg-[#FAD1A5]/45 text-[#9A3412]',
      tagColor: 'text-[#9A3412] bg-white/80',
    },
    {
      tag: 'Top Brands',
      iconType: 'sparkles',
      title: 'Consumer & Fintech Leaders',
      desc: 'Delivered mobile UA, CPI & CPS performance growth across high-scale consumer and fintech apps.',
      brands: ['Swiggy', 'Meesho', 'Angel One', 'Moneyview'],
      bg: 'bg-[#E0CEFF]',
      panelBg: 'bg-[#CBB2FF]/45 text-[#4C1D95]',
      tagColor: 'text-[#4C1D95] bg-white/80',
    },
    {
      tag: 'App Partners',
      iconType: 'phone',
      title: 'High-Growth App Campaigns',
      desc: 'Executed attribution, tracking & partner scaling across entertainment and fintech verticals.',
      brands: ['Story TV', 'Z Bullet', 'Lendingplate'],
      bg: 'bg-[#C5F8E2]',
      panelBg: 'bg-[#94E8C4]/45 text-[#14532D]',
      tagColor: 'text-[#14532D] bg-white/80',
    },
  ],
  tools: ['Trackier', 'AppsFlyer', 'Branch', 'Appsamurai', 'Propeller', 'MS Excel', 'ChatGPT'],
  expertise: [
    'CPI & CPS Campaign Management',
    'SSP & DSP Platforms',
    'Publisher Relationship Management',
    'Campaign Analysis & Optimization',
    'Team Management & Training',
    'Quick Learner',
  ],
};

export const performanceContent = {
  title: { en: 'Performance', hi: 'प्रदर्शन' },
  intro: {
    en: 'Numbers I report on, month after month.',
    hi: 'वे आँकड़े जिन पर मैं हर महीने रिपोर्ट देता हूँ।',
  },
  metrics: [
    { value: '3+', label: { en: 'Years in digital marketing', hi: 'डिजिटल मार्केटिंग में वर्ष' } },
    { value: '120+', label: { en: 'Campaigns delivered', hi: 'पूरे किए गए कैंपेन' } },
    { value: '4.2x', label: { en: 'Average return on ad spend', hi: 'विज्ञापन खर्च पर औसत रिटर्न' } },
    { value: '60%', label: { en: 'Lower cost per lead', hi: 'प्रति लीड लागत में कमी' } },
  ],
  growth: {
    title: {
      en: 'Qualified leads per year (index, 2023 = 100)',
      hi: 'प्रति वर्ष योग्य लीड्स (इंडेक्स, 2023 = 100)',
    },
    rows: [
      { year: '2023', value: 150 },
      { year: '2024', value: 210 },
      { year: '2025', value: 290 },
      { year: '2026', value: 380 },
    ],
  },
};

export const marketContent = {
  title: { en: 'Market', hi: 'बाज़ार' },
  intro: {
    en: 'How I read the customer, the competition and the region before spending a rupee.',
    hi: 'एक रुपया खर्च करने से पहले मैं ग्राहक, प्रतिस्पर्धा और क्षेत्र को कैसे समझता हूँ।',
  },
  items: [
    {
      title: { en: 'Know the buyer', hi: 'ग्राहक को जानना' },
      text: {
        en: 'I map who buys, why they buy and where they spend time online, from metro cities to Tier 2 and Tier 3 towns.',
        hi: 'मैं देखता हूँ कि कौन खरीदता है, क्यों खरीदता है और ऑनलाइन कहाँ समय बिताता है, मेट्रो शहरों से लेकर टियर 2 और टियर 3 शहरों तक।',
      },
    },
    {
      title: { en: 'Read the competition', hi: 'प्रतिस्पर्धा को पढ़ना' },
      text: {
        en: 'I track competitor pricing, offers and ad creatives to find the gap a brand can own.',
        hi: 'मैं प्रतिस्पर्धियों की कीमतें, ऑफ़र और विज्ञापन क्रिएटिव देखता हूँ, ताकि वह खाली जगह मिले जिसे ब्रांड अपना बना सके।',
      },
    },
    {
      title: { en: 'Fit the local market', hi: 'स्थानीय बाज़ार के अनुसार ढलना' },
      text: {
        en: 'Language, festivals and buying habits change by region. I time campaigns to the local calendar and write in the local language.',
        hi: 'भाषा, त्योहार और खरीदारी की आदतें क्षेत्र के हिसाब से बदलती हैं। मैं कैंपेन स्थानीय कैलेंडर के अनुसार चलाता हूँ और स्थानीय भाषा में लिखता हूँ।',
      },
    },
  ],
};

export const digitalMarketContent = {
  title: { en: 'Digital Market', hi: 'डिजिटल मार्केट' },
  intro: {
    en: 'The channels I run and what each one is for.',
    hi: 'जिन चैनलों पर मैं काम करता हूँ और हर एक का काम क्या है।',
  },
  services: [
    {
      title: { en: 'Search engine optimisation', hi: 'सर्च इंजन ऑप्टिमाइज़ेशन' },
      text: {
        en: 'Get found by people already searching for what you sell.',
        hi: 'उन लोगों तक पहुँचें जो पहले से वही खोज रहे हैं जो आप बेचते हैं।',
      },
      channels: 'Google Search, Google Business Profile',
    },
    {
      title: { en: 'Performance advertising', hi: 'परफ़ॉर्मेंस विज्ञापन' },
      text: {
        en: 'Paid campaigns tied to a cost per lead or sale, reviewed every week.',
        hi: 'लीड या बिक्री की तय लागत से जुड़े पेड कैंपेन, जिनकी समीक्षा हर हफ़्ते होती है।',
      },
      channels: 'Google Ads, Meta Ads, YouTube',
    },
    {
      title: { en: 'Social media', hi: 'सोशल मीडिया' },
      text: {
        en: 'A steady posting plan that builds trust and brings customers back.',
        hi: 'नियमित पोस्टिंग योजना जो भरोसा बनाती है और ग्राहकों को वापस लाती है।',
      },
      channels: 'Instagram, Facebook, LinkedIn',
    },
    {
      title: { en: 'Content and video', hi: 'कंटेंट और वीडियो' },
      text: {
        en: 'Short videos, blogs and creatives written in Hindi and English.',
        hi: 'हिंदी और अंग्रेज़ी में लिखे गए छोटे वीडियो, ब्लॉग और क्रिएटिव।',
      },
      channels: 'Reels, Shorts, Blogs',
    },
    {
      title: { en: 'WhatsApp and email', hi: 'व्हाट्सऐप और ईमेल' },
      text: {
        en: 'Direct follow-ups that turn enquiries into orders and orders into repeat buyers.',
        hi: 'सीधे फ़ॉलो-अप जो पूछताछ को ऑर्डर में और ऑर्डर को दोबारा खरीदारी में बदलते हैं।',
      },
      channels: 'WhatsApp Business, Email',
    },
    {
      title: { en: 'Analytics and reporting', hi: 'एनालिटिक्स और रिपोर्टिंग' },
      text: {
        en: 'One clear monthly report: spend, leads, sales and the next step.',
        hi: 'एक साफ़ मासिक रिपोर्ट: खर्च, लीड्स, बिक्री और अगला कदम।',
      },
      channels: 'GA4, Looker Studio, Tag Manager',
    },
  ],
};

export const footerContent = {
  heading: {
    en: 'Let us plan your next campaign.',
    hi: 'आइए, आपका अगला कैंपेन मिलकर तय करें।',
  },
  labels: {
    email: { en: 'Email', hi: 'ईमेल' },
    phone: { en: 'Phone', hi: 'फ़ोन' },
    location: { en: 'Location', hi: 'स्थान' },
  },
};
