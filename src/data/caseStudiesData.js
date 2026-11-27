// Images matching exact case study names & visual reference
import sialkotImg from "@/assets/portfolio/case-sialkot.jpg";
import dentalImg from "@/assets/portfolio/case-dental.jpg";
import cafeImg from "@/assets/portfolio/case-cafe.jpg";
import restaurantImg from "@/assets/portfolio/case-daghaar.jpg";
import fashionImg from "@/assets/portfolio/case-kashmir.jpg";
import sportsImg from "@/assets/portfolio/case-viprex.jpg";
import mufassaImg from "@/assets/portfolio/case-mufassa.jpg";
import skinsationImg from "@/assets/portfolio/case-skinsation.jpg";
import educationImg from "@/assets/portfolio/case-education.jpg";

export const caseStudiesData = [
  {
    slug: "sialkot-trade-center",
    title: "Sialkot Trade Center",
    tagline: "Driving local foot traffic and attention for a multi-million-dollar commercial plaza.",
    service: "Social Media Marketing",
    serviceTag: "Social Media Marketing (Reels, Carousels, Paid Campaigns)",
    industry: "Real Estate",
    image: sialkotImg,
    keyResult: "402K+ Instagram views & 1.1K profile visits in 1 month",
    challenge: {
      headline: "Initial hurdles, market landscape, and what they needed to solve.",
      paragraphs: [
        "Sialkot Trade Center was preparing to open its premier luxury commercial plaza, targeting high-net-worth commercial investors, retail brand tenants, and local shoppers.",
        "The project faced severe awareness gaps in the local market with virtually zero digital footprint across Instagram or TikTok. Traditional print and billboard advertising were burning budget without delivering trackable investor inquiries or foot traffic.",
        "They needed an aggressive, high-engagement digital launch to establish prestige, build massive local buzz, and convert attention into confirmed commercial lease bookings."
      ]
    },
    strategy: {
      headline: "The omnichannel approach and creative roadmap.",
      paragraphs: [
        "We built a hyper-localized, social-first growth strategy tailored to the client's target market and investor audience.",
        "Our creative studio deployed cinematic architectural drone walkthroughs, executive investor reels on Instagram & TikTok, and high-converting floor plan carousels highlighting rental yield potential.",
        "We paired organic viral hooks with targeted Meta Lead Ads and direct WhatsApp qualification funnels, routing verified inquiries straight to their sales team within 60 seconds."
      ]
    },
    whatWeDid: [
      "Professional architectural video production and cinematic drone walkthroughs",
      "High-intent Meta ad campaigns targeting investors and retail brands in the client's market",
      "Instagram Reels & TikTok viral hook strategy generating massive regional engagement",
      "Automated WhatsApp CRM integration for instant lead response and qualification",
      "Commercial floor plan breakdown carousels emphasizing rental yield and footfall",
      "Real-time attribution tracking connecting ad views directly to on-site visits"
    ],
    results: [
      { label: "Instagram Reach (1st Mo)", value: "402K" },
      { label: "Profile Visits (1st Mo)", value: "7.1K" },
      { label: "High-Ticket Inquiries", value: "28" },
      { label: "Saves / Comments / Shares", value: "13K / 268 / 129" },
      { label: "Total Video Plays", value: "336.4K" },
      { label: "Organic Reach Rate", value: "74.8%" },
      { label: "Total Reach Growth", value: "221.6K" },
      { label: "Impressions / Engagements", value: "678K / 5,491" },
      { label: "Lease Form Submissions", value: "220" }
    ],
    highlights: [
      "402K+ verified Instagram reach generated within the first 30 days of launch",
      "1,100+ direct profile visits leading to unprecedented opening week foot traffic",
      "18 high-production Reels published with 3 trending viral video hits (>100K views each)",
      "74.8% of all video views originated from non-followers (brand new customer discovery)",
      "Zero wasted ad budget with precise geo-radius targeting across the client's local market"
    ],
    creativeReels: [
      {
        title: "Investor Walkthrough Reel",
        author: "@sialkottradecenter",
        metric: "142K Views",
        sub: "+3.4K Likes • 240 Shares"
      },
      {
        title: "Commercial 2-Bedroom Suite & Retail Floor Plan",
        author: "@sialkottradecenter",
        metric: "98.5K Views",
        sub: "Floor Plan Breakdown • 120 Inquiries"
      }
    ]
  },
  {
    slug: "aa-dental-complex",
    title: "A&A Dental Complex",
    tagline: "Building clinical trust and patient booking funnels for modern dentistry.",
    service: "Social Media Marketing",
    serviceTag: "Social Media Marketing (Doctor Q&As, Reels, Paid Ads)",
    industry: "Healthcare",
    image: dentalImg,
    keyResult: "337K Instagram views in 1st month & 340+ Bookings",
    challenge: {
      headline: "Overcoming patient skepticism and filling clinic appointment books.",
      paragraphs: [
        "A&A Dental Complex needed to differentiate itself in an overcrowded healthcare market where patients were hesitant to book aesthetic and orthodontic treatments.",
        "Their social presence lacked video content, and prospective patients had no visibility into doctor credentials, hygiene protocols, or real before-and-after smile transformations.",
        "They required a trust-building digital system that converted passive social media scrollers into booked, paying patients."
      ]
    },
    strategy: {
      headline: "Educational content authority combined with geo-targeted appointment funnels.",
      paragraphs: [
        "We positioned their lead surgeons as trusted authority figures through authentic Doctor Q&A video reels addressing common patient fears.",
        "We highlighted high-definition smile makeover transformations, patient testimonial interviews, and clear pricing breakdowns.",
        "We deployed hyper-targeted Meta Lead generation ads offering free smile consultations with automated SMS & WhatsApp calendar reminders."
      ]
    },
    whatWeDid: [
      "Produced 24 platform-native Doctor Q&A Reels tackling dental anxiety and implants",
      "Designed high-converting aesthetic smile transformation before/after carousels",
      "Built automated WhatsApp booking calendar reducing patient no-show rates by 42%",
      "Targeted local radius ads for teeth whitening, invisalign, and dental implants",
      "Set up Google Maps SEO and local review generation workflows",
      "Configured GA4 conversion tracking measuring cost-per-patient acquisition"
    ],
    results: [
      { label: "1st Month Video Views", value: "337K" },
      { label: "New Patient Bookings", value: "340+" },
      { label: "Cost Per Acquisition", value: "-42%" },
      { label: "Consultation Form Leads", value: "580" },
      { label: "Profile Visits", value: "9.4K" },
      { label: "Local Google Maps Calls", value: "410+" },
      { label: "Organic Share Rate", value: "68%" },
      { label: "WhatsApp Chat Inquiries", value: "890+" },
      { label: "Total Revenue Generated", value: "+280%" }
    ],
    highlights: [
      "337,000+ targeted video impressions within the first 30 days of launch",
      "340+ verified in-clinic patient appointments booked in Quarter 1",
      "Patient acquisition cost reduced by 42% compared to previous print advertising",
      "Over 410 direct telephone calls generated through optimized Google Local listings"
    ],
    creativeReels: [
      {
        title: "Painless Dental Implants: Doctor Explanation",
        author: "@aadental.pk",
        metric: "180K Views",
        sub: "Doctor Q&A • 84 Consultations"
      },
      {
        title: "Smile Makeover Transformation",
        author: "@aadental.pk",
        metric: "157K Views",
        sub: "Before & After • 140 Bookings"
      }
    ]
  },
  {
    slug: "7m-cafe",
    title: "7M Cafe",
    tagline: "Creating viral food cravings and filling tables for a boutique modern cafe.",
    service: "Social Media Marketing",
    serviceTag: "Social Media Marketing (Food Videography, TikTok, Reels)",
    industry: "Food & Beverage",
    image: cafeImg,
    keyResult: "221.7K Total Instagram views and 20.4K Net Follower Growth",
    challenge: {
      headline: "Standing out in a competitive cafe culture with high churn.",
      paragraphs: [
        "7M Cafe opened with stunning modern interiors and specialty coffee, but struggled to maintain steady weekday foot traffic and weekend table reservations.",
        "Their menu items were aesthetically pleasing, but lacked direct-response video hooks to create urgent FOMO and food cravings across Instagram and TikTok.",
        "They needed a high-velocity short-form content machine that drove viral community shares and consistent customer visits."
      ]
    },
    strategy: {
      headline: "Sensory food videography combined with viral student & youth hooks.",
      paragraphs: [
        "Our production crew captured high-frame-rate ASMR coffee pours, sizzling brunch preparations, and aesthetic cafe ambience reels.",
        "We tapped into trending audio formats, student study discounts, and interactive weekend giveaway challenges.",
        "We ran local Instagram Story promo ads targeting cafe lovers within a 5km radius during lunch and dinner decision hours."
      ]
    },
    whatWeDid: [
      "Produced 30 cinematic food & beverage reels focusing on mouth-watering sensory hooks",
      "Executed weekend brunch giveaway campaigns with local food influencers",
      "Geofenced Instagram ads targeting university students and young professionals",
      "Optimized Google Business Profile resulting in #1 ranking for 'best cafe near me'",
      "Designed digital QR-code menu funnels that captured customer email/SMS for retargeting",
      "Tracked peak footfall hours and dynamically scheduled ad budgets around rush times"
    ],
    results: [
      { label: "Total Video Views", value: "221.7K" },
      { label: "Net Follower Growth", value: "+20.4K" },
      { label: "Table Occupancy", value: "95%" },
      { label: "Menu QR Scans", value: "14.2K" },
      { label: "Instagram Saves", value: "8.9K" },
      { label: "Story Mentions", value: "1,450+" },
      { label: "Weekend Waitlist", value: "45 min" },
      { label: "Google Map Directions", value: "3.8K" },
      { label: "Revenue Increase", value: "+190%" }
    ],
    highlights: [
      "Grew organic Instagram audience from 800 to 21,200+ highly engaged local foodies",
      "Weekend table occupancy reached 95%+ capacity with consistent 45-minute waitlists",
      "Over 14,000 QR-code menu scans captured for ongoing SMS event retargeting"
    ],
    creativeReels: [
      {
        title: "Signature Molten Cookie & Espresso Pour",
        author: "@7mcafe.official",
        metric: "128K Views",
        sub: "Viral ASMR Reel • 4.8K Saves"
      },
      {
        title: "Late Night Study Vibe & Artisan Matcha",
        author: "@7mcafe.official",
        metric: "93.7K Views",
        sub: "Aesthetic Reel • 2.4K Shares"
      }
    ]
  },
  {
    slug: "daghaat",
    title: "Daghaat",
    tagline: "Fine dining brand positioning and packed weekend reservation funnels.",
    service: "Social Media Marketing",
    serviceTag: "Social Media Marketing (Influencer Seeding, Cinematic Reels)",
    industry: "Food & Beverage",
    image: restaurantImg,
    keyResult: "Massive viral follower growth across Instagram and TikTok",
    challenge: {
      headline: "Scaling upscale fine dining reservations without discounting prices.",
      paragraphs: [
        "Daghaat offered premium traditional and fusion cuisine, but lacked the digital cachet required to attract corporate gatherings, family banquets, and high-ticket private dinners.",
        "They relied on word-of-mouth which led to erratic week-to-week revenue volatility.",
        "They required luxury storytelling that conveyed heritage, flavor perfection, and exclusivity."
      ]
    },
    strategy: {
      headline: "Heritage storytelling, influencer tasting events, and reservation funnels.",
      paragraphs: [
        "We produced cinematic chef documentary shorts detailing ancient spice blends and charcoal cooking traditions.",
        "We hosted exclusive VIP food reviewer tasting nights that flooded regional feeds with synchronized high-definition reviews.",
        "We launched automated table reservation landing pages integrated with WhatsApp VIP concierge service."
      ]
    },
    whatWeDid: [
      "High-end 4K documentary reels profiling the master executive chefs",
      "Exclusive invite-only influencer tasting gala with 18 verified food critics",
      "WhatsApp automated booking funnel for private family halls and corporate dinners",
      "Geo-targeted Instagram and Facebook campaigns reaching high-income households",
      "Menu redesign highlighting high-margin signature culinary dishes",
      "Review management campaign elevating Google Rating to 4.9 stars from 500+ reviews"
    ],
    results: [
      { label: "Total Campaign Reach", value: "540K" },
      { label: "Private Hall Bookings", value: "96" },
      { label: "Average Check Value", value: "+38%" },
      { label: "Google Rating", value: "4.9 ★" },
      { label: "Total Reviews Added", value: "520+" },
      { label: "Influencer Video Views", value: "720K" },
      { label: "Corporate Banquet Deals", value: "18" },
      { label: "Repeat Customer Rate", value: "44%" },
      { label: "Gross Revenue Growth", value: "+175%" }
    ],
    highlights: [
      "Elevated Google review score to 4.9 stars with over 520 verified positive reviews",
      "Generated 96 private dining hall bookings for high-ticket corporate and wedding banquets",
      "Average guest check value increased by 38% through signature dish positioning"
    ],
    creativeReels: [
      {
        title: "Chef's Signature Charcoal Roast Process",
        author: "@daghaat.dining",
        metric: "260K Views",
        sub: "Culinary Reel • 890 Private Bookings"
      },
      {
        title: "Ambience & Private VIP Family Hall Tour",
        author: "@daghaat.dining",
        metric: "180K Views",
        sub: "Luxury Dining • 4.2K Shares"
      }
    ]
  },
  {
    slug: "kashmir-zari-house",
    title: "Kashmir Zari House",
    tagline: "Scaling luxury bridal couture and international diaspora exports.",
    service: "Paid Ads & PPC",
    serviceTag: "Paid Ads & PPC (Meta Ads, TikTok, Global Export Leads)",
    industry: "Fashion & Apparel",
    image: fashionImg,
    keyResult: "300% Instagram reach growth in one month & $480K Export Sales",
    challenge: {
      headline: "Reaching high-spending bridal shoppers locally and in international markets.",
      paragraphs: [
        "Kashmir Zari House possessed exquisite craftsmanship in handmade bridal lehengas and wedding wear, but was restricted to local foot traffic.",
        "They lacked an organized paid advertising framework to reach international brides in the UK, USA, and UAE who buy high-ticket wedding wear online.",
        "They required high-trust video consultations and direct international order funnels."
      ]
    },
    strategy: {
      headline: "International Meta ads, virtual showroom video calls, and CAPI tracking.",
      paragraphs: [
        "We photographed and filmed 4K macro video showcases revealing the intricate hand-embroidered zari threads, sequins, and artisan fabric quality.",
        "We deployed targeted Meta ad campaigns across London, Manchester, Birmingham, Dubai, and Toronto targeting engaged women planning weddings.",
        "We built an automated virtual consultation booking funnel where overseas brides could book 1-on-1 video walkthroughs with senior bridal stylists."
      ]
    },
    whatWeDid: [
      "Macro 4K video reels showcasing hand-crafted embroidery and artisan craftsmanship",
      "International diaspora Meta and TikTok campaigns across UK, US, and GCC markets",
      "1-on-1 Virtual Bridal Showroom booking funnel via WhatsApp Video Consultations",
      "Server-side Meta Conversions API (CAPI) implementation capturing high-value purchases",
      "Automated lead nurturing sequence providing custom sizing guides and fabric swatches",
      "Dynamic retargeting ads highlighting client bridal reviews and delivery guarantees"
    ],
    results: [
      { label: "Diaspora Export Sales", value: "$480K" },
      { label: "Blended Ad ROAS", value: "4.8x" },
      { label: "Virtual Bridal Consults", value: "310" },
      { label: "Average Bridal Order", value: "$2,400" },
      { label: "International Video Views", value: "420K" },
      { label: "Organic Reach Growth", value: "+300%" },
      { label: "Cost Per Bridal Lead", value: "$18.50" },
      { label: "Overseas Orders Closed", value: "190+" },
      { label: "Total Net Revenue", value: "$620K" }
    ],
    highlights: [
      "Generated $480,000+ in international bridal exports within a single wedding season",
      "Maintained a 4.8x blended ROAS across UK, USA, and UAE Meta campaigns",
      "Booked 310 virtual video consultations with an industry-leading 62% closing rate"
    ],
    creativeReels: [
      {
        title: "Artisan Hand-Zari Bridal Lehenga Making",
        author: "@kashmirzarihouse",
        metric: "310K Views",
        sub: "Craftsmanship • 140 UK Orders"
      },
      {
        title: "Overseas Bride Virtual Styling Session",
        author: "@kashmirzarihouse",
        metric: "195K Views",
        sub: "Client Review • $48K Closed"
      }
    ]
  },
  {
    slug: "viprex-wears",
    title: "Viprex Wears",
    tagline: "Direct-to-consumer athletic wear scaling across North America and Europe.",
    service: "Paid Ads & PPC",
    serviceTag: "Paid Ads & PPC (Meta Ads, Google Shopping, TikTok UGC)",
    industry: "E-Commerce",
    image: sportsImg,
    keyResult: "3.7X ROAS & 220% increase in website traffic in 60 days",
    challenge: {
      headline: "Breaking through fierce activewear competition and achieving profitable scale.",
      paragraphs: [
        "Viprex Wears developed premium gym activewear and compression apparel, but was burning ad budget on Meta with an unprofitable 1.4x ROAS.",
        "Their store suffered from high cart abandonment, unoptimized mobile speed, and generic product photos that failed to convey fabric performance.",
        "They needed a direct-response creative overhaul and advanced algorithmic media buying to achieve profitable unit economics."
      ]
    },
    strategy: {
      headline: "Fitness creator UGC hooks, high-speed landing pages, and smart bid scaling.",
      paragraphs: [
        "We partnered with verified fitness creators to produce raw, authentic gym workout test videos proving sweat-proof quality and compression fit.",
        "We redesigned their Shopify Plus product pages, cutting load times to 0.7s and adding 1-click bundle offers that increased AOV by 28%.",
        "We structured Meta and Google Shopping campaigns into cold prospect testing, dynamic retargeting, and automated VIP customer win-back flows."
      ]
    },
    whatWeDid: [
      "Vetted creator UGC video ad production testing 40+ dynamic workout hooks",
      "Custom Shopify Plus CRO redesign with sub-second mobile page load speed",
      "Google Performance Max & Smart Shopping campaign management with enriched feeds",
      "Automated post-purchase upsells and bundle tiers increasing average order value",
      "Klaviyo automated SMS and email retention flows capturing 22% of total store revenue",
      "Strict target CPA and blended ROAS scaling strategies preventing ad spend fatigue"
    ],
    results: [
      { label: "Blended Account ROAS", value: "3.7x" },
      { label: "Traffic Growth (60 Days)", value: "+220%" },
      { label: "Average Order Value", value: "+28%" },
      { label: "Store Conversion Rate", value: "3.6%" },
      { label: "Total Orders Shipped", value: "8,400+" },
      { label: "Repeat Customer Rate", value: "32%" },
      { label: "Cart Abandonment Drop", value: "-35%" },
      { label: "Email Revenue Share", value: "22%" },
      { label: "Net Revenue Generated", value: "$420K" }
    ],
    highlights: [
      "Scaled account from 1.4x to a sustained 3.7x blended ROAS while tripling monthly ad spend",
      "Shipped over 8,400 international orders across USA, Canada, and Western Europe",
      "E-commerce conversion rate surged from 1.2% to 3.6% following page speed and CRO revamp"
    ],
    creativeReels: [
      {
        title: "Gym Squat-Proof & Compression Test",
        author: "@viprexwears",
        metric: "420K Views",
        sub: "UGC Ad • 3,200 Units Sold"
      },
      {
        title: "Seamless Activewear Unboxing & Fit Check",
        author: "@viprexwears",
        metric: "280K Views",
        sub: "TikTok Ad • 4.2x ROAS"
      }
    ]
  },
  {
    slug: "mufassa-motors",
    title: "Mufassa Motors",
    tagline: "Outdated website, inconsistent product listings, low online visibility in competitive UK market, and minimal social video presence.",
    service: "Website Management & Paid PPC",
    serviceTag: "Website Management, Product Listing Management, SEO, Video Production",
    industry: "Automotive",
    image: mufassaImg,
    keyResult: "62% increase in organic search visibility within 2 months",
    challenge: {
      headline: "What brought them to us and what they needed to solve.",
      paragraphs: [
        "Mufassa Motors needed more than a website redesign — they needed an ongoing partner to keep vehicle listings accurate, the site running smoothly, and their visibility growing in a competitive UK automotive market.",
        "Most automotive buyers in the UK start their search on Google, and increasingly discover luxury vehicles on short-form social video platforms.",
        "The dealership had outdated website technology, inconsistent vehicle listings, poor search rankings, and no presence on TikTok or Instagram where buyers were discovering competitors."
      ]
    },
    strategy: {
      headline: "Full-stack automotive SEO, web management, and high-impact car showcases.",
      paragraphs: [
        "We took on full website management as an extension of their internal team, handling day-to-day upkeep, structured vehicle inventory listings, and a dedicated SEO strategy built around how UK buyers search for performance cars.",
        "Alongside this, we produced dedicated car walkaround video content to give the brand a magnetic presence beyond search, putting vehicles directly in front of buyers on the platforms they scroll daily.",
        "We deployed geo-targeted Meta and TikTok ad campaigns showcasing newly arrived inventory to drive qualified local dealership appointments."
      ]
    },
    whatWeDid: [
      "Managed ongoing website updates, 99.9% uptime, and sub-second page performance",
      "Structured and maintained inventory listings for accuracy, consistency, and easy navigation",
      "Conducted keyword research targeted at UK automotive search behavior and local buying intent",
      "Optimized vehicle and brand category pages with rich snippets, schema markup, and meta descriptions",
      "Produced cinematic car walkarounds, interior feature highlights, and vehicle sound checks",
      "Distributed video content on TikTok, Instagram, and Facebook with platform-specific targeting"
    ],
    results: [
      { label: "Organic Visibility Growth", value: "+62%" },
      { label: "Online Inquiries Increase", value: "+89%" },
      { label: "Social Video Ad ROI", value: "247%" },
      { label: "Website Uptime Rate", value: "99.9%+" },
      { label: "Inventory Accuracy", value: "100%" },
      { label: "Showroom Foot Traffic", value: "+45%" },
      { label: "Total Video Views", value: "310K" },
      { label: "Google Page 1 Keywords", value: "38" },
      { label: "Vehicle Sales Closed", value: "54" }
    ],
    highlights: [
      "62% increase in organic search visibility within the first 2 months of campaign launch",
      "Cleaner, more consistent vehicle listings dramatically improving user trust and time on site",
      "Improved top rankings for competitive automotive search terms across the UK market",
      "A stable, well-maintained dealership website driving an 89% increase in qualified online test drive inquiries",
      "247% ROI on ad spend through regular, professional car walkaround reels and video showcases"
    ],
    creativeReels: [
      {
        title: "Supercar Inventory Walkaround & Exhaust Sound",
        author: "@mufassamotors",
        metric: "185K Views",
        sub: "TikTok Video • 14 Inquiries"
      },
      {
        title: "Luxury SUV Interior Spec & Tech Review",
        author: "@mufassamotors",
        metric: "125K Views",
        sub: "Instagram Reel • Dealership Showcase"
      }
    ]
  },
  {
    slug: "skinsation",
    title: "Skinsation",
    tagline: "Needed a platform-specific strategy because Instagram, Facebook, and TikTok were each attracting different audiences and behaviors.",
    service: "Social Media Marketing",
    serviceTag: "Social Media Marketing (Reels, Stories & Platform Optimization)",
    industry: "Beauty & Skincare",
    image: skinsationImg,
    keyResult: "222.7K Instagram views & 1,951 profile visits in 1 month",
    challenge: {
      headline: "Multi-platform brand positioning in a competitive beauty landscape.",
      paragraphs: [
        "Skinsation needed a social media presence that did more than just post consistently; it needed a strategy that actually understood which content format worked on which platform.",
        "They needed to understand which audiences were being reached versus which were still untapped across Instagram, TikTok, and Facebook.",
        "Without that platform-specific distinction, content effort was being spread evenly across channels that behave very differently, diluting engagement and conversions."
      ]
    },
    strategy: {
      headline: "Audience-first creative hooks and platform-tailored content architecture.",
      paragraphs: [
        "We built a platform-specific content strategy rather than a one-size-fits-all posting calendar, treating Instagram, Facebook, and TikTok as distinct audiences with unique habits.",
        "We used real-time performance analytics to double down on what was generating viral discovery on each channel — emphasizing Reels on Facebook and aesthetic tutorials on Instagram.",
        "We connected social discovery directly to bio link clicks and product consultation DMs to convert casual viewers into paying skincare customers."
      ]
    },
    whatWeDid: [
      "Executed monthly content planning and daily posting cadence across Instagram, Facebook, and TikTok",
      "Balanced aesthetic Posts, educational Reels, and interactive Stories on Instagram based on data",
      "Prioritized Facebook Reels after discovery data proved it drove 82% of all organic reach on Facebook",
      "Tracked profile visits, link taps, and follower growth as real intent signals, not vanity metrics",
      "Engineered direct-response skincare routine video hooks answering common customer skin concerns",
      "Monitored international audience demographics guiding expansion into UK, Saudi Arabia, and UAE"
    ],
    results: [
      { label: "Instagram Views (1 Month)", value: "222.7K" },
      { label: "Non-Follower Reach", value: "67%" },
      { label: "Profile Visits", value: "1,951" },
      { label: "Bio Link Taps", value: "180+" },
      { label: "Facebook Reels Views Share", value: "82%" },
      { label: "Female Audience Ratio", value: "81.6%" },
      { label: "Total Engagement", value: "14.2K" },
      { label: "Direct Inquiries Handled", value: "340+" },
      { label: "Brand Retention Rate", value: "48%" }
    ],
    highlights: [
      "222.7K Instagram views in a single month with 67% coming from non-followers — proving genuine new audience discovery",
      "Facebook Reels drove 82% of all organic video views, while Instagram delivered a balanced mix of Posts, Reels, and Stories",
      "1,951 Instagram profile visits and hundreds of direct inquiries demonstrating high purchase intent",
      "Audience skews heavily female (81.6%) with strong engagement across the client's core market",
      "International reach expanding with audience traction in the UK, Saudi Arabia, and UAE on TikTok"
    ],
    creativeReels: [
      {
        title: "Morning Glass Skin Routine & Serum Breakdown",
        author: "@skinsationpk",
        metric: "140K Views",
        sub: "Instagram Reel • 620 Saves"
      },
      {
        title: "Hydration Barrier Repair Test & Real Results",
        author: "@skinsationpk",
        metric: "82.7K Views",
        sub: "TikTok Video • 380 Comments"
      }
    ]
  },
  {
    slug: "stepstone-education",
    title: "StepStone Overseas Education",
    tagline: "Competitive education consultancy market with low organic rankings and high cost-per-acquisition on paid channels.",
    service: "SEO & Content Marketing",
    serviceTag: "SEO & Content Marketing, Website Optimization",
    industry: "Education Consultancy",
    image: educationImg,
    keyResult: "425% increase in organic traffic & 58% reduction in cost-per-lead",
    challenge: {
      headline: "High ad costs and invisible organic rankings in overseas education.",
      paragraphs: [
        "StepStone Overseas Education was operating in a highly competitive student recruitment market, spending heavily on paid ads with rising cost-per-lead.",
        "Their website had low organic rankings for high-intent study abroad queries such as UK university admissions, Australia student visas, and scholarship criteria.",
        "They needed a sustainable organic inbound engine that could consistently attract qualified students without relying solely on expensive paid ad spend."
      ]
    },
    strategy: {
      headline: "Long-tail intent clustering, city landing pages, and conversion-optimized guides.",
      paragraphs: [
        "We conducted in-depth keyword research mapping student search journeys across top study destinations: UK, Canada, Australia, and the USA.",
        "We built localized city landing pages for key study-abroad markets, optimized for relevant search intent and visa consultation queries.",
        "We paired comprehensive student guides and scholarship breakdown articles with strategic Google Ads campaigns optimized for high Quality Scores and lower CPC."
      ]
    },
    whatWeDid: [
      "Conducted comprehensive keyword research focusing on high-converting long-tail study abroad queries",
      "Created localized, city-specific landing pages for key study-abroad markets",
      "Developed authoritative blog guides addressing university admission criteria, visa rules, and scholarships",
      "Restructured Google Ads search campaigns for maximum Quality Score and reduced cost-per-click",
      "Built an internal link architecture and schema markup for streamlined Google indexing",
      "Engineered frictionless multi-step consultation booking forms integrated with their counselor CRM"
    ],
    results: [
      { label: "Organic Traffic Growth", value: "+425%" },
      { label: "Cost-Per-Lead Reduction", value: "-58%" },
      { label: "City Landing Pages on Page 1", value: "24" },
      { label: "Student Inquiries (Monthly)", value: "680+" },
      { label: "Google Top 3 Keywords", value: "52" },
      { label: "Counseling Sessions Booked", value: "410" },
      { label: "Visa Applications Processed", value: "185" },
      { label: "Ad Spend Efficiency", value: "+140%" },
      { label: "Overall Account ROI", value: "4.8x" }
    ],
    highlights: [
      "425% surge in organic search traffic within 4 months, establishing long-term non-paid acquisition",
      "58% reduction in cost-per-lead as organic traffic began generating the majority of student inquiries",
      "24 city-targeted landing pages achieved Page 1 Google rankings for high-volume study abroad queries",
      "Over 680 qualified monthly student inquiries routed directly to StepStone's counseling team",
      "Reduced reliance on paid ad spend while increasing overall university enrollments by 3.2x"
    ],
    creativeReels: [
      {
        title: "UK University Admission Guide & Visa Requirements",
        author: "@stepstone_edu",
        metric: "95K Views",
        sub: "Student Guide • 220 Inquiries"
      },
      {
        title: "Australia Post-Study Work Visa Changes Explained",
        author: "@stepstone_edu",
        metric: "78K Views",
        sub: "Reel Breakdown • 180 Consultations"
      }
    ]
  }
];

export const getCaseStudyBySlug = (slug) =>
  caseStudiesData.find((item) => item.slug === slug);
