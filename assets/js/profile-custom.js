(function () {
    "use strict";

    // Handle one-page portfolio, service, and blog detail modals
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

        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
    });

    // Close modal cleanly and scroll when clicking an in-page anchor inside #detailModalAction
    const detailActionBtn = document.getElementById("detailModalAction");
    if (detailActionBtn) {
        detailActionBtn.addEventListener("click", function (e) {
            const href = detailActionBtn.getAttribute("href") || "";
            if (href.startsWith("#")) {
                e.preventDefault();
                const modalEl = document.getElementById("detailModal");
                if (modalEl && typeof bootstrap !== "undefined") {
                    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
                }
                const target = document.querySelector(href);
                if (target) {
                    setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 200);
                }
            }
        });
    }

    // Static-friendly contact form handler with Email + WhatsApp options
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
            const message = (contactForm.querySelector("#m")?.value || "").trim();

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
                `Hello Firdaus Agil Prasetyo,\n\n` +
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
