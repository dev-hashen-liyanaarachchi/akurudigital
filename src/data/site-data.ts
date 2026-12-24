import type {
  FaqItem,
  PricingPackage,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from "@/types/database";

export const BRAND_INFO = {
  name: "Akuru Digital Lanka",
  shortName: "Akuru Digital",
  tagline: "Smart Solutions. Better Future.",
  motto: "Innovate • Develop • Grow",
  sinhalaTagline: "ඔබේ IT වැඩට අපේ සහය!",
  englishSupportTagline: "Your IT Work, Our Support!",
  location: "Gampaha, Sri Lanka",
  phoneDisplay: "072 175 6177",
  phoneIntl: "+94 72 175 6177",
  whatsappNumber: "94721756177",
  email: "hello@akurudigital.lk",
  facebookFollowers: "5K+",
  facebookUrl: "https://facebook.com",
  hours: "Mon – Sun: 8.00 AM – 10.00 PM (IST)",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}

export const CORE_VALUES = [
  {
    en: "Best Support",
    si: "හොඳම සේවාව",
    description: "Dedicated engineering quality with clean, maintainable architecture from day one.",
  },
  {
    en: "On Time Service",
    si: "නියමිත වේලාවට",
    description: "Milestone-driven delivery with clear timelines so your launch or deadline never slips.",
  },
  {
    en: "Affordable Price",
    si: "සාධාරණ මිල ගණන්",
    description: "Transparent LKR packages tailored for Sri Lankan businesses, startups, and students.",
  },
  {
    en: "Friendly Support",
    si: "සුහදශීලී සහයෝගය",
    description: "Direct WhatsApp communication in Sinhala or English with ongoing post-launch guidance.",
  },
] as const;

export const HERO_STATS = [
  { value: "5K+", label: "Digital Community" },
  { value: "60+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Reliability" },
  { value: "100%", label: "Dedicated Client Support" },
] as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-web-dev",
    slug: "website-design-development",
    title: "Website Design & Development",
    sinhalaSubtitle: "ව්‍යාපාරික සහ නවීන වෙබ් අඩවි නිර්මාණය",
    category: "business",
    shortDescription:
      "Ultra-fast, SEO-optimized corporate websites, landing pages, and e-commerce platforms built with Next.js & Cloudflare Edge.",
    fullDescription:
      "We craft bespoke websites that convert visitors into paying customers. Engineered with React, Next.js, and Tailwind CSS, every site scores 95+ on Core Web Vitals, adapts seamlessly to mobile devices, and deploys globally over Cloudflare's edge network.",
    icon: "Globe",
    highlights: [
      "Custom UI/UX tailored to your brand identity",
      "Cloudflare Edge hosting & global SSL security",
      "SEO structured metadata & WhatsApp lead integration",
      "Admin dashboard powered by Supabase",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare"],
    startingPriceLkr: "Rs. 35,000",
    deliveryEstimate: "7 – 14 Days",
    featured: true,
  },
  {
    id: "srv-custom-systems",
    slug: "custom-software-systems",
    title: "Custom Business Systems & Software",
    sinhalaSubtitle: "POS, ERP, සහ ව්‍යාපාර කළමනාකරණ පද්ධති",
    category: "business",
    shortDescription:
      "End-to-end POS systems, inventory control, booking engines, clinic management, and tailored ERP portals for growing companies.",
    fullDescription:
      "Replace messy spreadsheets and manual books with reliable cloud software built around your exact workflow. From multi-branch billing and stock alerts to automated PDF invoicing and role-based staff portals, our systems scale effortlessly as your business grows.",
    icon: "Cpu",
    highlights: [
      "Multi-branch POS, inventory & billing automation",
      "Role-based staff access & real-time analytics",
      "Automated PDF invoices, receipts & Excel exports",
      "Cloud backup with real-time Supabase synchronization",
    ],
    technologies: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "TypeScript"],
    startingPriceLkr: "Rs. 75,000",
    deliveryEstimate: "2 – 5 Weeks",
    featured: true,
  },
  {
    id: "srv-mobile-apps",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    sinhalaSubtitle: "Android සහ iOS ජංගම යෙදුම් නිර්මාණය",
    category: "business",
    shortDescription:
      "Smooth cross-platform Android & iOS applications for delivery, bookings, customer loyalty, and field staff operations.",
    fullDescription:
      "Put your business directly into your customers' hands. We design and engineer responsive cross-platform mobile apps with instant push notifications, offline caching, secure authentication, and real-time backend syncing.",
    icon: "Smartphone",
    highlights: [
      "Single codebase for Android & iOS platforms",
      "Push notifications & real-time order tracking",
      "Secure OTP / Google login & cloud storage",
      "Play Store & App Store release assistance",
    ],
    technologies: ["React Native", "Flutter", "Supabase", "Firebase", "REST APIs"],
    startingPriceLkr: "Rs. 95,000",
    deliveryEstimate: "3 – 6 Weeks",
    featured: true,
  },
  {
    id: "srv-database",
    slug: "database-design-implementation",
    title: "Database Design & Cloud Architecture",
    sinhalaSubtitle: "දත්ත සමුදාය නිර්මාණය සහ Cloud සැකසුම්",
    category: "business",
    shortDescription:
      "Normalized schema design, PostgreSQL / Supabase setup, Row-Level Security, API integration, and performance optimization.",
    fullDescription:
      "A great software system starts with rock-solid data modeling. We design normalized relational databases, implement Row-Level Security policies, optimize slow queries, and migrate legacy databases cleanly to modern cloud platforms.",
    icon: "Database",
    highlights: [
      "ER diagrams & 3NF normalized schema architecture",
      "Supabase PostgreSQL with Row-Level Security (RLS)",
      "Automated backups, indexing & query optimization",
      "Cloudflare Workers & Edge API integration",
    ],
    technologies: ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Prisma"],
    startingPriceLkr: "Rs. 20,000",
    deliveryEstimate: "3 – 7 Days",
  },
  {
    id: "srv-fyp-support",
    slug: "final-year-project-support",
    title: "Final Year Project (FYP) Support",
    sinhalaSubtitle: "අවසන් වසරේ ව්‍යාපෘති සඳහා පූර්ණ සහාය",
    category: "academic",
    shortDescription:
      "Complete architectural mentoring, full-stack implementation, AI/IoT integration, and viva preparation for university IT undergraduates.",
    fullDescription:
      "Struggling to turn your Final Year Project idea into a working distinction-grade system? We guide you step-by-step from proposal approval and system design to full-stack development, live deployment, and confident viva presentation.",
    icon: "GraduationCap",
    highlights: [
      "Unique, industry-relevant FYP topic & architecture guidance",
      "Clean, well-commented source code you can fully explain",
      "GitHub workflow, live deployment & demo walkthrough",
      "1-on-1 Sinhala/English viva Q&A preparation",
    ],
    technologies: ["Next.js", "React", "Python", "Spring Boot", "Supabase"],
    startingPriceLkr: "Rs. 25,000",
    deliveryEstimate: "Flexible Milestones",
    featured: true,
  },
  {
    id: "srv-coding-guidance",
    slug: "programming-coding-assignment-support",
    title: "Programming & IT Assignment Guidance",
    sinhalaSubtitle: "ක්‍රමලේඛන සහ IT පැවරුම් සඳහා සහාය",
    category: "academic",
    shortDescription:
      "Hands-on debugging, coding mentorship, and structured solutions across Java, Python, C#, PHP, JavaScript, React, and SQL.",
    fullDescription:
      "Whether it is an object-oriented Java project, a React web assignment, a database coursework, or tricky algorithm bugs, our engineers provide clean, well-explained guidance so you submit on time and understand every line.",
    icon: "Code2",
    highlights: [
      "Java, Python, C#, PHP, JavaScript, TypeScript & SQL",
      "Code refactoring, bug fixing & architecture cleanup",
      "Clear inline comments & step-by-step explanation",
      "Fast turnaround for tight university deadlines",
    ],
    technologies: ["Java", "Python", "C#", "React", "SQL", "PHP"],
    startingPriceLkr: "Rs. 5,000",
    deliveryEstimate: "1 – 5 Days",
  },
  {
    id: "srv-documentation",
    slug: "documentation-report-support",
    title: "Documentation & Technical Reports",
    sinhalaSubtitle: "ව්‍යාපෘති වාර්තා සහ තාක්ෂණික ලේඛන",
    category: "academic",
    shortDescription:
      "Professional SRS documents, UML & ER diagrams, system architecture chapters, testing matrices, and dissertation formatting.",
    fullDescription:
      "Great engineering deserves crystal-clear documentation. We help structure university-standard Software Requirement Specifications (SRS), UML use-case/sequence/class diagrams, database ERDs, user manuals, and complete dissertation reports.",
    icon: "FileText",
    highlights: [
      "IEEE-aligned SRS & system design specifications",
      "UML (Use Case, Class, Sequence, Activity) & ER diagrams",
      "Test plans, UAT matrices & evaluation chapters",
      "Clean academic formatting & presentation slide decks",
    ],
    technologies: ["UML", "Draw.io", "Mermaid", "LaTeX", "IEEE Format"],
    startingPriceLkr: "Rs. 8,000",
    deliveryEstimate: "2 – 7 Days",
  },
  {
    id: "srv-cloudflare",
    slug: "cloudflare-deployment-devops",
    title: "Cloudflare Hosting & Performance Ops",
    sinhalaSubtitle: "වේගවත් සහ ආරක්ෂිත වෙබ් හොස්ටින් සේවා",
    category: "business",
    shortDescription:
      "Zero-downtime Cloudflare Pages & Workers deployment, custom domain DNS, DDoS protection, and speed optimization.",
    fullDescription:
      "Stop paying for slow, unreliable shared hosting. We configure modern CI/CD pipelines on Cloudflare Pages, set up custom `.lk` or `.com` domains with full SSL/TLS encryption, and harden your site against bots and traffic spikes.",
    icon: "Cloud",
    highlights: [
      "Cloudflare Pages + GitHub auto-deploy CI/CD",
      "Zero-cost edge SSL, DNS & DDoS protection",
      "Lighthouse speed tuning & Core Web Vitals optimization",
      "Custom business email routing setup",
    ],
    technologies: ["Cloudflare Pages", "Workers", "GitHub Actions", "DNSSEC"],
    startingPriceLkr: "Rs. 12,000",
    deliveryEstimate: "1 – 3 Days",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-lankapos",
    slug: "lankapos-cloud-erp",
    title: "LankaPOS Cloud ERP",
    client: "Multi-Branch Retail Chain (Gampaha)",
    category: "Web Systems",
    year: "2026",
    tagline: "Real-time multi-outlet POS, barcode billing & stock intelligence platform.",
    summary:
      "A cloud-native retail management system replacing manual stock ledgers across 4 branches with instant barcode checkout, supplier tracking, and daily profit dashboards.",
    challenge:
      "The retailer suffered from stock mismatches between branches, slow billing queues during peak hours, and zero visibility into daily net profit.",
    solution:
      "Engineered a responsive Next.js web POS backed by Supabase real-time PostgreSQL with thermal receipt printing, low-stock WhatsApp alerts, and role-based cashier permissions.",
    metrics: [
      { label: "Checkout Speed", value: "3.2x Faster" },
      { label: "Stock Accuracy", value: "99.4%" },
      { label: "Branches Synced", value: "4 Outlets" },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    accentFrom: "#00d4ff",
    accentTo: "#6366f1",
    livePreviewLabel: "Cloud Retail ERP",
    featured: true,
  },
  {
    id: "proj-ceylonstay",
    slug: "ceylonstay-villa-booking",
    title: "CeylonStay Luxury Booking",
    client: "Boutique Hospitality Group",
    category: "Websites",
    year: "2026",
    tagline: "Direct villa reservation portal with dynamic seasonal pricing & PayHere integration.",
    summary:
      "An editorial, ultra-fast booking website designed to reduce third-party OTA commissions by capturing direct bookings from European and local travelers.",
    challenge:
      "Over 70% of bookings came through high-commission platforms, and their old website took 7+ seconds to load on mobile.",
    solution:
      "Built a Cloudflare-hosted Next.js storefront with interactive room galleries, live availability calendars, instant WhatsApp concierge, and automated booking confirmation emails.",
    metrics: [
      { label: "Direct Bookings", value: "+64%" },
      { label: "Page Load Time", value: "0.7s" },
      { label: "Lighthouse Score", value: "99 / 100" },
    ],
    techStack: ["Next.js", "Cloudflare Pages", "Supabase", "Framer Motion"],
    accentFrom: "#38bdf8",
    accentTo: "#a855f7",
    livePreviewLabel: "Hospitality Booking Suite",
    featured: true,
  },
  {
    id: "proj-medsync",
    slug: "medsync-clinic-management",
    title: "MedSync Clinic & Channelling",
    client: "Private Medical Center (Western Province)",
    category: "Web Systems",
    year: "2025",
    tagline: "Digital patient queues, doctor schedules, e-prescriptions & pharmacy billing.",
    summary:
      "Streamlined clinic operations connecting receptionists, doctors, and in-house pharmacy under a single secure cloud portal.",
    challenge:
      "Patients waited over 90 minutes due to manual token sheets, while doctors lacked quick access to previous patient visit history.",
    solution:
      "Delivered an encrypted Supabase-powered clinic ERP featuring live TV queue screens, digital prescription templates, and automated SMS/WhatsApp appointment reminders.",
    metrics: [
      { label: "Patient Wait Time", value: "-45%" },
      { label: "Daily Appointments", value: "250+" },
      { label: "Paper Usage", value: "-80%" },
    ],
    techStack: ["React", "Next.js", "Supabase RLS", "Tailwind CSS", "PDF Engine"],
    accentFrom: "#8b5cf6",
    accentTo: "#ec4899",
    livePreviewLabel: "Healthcare Management Portal",
    featured: true,
  },
  {
    id: "proj-swiftcart",
    slug: "swiftcart-lk-ecommerce",
    title: "SwiftCart LK Storefront",
    client: "Electronics & Tech Accessories Brand",
    category: "Websites",
    year: "2026",
    tagline: "Conversion-engineered Sri Lankan e-commerce store with COD & courier tracking.",
    summary:
      "A high-converting dark-mode tech storefront built for blazing mobile speed, instant cart checkout, and automated courier dispatch labels.",
    challenge:
      "High cart abandonment on mobile devices and time-consuming manual order tracking from Facebook & Instagram messages.",
    solution:
      "Built a custom Next.js storefront with 1-page Cash-on-Delivery checkout, WhatsApp order sync, live stock badges, and an admin order pipeline.",
    metrics: [
      { label: "Conversion Rate", value: "4.8%" },
      { label: "Mobile Speed", value: "98 / 100" },
      { label: "Order Admin Time", value: "-60%" },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Cloudflare Edge"],
    accentFrom: "#06b6d4",
    accentTo: "#3b82f6",
    livePreviewLabel: "E-Commerce Platform",
    featured: true,
  },
  {
    id: "proj-edutrack",
    slug: "edutrack-mobile-lms",
    title: "EduTrack Academy App",
    client: "Leading A/L & IT Institute",
    category: "Mobile Apps",
    year: "2025",
    tagline: "Student attendance QR scanner, recorded lessons & monthly fee tracking app.",
    summary:
      "A cross-platform mobile and web companion helping institutes manage 1,200+ students with QR attendance cards, protected video lessons, and parent notifications.",
    challenge:
      "Manual class fee marking caused long entry queues and made it difficult for parents to verify attendance.",
    solution:
      "Developed a Flutter mobile app synced with a Next.js admin panel and Supabase backend for sub-second QR attendance scanning and instant WhatsApp attendance alerts.",
    metrics: [
      { label: "Active Students", value: "1,200+" },
      { label: "QR Check-in", value: "< 1 sec" },
      { label: "Fee Collection", value: "+38%" },
    ],
    techStack: ["Flutter", "Next.js", "Supabase", "PostgreSQL", "QR Engine"],
    accentFrom: "#6366f1",
    accentTo: "#00d4ff",
    livePreviewLabel: "Education Mobile Suite",
    featured: false,
  },
  {
    id: "proj-smartagro",
    slug: "smartagro-iot-fyp",
    title: "SmartAgro AI & IoT Monitor",
    client: "BSc (Hons) Final Year Research Showcase",
    category: "Academic & IoT",
    year: "2026",
    tagline: "ESP32 greenhouse telemetry + ML crop disease detection web dashboard.",
    summary:
      "A distinction-grade Final Year Project combining real-time soil/humidity sensor telemetry, automated irrigation triggers, and AI leaf disease diagnostics.",
    challenge:
      "Needed a clean real-time web interface bridging hardware sensors, a Python vision model, and cloud history logs within a tight academic semester.",
    solution:
      "Architected a Next.js live telemetry dashboard backed by Supabase Realtime and a FastAPI ML inference service, complete with IEEE SRS & full viva documentation.",
    metrics: [
      { label: "Sensor Latency", value: "180ms" },
      { label: "Model Accuracy", value: "94.6%" },
      { label: "Academic Grade", value: "First Class" },
    ],
    techStack: ["Next.js", "Python FastAPI", "Supabase", "ESP32", "Tailwind CSS"],
    accentFrom: "#10b981",
    accentTo: "#00d4ff",
    livePreviewLabel: "Smart IoT Telemetry",
    featured: false,
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "pkg-starter",
    name: "Business Launch",
    sinhalaTag: "ආරම්භක ව්‍යාපාරික පැකේජය",
    audience: "business",
    priceLkr: "Rs. 35,000",
    billingNote: "One-time build • High-speed global hosting",
    description: "Ideal for companies, professionals, and startups establishing a strong digital presence.",
    deliveryTime: "7 – 10 Days",
    features: [
      "Up to 5 custom-designed responsive pages",
      "Modern high-performance web architecture",
      "Global edge hosting with enterprise SSL security",
      "Direct WhatsApp inquiry & contact integration",
      "Search engine optimization & speed tuning",
      "1 month complimentary post-launch technical support",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I'm interested in the Business Launch (Rs. 35,000) website package.",
  },
  {
    id: "pkg-growth",
    name: "Growth Web / E-Commerce",
    sinhalaTag: "වැඩිම ඉල්ලුමක් ඇති පැකේජය",
    audience: "business",
    priceLkr: "Rs. 68,000",
    billingNote: "Includes Cloud Database & Admin Panel",
    description: "Built for brands ready to sell online, manage dynamic content, and capture leads at scale.",
    popular: true,
    deliveryTime: "14 – 21 Days",
    features: [
      "Custom dynamic website or full E-Commerce platform",
      "Secure cloud database & content management panel",
      "Order management, COD & payment gateway readiness",
      "Bespoke interactive UI & technical SEO structure",
      "Global edge deployment & custom domain configuration",
      "3 months priority support & automated backups",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I'd like to discuss the Growth Web / E-Commerce (Rs. 68,000) package.",
  },
  {
    id: "pkg-enterprise",
    name: "Custom Software System",
    sinhalaTag: "ව්‍යාපාරික මෘදුකාංග පද්ධති",
    audience: "business",
    priceLkr: "Rs. 95,000+",
    billingNote: "Tailored scope • Milestone billing",
    description: "Full-scale POS, ERP, Clinic, Booking, or Multi-Branch platforms engineered for your workflow.",
    deliveryTime: "3 – 6 Weeks",
    features: [
      "Dedicated system architecture & database engineering",
      "Role-based dashboards, billing & automated PDF reports",
      "Real-time cloud synchronization & security audit logs",
      "Optional Android & iOS mobile companion application",
      "Staff onboarding training (English / Sinhala)",
      "6 months dedicated maintenance & SLA support option",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I need a custom software system for my business. Let's discuss requirements.",
  },
  {
    id: "pkg-assignment",
    name: "IT Assignment & Coding",
    sinhalaTag: "පැවරුම් සහ Coding සහාය",
    audience: "academic",
    priceLkr: "Rs. 5,000+",
    billingNote: "Per module / assignment scope",
    description: "Fast, structured guidance for university coursework, coding labs, and database tasks.",
    deliveryTime: "1 – 5 Days",
    features: [
      "Clean, well-commented source code (Java, Python, Web, SQL)",
      "Bug fixing & code optimization walkthrough",
      "Database ER diagrams & SQL scripts included",
      "Explanation session so you master the code",
      "On-time delivery before submission deadline",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I need help with an IT / Programming assignment.",
  },
  {
    id: "pkg-fyp-pro",
    name: "Final Year Project Complete",
    sinhalaTag: "අවසන් වසර ව්‍යාපෘති සම්පූර්ණ පැකේජය",
    audience: "academic",
    priceLkr: "Rs. 35,000+",
    billingNote: "Installment milestones available",
    description: "End-to-end engineering, cloud deployment, and documentation guidance for Distinction-level FYPs.",
    popular: true,
    deliveryTime: "3 – 8 Weeks",
    features: [
      "Proposal review & scalable full-stack architecture",
      "Modern React / Next.js + Supabase / Python / Java stack",
      "Complete SRS, UML diagrams & dissertation chapters",
      "Live Cloudflare / cloud deployment for demo day",
      "Dedicated 1-on-1 Viva Q&A & presentation coaching",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I'm looking for Final Year Project (FYP) support.",
  },
  {
    id: "pkg-docs",
    name: "Documentation & Viva Kit",
    sinhalaTag: "වාර්තා සහ Viva සූදානම් කිරීම",
    audience: "academic",
    priceLkr: "Rs. 12,000+",
    billingNote: "Complete academic report suite",
    description: "Already built your code? Let us elevate your technical report, diagrams, and presentation.",
    deliveryTime: "3 – 7 Days",
    features: [
      "SRS, System Architecture & Testing chapter drafting",
      "High-resolution UML (Use Case, Sequence, Class) & ERDs",
      "Plagiarism-conscious academic formatting",
      "Executive Viva PowerPoint / Pitch Deck design",
      "Mock viva question checklist & review",
    ],
    whatsappPrefill: "Hi Akuru Digital Lanka! I need Documentation & Report support for my IT project.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Planning",
    sinhala: "අවශ්‍යතා හඳුනාගැනීම",
    description:
      "We discuss your objectives, map user journeys, and finalize a clear project scope, LKR investment, and milestone timeline.",
  },
  {
    step: "02",
    title: "UI/UX & Architecture",
    sinhala: "නිර්මාණ සහ දත්ත සැලසුම",
    description:
      "We design a refined brand interface and architect a secure, scalable cloud database structure before engineering begins.",
  },
  {
    step: "03",
    title: "Agile Development",
    sinhala: "සංවර්ධනය සහ පරීක්ෂාව",
    description:
      "We build with clean, modern code and share regular milestone previews so you can review progress and refine details early.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Care",
    sinhala: "දියත් කිරීම සහ අඛණ්ඩ සහාය",
    description:
      "We deploy your platform with enterprise SSL, performance tuning, and full handover—backed by responsive ongoing support.",
  },
] as const;

export const TECH_STACK = [
  { name: "Next.js 15", category: "Frontend & SSR" },
  { name: "React 19", category: "UI Engineering" },
  { name: "TypeScript", category: "Type Safety" },
  { name: "Supabase", category: "PostgreSQL & Auth" },
  { name: "Cloudflare Edge", category: "Global Hosting" },
  { name: "Tailwind CSS", category: "Design System" },
  { name: "Node.js", category: "Backend APIs" },
  { name: "Flutter", category: "Mobile Apps" },
  { name: "Python & AI", category: "ML & Automation" },
  { name: "Java / Spring", category: "Enterprise" },
  { name: "PostgreSQL", category: "Relational DB" },
  { name: "Figma", category: "UI/UX Prototyping" },
] as const;

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Kasun Perera",
    role: "Managing Director",
    organization: "Perera Hardware & Distributors, Gampaha",
    quote:
      "Akuru Digital Lanka transformed our entire billing and inventory process. Our 4 branches now sync in real time and the WhatsApp support whenever staff have a question is super fast.",
    rating: 5,
    projectType: "Custom POS & Inventory System",
  },
  {
    id: "test-2",
    name: "Dilini Jayasinghe",
    role: "Founder",
    organization: "Ceylon Essence Organics",
    quote:
      "Our new Next.js website loads instantly on mobile and looks far more premium than our competitors. Within the first month we doubled our direct inquiries via WhatsApp.",
    rating: 5,
    projectType: "E-Commerce Website",
  },
  {
    id: "test-3",
    name: "Tharindu Bandara",
    role: "BSc (Hons) Software Engineering Undergraduate",
    organization: "SLIIT / Computing Final Year",
    quote:
      "They didn't just help build my project — they explained the full React + Supabase architecture and prepared me for every viva question. Delivered ahead of my deadline at a student-friendly price!",
    rating: 5,
    projectType: "Final Year Project Support",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-1",
    question: "Why are Akuru Digital websites faster and more secure than standard hosting?",
    answer:
      "We deploy on modern global edge infrastructure with 300+ worldwide locations—delivering sub-second load times across Sri Lanka and abroad, enterprise DDoS protection, automatic SSL encryption, and high uptime reliability.",
  },
  {
    id: "faq-2",
    question: "Can my website or software system scale as my business grows?",
    answer:
      "Yes. Every platform we engineer follows a modular cloud architecture with secure PostgreSQL databases, allowing you to start lean and seamlessly add e-commerce, staff dashboards, mobile apps, or multi-branch reporting anytime.",
  },
  {
    id: "faq-3",
    question: "How do project pricing and milestone payments work?",
    answer:
      "We maintain transparent pricing in LKR. Projects typically begin with a 40% kickoff advance, 30% upon mid-project review approval, and the final 30% at launch and handover. Academic projects also include flexible milestone options.",
  },
  {
    id: "faq-4",
    question: "Do you work with clients outside Gampaha or internationally?",
    answer:
      "Yes. While our studio is based in Gampaha, Sri Lanka, we partner seamlessly with businesses and students across Colombo, Kandy, Galle, and internationally via WhatsApp, video consultations, and live staging previews.",
  },
  {
    id: "faq-5",
    question: "Will I receive full source code ownership and post-launch support?",
    answer:
      "Absolutely. Upon completion, you retain full ownership of your domain and project deliverables. Every package includes dedicated post-launch support, and our team remains directly reachable on 072 175 6177.",
  },
];
