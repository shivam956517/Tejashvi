/* ===========================
   Sticky Header Shadow
=========================== */
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 6px 20px rgba(74,21,25,0.15)";
    } else {
        header.style.boxShadow = "0 2px 0 #e8a33d";
    }
});

/* ===========================
   Mobile Nav Toggle
=========================== */
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const navOverlay = document.getElementById("navOverlay");

function closeMobileNav() {
    siteNav.classList.remove("open");
    navOverlay.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.querySelector("i").className = "fa-solid fa-bars";
}

function openMobileNav() {
    siteNav.classList.add("open");
    navOverlay.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.querySelector("i").className = "fa-solid fa-xmark";
}

if (navToggle && siteNav && navOverlay) {
    navToggle.addEventListener("click", () => {
        siteNav.classList.contains("open") ? closeMobileNav() : openMobileNav();
    });

    navOverlay.addEventListener("click", closeMobileNav);

    siteNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 860) closeMobileNav();
    });
}

/* ===========================
   Smooth Scroll
=========================== */
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        if (this.hash !== "") {
            const target = document.querySelector(this.hash);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});

/* ===========================
   Scroll Reveal Animation
=========================== */
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});

/* ===========================
   Gallery / Room Image Zoom
=========================== */
document.querySelectorAll(".gallery .arch-frame").forEach(frame => {
    frame.addEventListener("click", function () {
        this.classList.toggle("zoom");
    });
});

/* ===========================
   Back To Top Button
=========================== */
const topBtn = document.createElement("button");
topBtn.innerHTML = "&uarr;";
topBtn.id = "topBtn";
topBtn.setAttribute("aria-label", "Back to top");
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===========================
   Active Navigation
=========================== */
const navLinks = document.querySelectorAll("nav ul li a[href^='#']");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 180;
        if (window.scrollY >= sectionTop && section.id) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* ===========================
   Send Contact Form to WhatsApp
=========================== */
function sendToWhatsApp() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || phone === "" || message === "") {
        alert("Please fill all fields before sending.");
        return;
    }

    const whatsappNumber = "917052746535";
    const textMsg = `Hello Tejashvi Palace,%0A%0A` +
        `*Name:* ${encodeURIComponent(name)}%0A` +
        `*Phone:* ${encodeURIComponent(phone)}%0A` +
        `*Message:* ${encodeURIComponent(message)}`;

    const url = `https://wa.me/${whatsappNumber}?text=${textMsg}`;
    window.open(url, "_blank");
}

/* ===========================
   Welcome Message
=========================== */
window.addEventListener("load", () => {
    console.log("Welcome to Tejashvi Palace");
});

/* ===========================================================
   AI WhatsApp Chat Assistant
   A rule-based front-desk assistant that answers common
   questions instantly, then hands the conversation off to a
   real person on WhatsApp for anything it can't cover.
=========================================================== */
(function () {
    const toggleBtn = document.getElementById("chatToggleBtn");
    const popup = document.getElementById("chatPopup");
    const closeBtn = document.getElementById("chatCloseBtn");
    const messagesEl = document.getElementById("chatMessages");
    const quickReplies = document.getElementById("chatQuickReplies");
    const inputForm = document.getElementById("chatInputForm");
    const input = document.getElementById("chatInput");
    const whatsappHandoff = document.getElementById("chatWhatsappHandoff");

    if (!toggleBtn || !popup) return;

    const WHATSAPP_NUMBER = "917052746535";
    const transcript = [];

    const knowledgeBase = {
        rooms: {
            keywords: ["room", "stay", "book a room", "price", "pricing", "cost", "rate", "tariff", "deluxe", "executive"],
            reply: "We offer two room types: the Deluxe Room (AC, TV, WiFi, attached bathroom) and the Executive Room (premium interior, room service, AC, free parking). For current rates and availability, I'll connect you with our team on WhatsApp."
        },
        capacity: {
            keywords: ["capacity", "guests", "how many people", "seat", "seating", "hall size", "lawn size"],
            reply: "Our indoor AC banquet hall seats up to 600 guests, the marriage lawn holds up to 1500, and our floating capacity for larger events is 2000 guests."
        },
        facilities: {
            keywords: ["facility", "facilities", "amenities", "wifi", "parking", "power backup", "mandap", "catering", "decoration"],
            reply: "Facilities include an AC banquet hall, free WiFi, luxury rooms & suites, professional catering, large parking, a traditional mandap, 24×7 power backup, decoration support and a conference hall."
        },
        location: {
            keywords: ["location", "address", "where", "timing", "check-in", "check in", "check-out", "check out", "directions", "map"],
            reply: "We're located near Lar Thana, Lar Bazar Thana Road, Lar, Deoria, Uttar Pradesh - 274502. Check-in is 12:00 PM and check-out is 11:00 AM."
        },
        services: {
            keywords: ["service", "wedding", "conference", "birthday", "party", "event", "banquet"],
            reply: "We host weddings, receptions, conferences, birthday parties and private events, with catering, décor support and 24/7 room service included."
        },
        contact: {
            keywords: ["contact", "phone", "number", "call", "reach"],
            reply: "You can call or WhatsApp us directly at +91 70527 46535 — or tap \"Continue on WhatsApp\" below and I'll bring this conversation over for you."
        },
        greeting: {
            keywords: ["hi", "hello", "hey", "namaste"],
            reply: "Hello! I can help with rooms & pricing, event capacity, facilities, or our location and timings. What would you like to know?"
        }
    };

    const fallbackReply = "I don't have an instant answer for that, but our team can help right away on WhatsApp — tap \"Continue on WhatsApp\" and I'll pass along your question.";

    function addMessage(text, sender) {
        const bubble = document.createElement("div");
        bubble.className = "chat-msg " + sender;
        bubble.textContent = text;
        messagesEl.appendChild(bubble);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        transcript.push((sender === "user" ? "Q: " : "A: ") + text);
    }

    function matchIntent(text) {
        const lower = text.toLowerCase();
        for (const key in knowledgeBase) {
            if (knowledgeBase[key].keywords.some(word => lower.includes(word))) {
                return knowledgeBase[key].reply;
            }
        }
        return null;
    }

    function botRespond(userText) {
        const reply = matchIntent(userText) || fallbackReply;
        setTimeout(() => addMessage(reply, "bot"), 350);
    }

    function openChat() {
        popup.classList.add("open");
        toggleBtn.classList.add("open");
        if (messagesEl.children.length === 0) {
            addMessage("Namaste! I'm the Tejashvi Palace assistant. Ask me about rooms, capacity, facilities or location — or use the buttons below.", "bot");
        }
        input.focus();
    }

    function closeChat() {
        popup.classList.remove("open");
        toggleBtn.classList.remove("open");
    }

    toggleBtn.addEventListener("click", () => {
        popup.classList.contains("open") ? closeChat() : openChat();
    });

    closeBtn.addEventListener("click", closeChat);

    quickReplies.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-topic]");
        if (!btn) return;
        const topic = btn.dataset.topic;
        addMessage(btn.textContent, "user");
        setTimeout(() => addMessage(knowledgeBase[topic].reply, "bot"), 350);
    });

    inputForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (text === "") return;
        addMessage(text, "user");
        botRespond(text);
        input.value = "";
    });

    whatsappHandoff.addEventListener("click", () => {
        const summary = transcript.length
            ? transcript.slice(-6).join("\n")
            : "I'd like to know more.";
        const fullText = "Hi, continuing my chat from your website:\n\n" + summary;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
        window.open(url, "_blank");
    });
})();
