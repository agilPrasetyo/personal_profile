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
    // 3. Portfolio Rendering & Details (driven by assets/data/projects.js)
    // ------------------------------------------------------------------
    const projects = Array.isArray(window.AGIL_PROJECTS) ? window.AGIL_PROJECTS : [];

    // 3a. Homepage Featured Portfolio Cards (index.html)
    const homePortfolioGrid = document.getElementById("home-portfolio-grid");
    if (homePortfolioGrid && projects.length > 0) {
        const homeItems = projects.filter((p) => p.featuredOnHome).slice(0, 4);
        const delays = [".3s", ".5s", ".7s", ".9s"];
        homePortfolioGrid.innerHTML = homeItems.map((p, idx) => `
            <div class="rs-portfolio-single rs-scale-item wow fadeInUp" data-wow-delay="${delays[idx % delays.length]}" data-wow-duration="1s">
                <div class="rs-portfolio-bg-thumb" style="background-image: url('${escapeHtml(p.image)}')"></div>
                <div class="rs-portfolio-content">
                    <div class="rs-portfolio-info">
                        <span class="rs-portfolio-tag">${escapeHtml(p.shortTag || p.tag)}</span>
                        <h5 class="rs-portfolio-title">
                            <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">${escapeHtml(p.shortTitle || p.title)}</a>
                        </h5>
                    </div>
                    <div class="rs-portfolio-btn">
                        <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}" class="rs-circle-btn" aria-label="View ${escapeHtml(p.title)} details">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                                <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        `).join("");
    }

    // 3b. Portfolio Page 6-Card Grid (portfolio.html)
    const portfolioGridList = document.getElementById("portfolio-grid-list");
    if (portfolioGridList && projects.length > 0) {
        portfolioGridList.innerHTML = projects.slice(0, 6).map((p) => `
            <div class="col-xl-6 col-lg-6">
                <div class="rs-portfolio-wrapper">
                    <div class="rs-portfolio-inner portfolio-grid glass-effect-yes">
                        <div class="rs-portfolio-item content-overlay">
                            <div class="rs-portfolio-thumb">
                                <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">
                                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">
                                </a>
                            </div>
                            <div class="rs-portfolio-content">
                                <h5 class="rs-portfolio-title">
                                    <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a>
                                </h5>
                                <span class="rs-portfolio-tag">${escapeHtml(p.tag)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join("");
    }

    // 3c. Portfolio Details Page (?project=...)
    const projRoot = document.getElementById("portfolio-detail-root");
    if (projRoot && projects.length > 0) {
        const params = new URLSearchParams(window.location.search);
        const key = (params.get("project") || projects[0].slug).toLowerCase();
        const idx = Math.max(0, projects.findIndex((item) => item.slug.toLowerCase() === key));
        const p = projects[idx];
        const prev = projects[(idx - 1 + projects.length) % projects.length];
        const next = projects[(idx + 1) % projects.length];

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
        if (prevLink) { prevLink.textContent = prev.shortTitle || prev.title; prevLink.href = `portfolio-details.html?project=${encodeURIComponent(prev.slug)}`; }
        if (prevBtn) prevBtn.href = `portfolio-details.html?project=${encodeURIComponent(prev.slug)}`;
        if (nextLink) { nextLink.textContent = next.shortTitle || next.title; nextLink.href = `portfolio-details.html?project=${encodeURIComponent(next.slug)}`; }
        if (nextBtn) nextBtn.href = `portfolio-details.html?project=${encodeURIComponent(next.slug)}`;
    }

    // ------------------------------------------------------------------
    // 4. Static-friendly Contact Form Handler (WhatsApp + Email)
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

    // ------------------------------------------------------------------
    // 5. Instant Navigation Prefetch on Hover & Idle
    // ------------------------------------------------------------------
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        const prefetched = new Set();
        const prefetchPage = (href) => {
            if (!href || href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
            let url;
            try {
                url = new URL(href, window.location.href);
            } catch (_) {
                return;
            }
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname && !url.search) return;
            if (prefetched.has(url.href)) return;

            prefetched.add(url.href);
            const link = document.createElement("link");
            link.rel = "prefetch";
            link.as = "document";
            link.href = url.href;
            document.head.appendChild(link);
        };

        document.addEventListener("pointerenter", (e) => {
            const anchor = e.target.closest && e.target.closest("a[href]");
            if (anchor) prefetchPage(anchor.getAttribute("href"));
        }, true);

        document.addEventListener("touchstart", (e) => {
            const anchor = e.target.closest && e.target.closest("a[href]");
            if (anchor) prefetchPage(anchor.getAttribute("href"));
        }, { passive: true });

        const warmNav = () => {
            ["index.html", "about.html", "services.html", "portfolio.html", "contact.html"].forEach(prefetchPage);
        };
        if ("requestIdleCallback" in window) {
            window.requestIdleCallback(warmNav, { timeout: 1500 });
        } else {
            window.setTimeout(warmNav, 600);
        }
    }
})();
