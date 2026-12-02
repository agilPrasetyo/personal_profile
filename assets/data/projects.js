/**
 * Centralized Portfolio Data (6 Featured Mini Case Studies)
 * ---------------------------------------------------------
 * Edit this single file to update portfolio items across:
 * - index.html (Recent Work preview: featuredOnHome: true)
 * - portfolio.html (All 6 Mini Case Studies)
 * - portfolio-details.html (Full Case Study view & prev/next navigation)
 */
window.AGIL_PROJECTS = [
    {
        slug: "kka-kediri",
        featuredOnHome: true,
        title: "KKA Jawa Pos Radar Kediri",
        shortTitle: "KKA Radar Kediri",
        tag: "Next.js | PostgreSQL | Prisma",
        shortTag: "Next.js | PostgreSQL",
        category: "Enterprise Web Platform",
        client: "Jawa Pos Radar Kediri",
        date: "2026",
        stack: "Next.js, Tailwind CSS, PostgreSQL, Prisma",
        stackPills: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
        location: "Remote / Indonesia",
        image: "assets/images/portfolio/kka-kediri.png",
        summary: "Built a centralized audit and customer survey platform with automated bank database validation and real-time executive analytics.",
        problemSolution: "Replaced fragmented spreadsheet audits with a Next.js and PostgreSQL web platform featuring structured survey ingestion, automated cross-bank validation, and role-based management dashboards.",
        impact: "[Placeholder: e.g., Automated reporting workflows and reduced manual data verification time by 60%]",
        detail: "Architected a type-safe relational data layer with Prisma and PostgreSQL paired with an intuitive Next.js reporting interface, enabling teams to track survey responses, validate institutional records, and export audit-ready reports.",
        points: [
            "Real-time survey analytics and partnership audit accuracy tracking",
            "Automated validation workflows integrated with institutional databases",
            "Role-based access control and exportable management reports"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    },
    {
        slug: "iceperience-web",
        featuredOnHome: true,
        title: "Iceperience Web",
        shortTitle: "Iceperience Web",
        tag: "React | Node.js | Cloudflare",
        shortTag: "React | Node.js",
        category: "High-Concurrency Web Platform",
        client: "Iceperience Campaign",
        date: "2025",
        stack: "React, Node.js, Cloudflare CDN",
        stackPills: ["React", "Node.js", "REST API", "Cloudflare"],
        location: "Remote / Indonesia",
        image: "assets/images/portfolio/iceperience-web.jpg",
        summary: "Engineered a high-traffic interactive web platform optimized with Cloudflare edge caching for nationwide event registrations.",
        problemSolution: "Designed a responsive React frontend backed by Node.js APIs and Cloudflare caching to sustain sudden traffic surges during national campaign launches and multi-step user registrations.",
        impact: "[Placeholder: e.g., Maintained sub-second page load times and high availability under peak campaign traffic]",
        detail: "Focused on frontend performance optimization, streamlined asset delivery via Cloudflare CDN, and resilient API handling to ensure smooth registration flows across mobile and desktop devices.",
        points: [
            "Edge caching and asset optimization via Cloudflare CDN",
            "Interactive campaign flows and event ticket registration endpoints",
            "Mobile-first responsive architecture for nationwide access"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    },
    {
        slug: "lms-hiru-academy",
        featuredOnHome: true,
        title: "LMS Hiru Academy",
        shortTitle: "LMS Hiru Academy",
        tag: "Laravel | React | VPS",
        shortTag: "Laravel | React",
        category: "EdTech & E-Learning System",
        client: "Hiru Academy",
        date: "2025",
        stack: "Laravel, React, MySQL, Linux VPS",
        stackPills: ["Laravel", "React", "MySQL", "Linux VPS"],
        location: "Remote / Indonesia",
        image: "assets/images/portfolio/lms-hiru-academy.webp",
        summary: "Developed a full-stack Learning Management System with modular course delivery, quizzes, and role-based student progress tracking.",
        problemSolution: "Built a custom Laravel REST API and interactive React learning portal deployed on a tuned Linux VPS to manage course enrollment, sequential lessons, assessments, and instructor workflows.",
        impact: "[Placeholder: e.g., Streamlined student onboarding and digitized weekly assessment grading across active cohorts]",
        detail: "Engineered end-to-end backend authentication, curriculum sequencing logic, interactive quiz grading, and instructor administration panels running reliably on self-managed VPS infrastructure.",
        points: [
            "Structured curriculum modules and sequential lesson gating",
            "Interactive online quizzes, grading, and student progress dashboards",
            "Production deployment and tuning on Linux VPS"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    },
    {
        slug: "peanut-detection",
        featuredOnHome: true,
        title: "Peanut Pest & Disease Detection",
        shortTitle: "AI Pest Detection",
        tag: "Python | YOLOv8 | Flutter",
        shortTag: "Python | YOLOv8 | Flutter",
        category: "Computer Vision & Mobile App",
        client: "Agricultural Research Team",
        date: "2025",
        stack: "Python, YOLOv8, Flutter",
        stackPills: ["Python", "YOLOv8", "Flutter", "Computer Vision"],
        location: "Malaysia (Int'l Competition)",
        image: "assets/images/portfolio/peanut-detection.jpg",
        summary: "Built a real-time YOLOv8 computer vision pipeline integrated with Flutter to diagnose peanut crop leaf diseases from mobile photos.",
        problemSolution: "Trained and integrated a Python YOLOv8 object-detection pipeline with a cross-platform Flutter client so field researchers and farmers can detect leaf pests quickly without manual lab inspection.",
        impact: "[Placeholder: e.g., Awarded International Gold Medal and cut crop disease screening time to seconds per scan]",
        detail: "Connected image preprocessing and YOLOv8 model inference in Python to a lightweight Flutter mobile interface, delivering clear diagnostic confidence scores and actionable treatment references.",
        points: [
            "Real-time leaf scanning powered by custom-trained YOLOv8 detection",
            "Cross-platform Flutter mobile interface with clear diagnostic feedback",
            "International Gold Medal recognition in Malaysia"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    },
    {
        slug: "dashboard-keuangan",
        featuredOnHome: false,
        title: "Financial Management Dashboard",
        shortTitle: "Financial Dashboard",
        tag: "React | Next.js | Tailwind CSS",
        shortTag: "React | Next.js",
        category: "SaaS & Financial Analytics",
        client: "Hospitality Operations",
        date: "2025",
        stack: "React, Next.js, Tailwind CSS",
        stackPills: ["Next.js", "React", "Tailwind CSS", "Excel/PDF Export"],
        location: "Remote / Indonesia",
        image: "assets/images/portfolio/dashboard-keuangan.png",
        summary: "Created an internal financial analytics dashboard replacing manual spreadsheets with live cashflow tracking and one-click exports.",
        problemSolution: "Replaced error-prone manual bookkeeping spreadsheets with a Next.js dashboard for daily revenue/expense tracking, profit/loss summaries, and automated Excel and PDF report generation.",
        impact: "[Placeholder: e.g., Eliminated manual weekly reconciliation and accelerated monthly close reporting]",
        detail: "Implemented structured transaction categorization, dynamic summary charts, and client-ready Excel and PDF export pipelines inside a clean Next.js and Tailwind CSS interface.",
        points: [
            "Real-time income and expense ledger with category breakdowns",
            "One-click export to formatted Excel and PDF financial statements",
            "Clean executive UI built with Next.js and Tailwind CSS"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    },
    {
        slug: "kopi-dalam-hati",
        featuredOnHome: false,
        title: "Kopi Dalam Hati Web & Booking",
        shortTitle: "Kopi Dalam Hati Web",
        tag: "Astro | Tailwind CSS",
        shortTag: "Astro | Tailwind CSS",
        category: "Performance Web & Reservation",
        client: "Kopi Dalam Hati",
        date: "2025",
        stack: "Astro, Tailwind CSS",
        stackPills: ["Astro", "Tailwind CSS", "Static Architecture"],
        location: "Remote / Indonesia",
        image: "assets/images/portfolio/kopi-dalam-hati.png",
        summary: "Engineered an ultra-fast static web experience and table reservation flow using Astro's zero-JS-by-default architecture.",
        problemSolution: "Built a high-speed digital menu catalog, branch locator, and online reservation workflow with Astro and Tailwind CSS to ensure instant loading on low-bandwidth mobile connections.",
        impact: "[Placeholder: e.g., Achieved 95+ Lighthouse performance scores and streamlined online table bookings]",
        detail: "Applied Astro island architecture with minimal runtime JavaScript, responsive typography, and an accessible mobile booking workflow tailored for fast customer conversion.",
        points: [
            "Ultra-fast Lighthouse performance with Astro and Tailwind CSS",
            "Structured menu catalog and multi-branch location directory",
            "Integrated online table reservation workflow"
        ],
        demoUrl: "#demo-placeholder",
        repoUrl: "#repo-placeholder"
    }
];
