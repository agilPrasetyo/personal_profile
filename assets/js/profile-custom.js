(function () {
    "use strict";

    // ------------------------------------------------------------------
    // 1. Optional Detail Modal (when elements use [data-detail-modal])
    // ------------------------------------------------------------------
    document.addEventListener("click", function (e) {
        const trigger = e.target.closest("[data-detail-modal]");
        if (!trigger) return;

        e.preventDefault();
        const modalEl = document.getElementById("detailModal");
        if (!modalEl || typeof bootstrap === "undefined") return;

        const tag = trigger.getAttribute("data-tag") || "";
        const title = trigger.getAttribute("data-title") || "";
        const meta = trigger.getAttribute("data-meta") || "";
        const image = trigger.getAttribute("data-image") || "";
        const description = trigger.getAttribute("data-description") || "";
        const link = trigger.getAttribute("data-link") || "";
        const linkLabel = trigger.getAttribute("data-link-label") || "Get in Touch";

        const tagEl = modalEl.querySelector("#detailModalTag");
        const titleEl = modalEl.querySelector("#detailModalLabel");
        const metaEl = modalEl.querySelector("#detailModalMeta");
        const imgEl = modalEl.querySelector("#detailModalImage");
        const descEl = modalEl.querySelector("#detailModalDescription");
        const actionEl = modalEl.querySelector("#detailModalAction");

        if (tagEl) {
            tagEl.textContent = tag;
            tagEl.style.display = tag ? "inline-block" : "none";
        }
        if (titleEl) titleEl.textContent = title;
        if (metaEl) {
            metaEl.textContent = meta;
            metaEl.style.display = meta ? "flex" : "none";
        }
        if (imgEl) {
            if (image) {
                imgEl.src = image;
                imgEl.alt = title;
                imgEl.style.display = "block";
            } else {
                imgEl.style.display = "none";
            }
        }
        if (descEl) descEl.textContent = description;
        if (actionEl) {
            if (link) {
                actionEl.href = link;
                actionEl.textContent = linkLabel;
                if (link.startsWith("http")) {
                    actionEl.setAttribute("target", "_blank");
                    actionEl.setAttribute("rel", "noopener noreferrer");
                } else {
                    actionEl.removeAttribute("target");
                    actionEl.removeAttribute("rel");
                }
                actionEl.style.display = "inline-flex";
            } else {
                actionEl.style.display = "none";
            }
        }

        bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });

    // ------------------------------------------------------------------
    // 2. Dynamic Services Details (?service=software|iot|automation|leadership)
    // ------------------------------------------------------------------
    const serviceMap = {
        software: {
            breadcrumb: "Custom Software & Web Engineering",
            heading: "Scalable Web Apps & Enterprise Platforms",
            lead: "From high-traffic public portals to internal ERP and financial dashboards, I architect clean, maintainable software tailored to real business workflows.",
            body: "Through Bolean.id and independent software engineering engagements, I build production systems using Next.js, React, Astro, Laravel, WordPress, and PostgreSQL—prioritizing speed, clean API contracts, security, and long-term maintainability.",
            points: [
                "Full-stack React, Next.js, Astro & Laravel engineering",
                "PostgreSQL & Prisma relational database modeling",
                "SEO-ready architecture, Core Web Vitals & responsive UI"
            ]
        },
        iot: {
            breadcrumb: "IoT Systems & Real-Time Telemetry",
            heading: "Smart Sensors, Edge Gateways & Live Dashboards",
            lead: "Bridging physical hardware and cloud software with ESP32, Arduino, LoRaWAN, and MQTT telemetry pipelines for industrial and agricultural monitoring.",
            body: "Backed by hands-on engineering on systems like the IoT-Based Biodiesel Reactor Monitoring & Control System and Smart Screenhouse agriculture collaboration with VegIMPACT-Netherlands, every deployment delivers real-time visibility and automated alerts.",
            points: [
                "NodeMCU ESP32 & Arduino firmware with sensor calibration",
                "MQTT / LoRaWAN real-time data ingestion & threshold alerts",
                "Web-based telemetry dashboards & operational logging"
            ]
        },
        automation: {
            breadcrumb: "AI & Workflow Automation",
            heading: "Intelligent Automation & Computer Vision Solutions",
            lead: "Eliminate repetitive manual tasks with WhatsApp AI assistants, automated document/invoice pipelines, and machine learning integrations.",
            body: "Combining Python, YOLOv8 computer vision, OCR pipelines, and WhatsApp API integrations, I help teams automate customer interactions, quality inspection, and daily operational reporting.",
            points: [
                "24/7 WhatsApp AI chatbot & CRM webhook integration",
                "Computer vision applications (Python, YOLOv8, Flutter)",
                "Automated PDF/Excel reporting and workflow triggers"
            ]
        },
        leadership: {
            breadcrumb: "Project Leadership & Data Analysis",
            heading: "Data-Driven Execution & Technical Delivery",
            lead: "Combining Engineering Management discipline with real-world industrial experience to align stakeholders, manage milestones, and deliver measurable outcomes.",
            body: "Having served as Staff Project Manager at PT Semen Indonesia Logistik, Laboratory Analyst at PT Semen Indonesia (Persero) Tbk, and Event Director leading up to 180 committee members, I bring structured execution and analytical rigor to every build.",
            points: [
                "Technical roadmap planning, sprint tracking & UAT quality control",
                "Competitor benchmarking and executive stakeholder reporting",
                "Data analysis using Python, Microsoft Excel, and Google Sheets"
            ]
        }
    };

    const svcContainer = document.getElementById("service-detail-root");
    if (svcContainer) {
        const params = new URLSearchParams(window.location.search);
        const key = (params.get("service") || "software").toLowerCase();
        const data = serviceMap[key] || serviceMap.software;
        const bc = document.getElementById("service-bc-title");
        const bcCrumb = document.getElementById("service-bc-crumb");
        const h = document.getElementById("service-detail-heading");
        const lead = document.getElementById("service-detail-lead");
        const body = document.getElementById("service-detail-body");
        const list = document.getElementById("service-detail-list");
        if (bc) bc.textContent = data.breadcrumb;
        if (bcCrumb) bcCrumb.textContent = data.breadcrumb;
        if (h) h.textContent = data.heading;
        if (lead) lead.textContent = data.lead;
        if (body) body.textContent = data.body;
        if (list) {
            list.innerHTML = data.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
        }
    }

    // ------------------------------------------------------------------
    // 3. Dynamic Portfolio Details (?project=...)
    // ------------------------------------------------------------------
    const projectMap = {
        "kka-kediri": {
            title: "KKA Jawa Pos Radar Kediri",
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
            liveUrl: "https://bolean.id/projects/kka-kediri",
            prev: { slug: "kopi-dalam-hati", title: "Kopi Dalam Hati Web" },
            next: { slug: "iceperience-web", title: "Iceperience Web" }
        },
        "iceperience-web": {
            title: "Iceperience Web",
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
            liveUrl: "https://bolean.id/projects/iceperience-web",
            prev: { slug: "kka-kediri", title: "KKA Radar Kediri" },
            next: { slug: "lms-hiru-academy", title: "LMS Hiru Academy" }
        },
        "lms-hiru-academy": {
            title: "LMS Hiru Academy",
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
            liveUrl: "https://bolean.id/projects/lms-hiru-academy",
            prev: { slug: "iceperience-web", title: "Iceperience Web" },
            next: { slug: "peanut-detection", title: "Peanut Pest Detection AI" }
        },
        "peanut-detection": {
            title: "Peanut Pest & Disease Detection",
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
            liveUrl: "https://bolean.id/projects/peanut-pest-and-disease-detection-application",
            prev: { slug: "lms-hiru-academy", title: "LMS Hiru Academy" },
            next: { slug: "dashboard-keuangan", title: "Financial Dashboard" }
        },
        "dashboard-keuangan": {
            title: "Financial Management Dashboard",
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
            liveUrl: "https://bolean.id/projects/dashboard-manajemen-keuangan",
            prev: { slug: "peanut-detection", title: "Peanut Pest Detection AI" },
            next: { slug: "kopi-dalam-hati", title: "Kopi Dalam Hati Web" }
        },
        "kopi-dalam-hati": {
            title: "Kopi Dalam Hati Web & Booking",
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
            liveUrl: "https://bolean.id/projects/web-kopi-dalam-hati",
            prev: { slug: "dashboard-keuangan", title: "Financial Dashboard" },
            next: { slug: "kka-kediri", title: "KKA Radar Kediri" }
        }
    };

    const projRoot = document.getElementById("portfolio-detail-root");
    if (projRoot) {
        const params = new URLSearchParams(window.location.search);
        const key = (params.get("project") || "kka-kediri").toLowerCase();
        const p = projectMap[key] || projectMap["kka-kediri"];
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setTxt("proj-bc-title", p.title);
        setTxt("proj-bc-crumb", p.title);
        setTxt("proj-title", p.title);
        setTxt("proj-summary", p.summary);
        setTxt("proj-detail-text", p.detail);
        setTxt("proj-client", p.client);
        setTxt("proj-date", p.date);
        setTxt("proj-category", p.category);
        setTxt("proj-location", p.location);
        setTxt("proj-stack", p.stack);

        const mainImg = document.getElementById("proj-main-img");
        const sideImg = document.getElementById("proj-side-img");
        if (mainImg) { mainImg.src = p.image; mainImg.alt = p.title; }
        if (sideImg) { sideImg.src = p.image; sideImg.alt = p.title; }

        const listEl = document.getElementById("proj-points");
        if (listEl) listEl.innerHTML = p.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");

        const liveEl = document.getElementById("proj-live-link");
        if (liveEl) liveEl.href = p.liveUrl;

        const prevLink = document.getElementById("proj-prev-link");
        const prevBtn = document.getElementById("proj-prev-btn");
        const nextLink = document.getElementById("proj-next-link");
        const nextBtn = document.getElementById("proj-next-btn");
        if (prevLink) { prevLink.textContent = p.prev.title; prevLink.href = `portfolio-details.html?project=${p.prev.slug}`; }
        if (prevBtn) prevBtn.href = `portfolio-details.html?project=${p.prev.slug}`;
        if (nextLink) { nextLink.textContent = p.next.title; nextLink.href = `portfolio-details.html?project=${p.next.slug}`; }
        if (nextBtn) nextBtn.href = `portfolio-details.html?project=${p.next.slug}`;
    }

    // ------------------------------------------------------------------
    // 4. Dynamic Blog Details (?post=...) & Blog Search/Filter
    // ------------------------------------------------------------------
    const blogMap = {
        "future-of-cloud": {
            title: "The Future of Cloud Architecture in 2027",
            category: "Cloud & Infrastructure",
            date: "August 25, 2026",
            image: "assets/images/blog/post/blog-post-01.jpg",
            p1: "Cloud infrastructure is rapidly shifting away from monolithic always-on virtual machines toward composable serverless workloads, edge compute, and hybrid multi-cloud deployments that balance cost efficiency with low latency.",
            p2: "For growing software teams, adopting containerization alongside managed PostgreSQL and automated CI/CD pipelines ensures predictable scaling without dedicating full-time operations overhead to manual server patching.",
            quote: "Good cloud architecture is invisible to end users: every request feels instant, deployments stay boring, and costs scale proportionally with real traffic.",
            cite: "Agil Prasetyo",
            subhead: "Key Cloud Engineering Principles for Modern Teams",
            points: [
                "Design stateless application services behind edge CDN caching.",
                "Automate database backups, health probes, and zero-downtime rollouts.",
                "Separate read-heavy analytics workloads from transactional APIs.",
                "Monitor latency and error budgets continuously in production."
            ],
            sourceUrl: "https://bolean.id/blog/future-of-cloud"
        },
        "why-astro": {
            title: "Why Astro Is the Top Choice for Ultra-Fast Sites",
            category: "Web Development",
            date: "August 18, 2026",
            image: "assets/images/blog/post/blog-post-02.jpg",
            p1: "Content-focused business websites and company profiles often ship hundreds of kilobytes of client-side JavaScript unnecessarily. Astro's Islands Architecture flips that model by rendering zero JavaScript by default and hydrating only the interactive widgets that truly need it.",
            p2: "At Bolean.id, using Astro paired with Tailwind CSS has consistently delivered near-perfect Google Lighthouse scores, faster mobile load times across Indonesian networks, and stronger organic SEO visibility.",
            quote: "The fastest JavaScript is the JavaScript you never ship to the browser in the first place.",
            cite: "Agil Prasetyo",
            subhead: "When to Choose Astro vs Full SPA Frameworks",
            points: [
                "Company profiles, landing pages, and marketing portals benefit immediately from static/island HTML.",
                "Interactive React or Vue components can still be embedded selectively via client directives.",
                "Minimal runtime bundle size improves Core Web Vitals and conversion rates."
            ],
            sourceUrl: "https://bolean.id/blog/why-astro"
        },
        "protecting-business-data": {
            title: "Protecting Business Data in the Modern Era",
            category: "Cyber Security",
            date: "August 12, 2026",
            image: "assets/images/blog/post/blog-post-03.jpg",
            p1: "As businesses digitize customer surveys, financial dashboards, and internal portals, security can no longer be an afterthought bolted on before launch. Protecting data starts at the architecture stage with least-privilege access, encrypted transport, and clean input validation.",
            p2: "Implementing OWASP-aligned API safeguards, automated off-site backups, and role-based permissions dramatically reduces operational risk from credential leaks or ransomware incidents.",
            quote: "Security resilience comes from disciplined defaults—encrypted data, isolated secrets, and verified recovery backups.",
            cite: "Agil Prasetyo",
            subhead: "Practical Security Checklist for Web Applications",
            points: [
                "Enforce strict authentication, RBAC, and server-side schema validation.",
                "Rotate API keys and isolate environment credentials outside source control.",
                "Schedule automated encrypted backups with periodic restore drills."
            ],
            sourceUrl: "https://bolean.id/blog/protecting-business-data"
        },
        "iot-industry": {
            title: "Applying IoT Sensors & SCADA in Industry 4.0",
            category: "IoT & Telemetry",
            date: "August 05, 2026",
            image: "assets/images/blog/post/blog-post-04.jpg",
            p1: "Industrial operations depend on timely visibility into temperature, pressure, vibration, and equipment uptime. Connecting ESP32 or industrial edge controllers over MQTT and LoRaWAN enables real-time telemetry dashboards that catch anomalies before costly downtime occurs.",
            p2: "From reactor monitoring systems to smart agriculture screenhouses, pairing reliable embedded firmware with clean web dashboards transforms raw sensor readings into actionable engineering decisions.",
            quote: "Real-time telemetry turns reactive maintenance into predictable, data-driven operations.",
            cite: "Agil Prasetyo",
            subhead: "Core Building Blocks of Reliable IoT Systems",
            points: [
                "Calibrated physical sensors with hardware watchdog recovery.",
                "Lightweight MQTT / LoRaWAN messaging for intermittent field connectivity.",
                "Time-series logging and instant threshold notifications."
            ],
            sourceUrl: "https://bolean.id/blog"
        }
    };

    const blogDetailRoot = document.getElementById("blog-detail-root");
    if (blogDetailRoot) {
        const params = new URLSearchParams(window.location.search);
        const key = (params.get("post") || "future-of-cloud").toLowerCase();
        const b = blogMap[key] || blogMap["future-of-cloud"];
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setTxt("blog-bc-title", b.title);
        setTxt("blog-bc-crumb", b.category);
        setTxt("blog-detail-p1", b.p1);
        setTxt("blog-detail-p2", b.p2);
        setTxt("blog-detail-quote", `“${b.quote}”`);
        setTxt("blog-detail-cite", b.cite);
        setTxt("blog-detail-subhead", b.subhead);
        const imgEl = document.getElementById("blog-detail-img");
        if (imgEl) { imgEl.src = b.image; imgEl.alt = b.title; }
        const listEl = document.getElementById("blog-detail-points");
        if (listEl) listEl.innerHTML = b.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");
        const srcEl = document.getElementById("blog-source-link");
        if (srcEl) srcEl.href = b.sourceUrl;
    }

    // Blog list search & category filter (blog.html)
    const blogArticles = document.querySelectorAll("[data-blog-category]");
    if (blogArticles.length > 0) {
        const searchInput = document.getElementById("blog-search-input");
        const searchForm = document.getElementById("blog-search-form");
        const catLinks = document.querySelectorAll("[data-filter-cat]");
        let activeCat = "all";

        const applyBlogFilter = () => {
            const q = (searchInput?.value || "").trim().toLowerCase();
            blogArticles.forEach((art) => {
                const cat = (art.getAttribute("data-blog-category") || "").toLowerCase();
                const text = art.textContent.toLowerCase();
                const catMatch = activeCat === "all" || cat === activeCat;
                const queryMatch = !q || text.includes(q);
                art.style.display = catMatch && queryMatch ? "" : "none";
            });
        };

        catLinks.forEach((lnk) => {
            lnk.addEventListener("click", function (e) {
                e.preventDefault();
                activeCat = (lnk.getAttribute("data-filter-cat") || "all").toLowerCase();
                catLinks.forEach((c) => c.classList.remove("is-active"));
                lnk.classList.add("is-active");
                applyBlogFilter();
            });
        });

        if (searchInput) searchInput.addEventListener("input", applyBlogFilter);
        if (searchForm) {
            searchForm.addEventListener("submit", function (e) {
                e.preventDefault();
                applyBlogFilter();
            });
        }
    }

    // Static comment form feedback (blog-details.html)
    const commentForm = document.getElementById("blog-comment-form");
    const commentMsg = document.getElementById("comment-form-message");
    if (commentForm && commentMsg) {
        commentForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = (commentForm.querySelector("#comment-name")?.value || "").trim();
            const text = (commentForm.querySelector("#comment-text")?.value || "").trim();
            commentMsg.classList.remove("success", "error");
            if (!name || !text) {
                commentMsg.classList.add("error");
                commentMsg.textContent = "Please enter your name and comment.";
                return;
            }
            commentMsg.classList.add("success");
            commentMsg.textContent = `Thank you, ${name}! Your feedback has been noted.`;
            commentForm.reset();
        });
    }

    // ------------------------------------------------------------------
    // 5. Static-friendly Contact Form Handler (WhatsApp + Email)
    // ------------------------------------------------------------------
    const contactForm = document.getElementById("contact-form");
    const formMessages = document.getElementById("form-messages");

    if (contactForm && formMessages) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();

            const name = (contactForm.querySelector("#name")?.value || "").trim();
            const email = (contactForm.querySelector("#email")?.value || "").trim();
            const phone = (contactForm.querySelector("#phone")?.value || "-").trim();
            const subject = (contactForm.querySelector("#subject")?.value || "").trim();
            const message = (contactForm.querySelector("#m, #message")?.value || "").trim();

            formMessages.classList.remove("success", "error");

            if (!name || !email || !message) {
                formMessages.classList.add("error");
                formMessages.textContent = "Please fill in your name, email address, and message.";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                formMessages.classList.add("error");
                formMessages.textContent = "Please enter a valid email address.";
                return;
            }

            const recipientEmail = contactForm.getAttribute("data-recipient-email") || "agil40728@gmail.com";
            const whatsappNumber = contactForm.getAttribute("data-whatsapp") || "6285171236206";
            const serviceLabel = subject && subject !== "Choose Service" ? subject : "General Inquiry";

            const mailSubject = encodeURIComponent(`Portfolio Inquiry (${serviceLabel}) from ${name}`);
            const plainText =
                `Hello Agil Prasetyo,\n\n` +
                `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${serviceLabel}\n\nMessage:\n${message}`;
            const mailBody = encodeURIComponent(plainText);
            const waBody = encodeURIComponent(plainText);

            formMessages.classList.add("success");
            formMessages.innerHTML =
                `Thank you, <strong>${escapeHtml(name)}</strong>! Choose how you'd like to send your message: ` +
                `<a href="https://wa.me/${whatsappNumber}?text=${waBody}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;margin-right:10px;">Send via WhatsApp</a>` +
                `<a href="mailto:${recipientEmail}?subject=${mailSubject}&body=${mailBody}" style="text-decoration:underline;font-weight:700;">Send via Email</a>`;

            contactForm.reset();
        }, true);
    }

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }
})();
