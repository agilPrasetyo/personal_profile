(function () {
    "use strict";

    const profile = window.AGIL_PROFILE || {
        CV_DOWNLOAD_URL: "/cv-agil-prasetyo.pdf",
        GITHUB_URL: "https://github.com/YOUR_GITHUB_USERNAME",
        LINKEDIN_URL: "https://linkedin.com/in/YOUR_LINKEDIN_USERNAME",
        EMAIL: "agil40728@gmail.com"
    };

    // ------------------------------------------------------------------
    // 1. Hydrate Centralized Profile Links Across All Pages
    // ------------------------------------------------------------------
    document.querySelectorAll("[data-profile-link]").forEach(function (el) {
        const key = el.getAttribute("data-profile-link");
        if (key === "cv" && profile.CV_DOWNLOAD_URL) {
            el.setAttribute("href", profile.CV_DOWNLOAD_URL);
        } else if (key === "github" && profile.GITHUB_URL) {
            el.setAttribute("href", profile.GITHUB_URL);
        } else if (key === "linkedin" && profile.LINKEDIN_URL) {
            el.setAttribute("href", profile.LINKEDIN_URL);
        } else if (key === "email" && profile.EMAIL) {
            el.setAttribute("href", "mailto:" + profile.EMAIL);
        }
    });

    document.querySelectorAll("[data-profile-email-text]").forEach(function (el) {
        if (profile.EMAIL) el.textContent = profile.EMAIL;
    });

    // ------------------------------------------------------------------
    // 2. Portfolio Rendering & Case Study Details (from assets/data/projects.js)
    // ------------------------------------------------------------------
    const projects = Array.isArray(window.AGIL_PROJECTS) ? window.AGIL_PROJECTS : [];

    function renderStackPills(pills, limit) {
        const items = Array.isArray(pills) ? pills.slice(0, limit || pills.length) : [];
        return items.map((tag) => `<span class="agil-pill">${escapeHtml(tag)}</span>`).join("");
    }

    // 2a. Homepage Recent Work Grid (index.html)
    const homePortfolioGrid = document.getElementById("home-portfolio-grid");
    if (homePortfolioGrid && projects.length > 0) {
        const homeItems = projects.filter((p) => p.featuredOnHome).slice(0, 4);
        homePortfolioGrid.innerHTML = homeItems.map((p) => `
            <article class="agil-case-card wow fadeInUp" data-wow-duration="0.8s">
                <a class="agil-case-thumb" href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">
                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">
                </a>
                <div class="agil-case-body">
                    <div>
                        <h5 class="agil-case-title">
                            <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a>
                        </h5>
                        <div class="agil-pill-list">
                            ${renderStackPills(p.stackPills, 4)}
                        </div>
                        <p class="agil-case-summary">${escapeHtml(p.summary)}</p>
                    </div>
                    <div class="agil-case-actions">
                        <a href="${escapeHtml(p.demoUrl || "#demo-placeholder")}" class="agil-card-btn agil-card-btn-primary">Live Demo</a>
                        <a href="${escapeHtml(p.repoUrl || "#repo-placeholder")}" class="agil-card-btn agil-card-btn-outline">Repo</a>
                        <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}" class="agil-card-btn agil-card-btn-outline">Case Study</a>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // 2b. Portfolio Page 6 Mini Case Study Cards (portfolio.html)
    const portfolioGridList = document.getElementById("portfolio-grid-list");
    if (portfolioGridList && projects.length > 0) {
        portfolioGridList.innerHTML = projects.slice(0, 6).map((p) => `
            <div class="col-xl-6 col-lg-6">
                <article class="agil-case-card">
                    <a class="agil-case-thumb" href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">
                        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">
                    </a>
                    <div class="agil-case-body">
                        <div>
                            <h5 class="agil-case-title">
                                <a href="portfolio-details.html?project=${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a>
                            </h5>
                            <div class="agil-pill-list">
                                ${renderStackPills(p.stackPills)}
                            </div>
                            <p class="agil-case-summary"><strong>Problem &amp; Solution:</strong> ${escapeHtml(p.problemSolution || p.summary)}</p>
                            <p class="agil-case-impact"><strong>Impact:</strong> ${escapeHtml(p.impact || "")}</p>
                        </div>
                        <div class="agil-case-actions">
                            <a href="${escapeHtml(p.demoUrl || "#demo-placeholder")}" class="agil-card-btn agil-card-btn-primary">Live Demo</a>
                            <a href="${escapeHtml(p.repoUrl || "#repo-placeholder")}" class="agil-card-btn agil-card-btn-outline">GitHub / Case Study</a>
                        </div>
                    </div>
                </article>
            </div>
        `).join("");
    }

    // 2c. Portfolio Details Case Study Page (?project=...)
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
        setTxt("proj-summary", p.problemSolution || p.summary);
        setTxt("proj-impact", p.impact || "");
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

        const demoEl = document.getElementById("proj-demo-link");
        const repoEl = document.getElementById("proj-repo-link");
        if (demoEl) demoEl.setAttribute("href", p.demoUrl || "#demo-placeholder");
        if (repoEl) repoEl.setAttribute("href", p.repoUrl || "#repo-placeholder");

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
    // 3. Static-Friendly Contact Form Handler (Email & LinkedIn)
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

            const recipientEmail = profile.EMAIL || contactForm.getAttribute("data-recipient-email") || "agil40728@gmail.com";
            const topicLabel = subject && subject !== "Inquiry Topic" ? subject : "Remote Engineering Inquiry";

            const mailSubject = encodeURIComponent(`${topicLabel} from ${name}`);
            const plainText =
                `Hello Agil Prasetyo,\n\n` +
                `Name: ${name}\nEmail: ${email}\nContact / Company: ${phone}\nTopic: ${topicLabel}\n\nMessage:\n${message}`;
            const mailBody = encodeURIComponent(plainText);

            formMessages.classList.add("success");
            formMessages.innerHTML =
                `Thank you, <strong>${escapeHtml(name)}</strong>. Ready to send your message: ` +
                `<a href="mailto:${escapeHtml(recipientEmail)}?subject=${mailSubject}&body=${mailBody}" style="text-decoration:underline;font-weight:700;margin-right:12px;">Open Email Client</a>` +
                `<a href="${escapeHtml(profile.LINKEDIN_URL)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Connect on LinkedIn</a>`;

            contactForm.reset();
        }, true);
    }

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    // ------------------------------------------------------------------
    // 4. Fast Navigation Prefetch on Hover & Idle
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
            ["index.html", "about.html", "portfolio.html", "contact.html"].forEach(prefetchPage);
        };
        if ("requestIdleCallback" in window) {
            window.requestIdleCallback(warmNav, { timeout: 1500 });
        } else {
            window.setTimeout(warmNav, 600);
        }
    }
})();
