/**
 * Centralized Portfolio Data (6 Featured Projects)
 * ------------------------------------------------
 * Edit this single file to update portfolio items across:
 * - index.html (shows the 4 items with featuredOnHome: true)
 * - portfolio.html (shows all 6 items)
 * - portfolio-details.html (renders full case study & prev/next navigation)
 */
window.AGIL_PROJECTS = [
    {
        slug: "kka-kediri",
        featuredOnHome: true,
        title: "KKA Jawa Pos Radar Kediri",
        shortTitle: "KKA Radar Kediri",
        tag: "Next.js • PostgreSQL • Prisma",
        shortTag: "Next.js • PostgreSQL",
        category: "Enterprise Web Platform",
        client: "Jawa Pos Radar Kediri",
        date: "2026",
        stack: "Next.js, Tailwind CSS, PostgreSQL, Prisma",
        location: "Kediri, East Java",
        image: "assets/images/portfolio/kka-kediri.png",
        summary: "Enterprise customer satisfaction survey and partnership data accuracy audit platform engineered for Jawa Pos Radar Kediri, featuring real-time analytics dashboards and bank database integration.",
        detail: "Designed to handle structured survey collection, automated audit validation, and executive insight reporting. Built with a type-safe PostgreSQL + Prisma data layer and responsive Next.js dashboard interface.",
        points: [
            "Real-time survey analytics & partnership audit accuracy tracking",
            "Integrated bank & institutional database validation",
            "Role-based access control and exportable management reports"
        ],
        liveUrl: "https://bolean.id/projects/kka-kediri"
    },
    {
        slug: "iceperience-web",
        featuredOnHome: true,
        title: "Iceperience Web",
        shortTitle: "Iceperience Web",
        tag: "React • Node.js • Cloudflare",
        shortTag: "React • Node.js",
        category: "National Brand Activation",
        client: "Iceperience",
        date: "2025",
        stack: "React, Node.js, Cloudflare CDN",
        location: "Indonesia (National)",
        image: "assets/images/portfolio/iceperience-web.jpg",
        summary: "Large-scale interactive web platform built for Iceperience's national music campaign and brand activation, engineered for high concurrency and smooth user registration.",
        detail: "Optimized with Cloudflare CDN caching, fast asset delivery, and a responsive front-end experience capable of handling sudden traffic spikes during live campaign launches and ticket registrations.",
        points: [
            "High-traffic optimization with Cloudflare edge caching",
            "Interactive campaign microsite & event ticket registration flow",
            "Responsive mobile-first UI for nationwide audience reach"
        ],
        liveUrl: "https://bolean.id/projects/iceperience-web"
    },
    {
        slug: "lms-hiru-academy",
        featuredOnHome: true,
        title: "LMS Hiru Academy",
        shortTitle: "LMS Hiru Academy",
        tag: "Laravel • React • VPS",
        shortTag: "Laravel • React",
        category: "EdTech & E-Learning",
        client: "Hiru Academy",
        date: "2025",
        stack: "Laravel, React, VPS",
        location: "Indonesia",
        image: "assets/images/portfolio/lms-hiru-academy.webp",
        summary: "Full-featured Learning Management System built for Hiru Academy to deliver structured Japanese language courses, student progress tracking, and online assessments.",
        detail: "Engineered with a Laravel back-end API and interactive React learning modules deployed on a dedicated VPS—supporting course enrollment, lesson sequencing, and instructor dashboards.",
        points: [
            "Structured Japanese language curriculum & module progression",
            "Interactive quizzes, student tracking & instructor management",
            "Deployed on tuned VPS infrastructure for reliable daily classes"
        ],
        liveUrl: "https://bolean.id/projects/lms-hiru-academy"
    },
    {
        slug: "peanut-detection",
        featuredOnHome: true,
        title: "Peanut Pest & Disease Detection",
        shortTitle: "AI Pest Detection",
        tag: "Flutter • Python • YOLOv8",
        shortTag: "Python • YOLOv8 • Flutter",
        category: "AI & Mobile Application",
        client: "Research & Academic Team",
        date: "2025",
        stack: "Flutter, Python, YOLOv8",
        location: "Malaysia (Int'l Gold Medal)",
        image: "assets/images/portfolio/peanut-detection.jpg",
        summary: "Machine-learning mobile application powered by YOLOv8 and Flutter for real-time scanning and diagnosis of peanut leaf pests and diseases — winning an international gold medal in Malaysia.",
        detail: "Built a custom computer-vision inference pipeline using Python and YOLOv8 connected to a cross-platform Flutter app, empowering farmers and researchers to identify crop leaf diseases rapidly from mobile photos.",
        points: [
            "Real-time leaf camera scan powered by YOLOv8 object detection",
            "Cross-platform Flutter mobile interface with clear diagnostic output",
            "Awarded International Gold Medal in Malaysia"
        ],
        liveUrl: "https://bolean.id/projects/peanut-pest-and-disease-detection-application"
    },
    {
        slug: "dashboard-keuangan",
        featuredOnHome: false,
        title: "Financial Management Dashboard",
        shortTitle: "Financial Dashboard",
        tag: "React • Next.js • Excel/PDF",
        shortTag: "React • Next.js",
        category: "SaaS & Analytics",
        client: "Kopi Dalam Hati Medan",
        date: "2025",
        stack: "React, Next.js, Tailwind CSS",
        location: "Medan, North Sumatra",
        image: "assets/images/portfolio/dashboard-keuangan.png",
        summary: "Web-based financial monitoring dashboard for tracking daily revenue, operational expenses, cashflow trends, and exporting formatted Excel & PDF financial reports.",
        detail: "Built to replace manual spreadsheet bookkeeping with real-time transaction tracking, visual profit/loss summaries, and one-click exportable audit statements.",
        points: [
            "Real-time income & expense ledger with category breakdowns",
            "One-click export to formatted Excel and PDF reports",
            "Clean Next.js & Tailwind CSS executive interface"
        ],
        liveUrl: "https://bolean.id/projects/dashboard-manajemen-keuangan"
    },
    {
        slug: "kopi-dalam-hati",
        featuredOnHome: false,
        title: "Kopi Dalam Hati Web & Booking",
        shortTitle: "Kopi Dalam Hati Web",
        tag: "Astro • Tailwind CSS",
        shortTag: "Astro • Tailwind CSS",
        category: "Web & Brand Experience",
        client: "Kopi Dalam Hati Medan",
        date: "2025",
        stack: "Astro, Tailwind CSS",
        location: "Medan, North Sumatra",
        image: "assets/images/portfolio/kopi-dalam-hati.png",
        summary: "Ultra-fast company profile website for a specialty coffee shop in Medan featuring an interactive menu catalog, store location guide, and online table reservation.",
        detail: "Engineered with Astro's zero-JS-by-default architecture for instant mobile page loads, paired with a clean menu showcase and seamless reservation workflow.",
        points: [
            "Ultra-fast Lighthouse performance using Astro & Tailwind CSS",
            "Digital coffee menu catalog & branch location showcase",
            "Integrated table reservation flow for customers"
        ],
        liveUrl: "https://bolean.id/projects/web-kopi-dalam-hati"
    }
];
