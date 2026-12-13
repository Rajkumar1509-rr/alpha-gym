// APEX Athletics — customise this object before presenting to a real gym.
const APEX_CONFIG = {
  whatsappNumber: "", // International format, digits only. Example: 919876543210
  contactEmail: ""    // Optional fallback email address for enquiry requests
};

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  // Pointer glow is decorative and disabled for touch / reduced-motion users.
  if (window.matchMedia("(pointer:fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("pointermove", event => {
      document.documentElement.style.setProperty("--x", event.clientX + "px");
      document.documentElement.style.setProperty("--y", event.clientY + "px");
    }, { passive: true });
  }

  const form = document.getElementById("lead-form");
  const status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const goal = String(data.get("goal") || "").trim();
      const message = `Hello APEX Athletics, I'm ${name}. My phone number is ${phone}. My fitness goal: ${goal}. I'd like to know more about a free trial session.`;

      if (APEX_CONFIG.whatsappNumber) {
        const url = "https://wa.me/" + APEX_CONFIG.whatsappNumber.replace(/\D/g, "") +
          "?text=" + encodeURIComponent(message);
        window.open(url, "_blank", "noopener,noreferrer");
        status.textContent = "Your WhatsApp enquiry is ready. Please send the message to complete your request.";
      } else if (APEX_CONFIG.contactEmail) {
        window.location.href = "mailto:" + encodeURIComponent(APEX_CONFIG.contactEmail) +
          "?subject=" + encodeURIComponent("APEX Athletics — Free session enquiry") +
          "&body=" + encodeURIComponent(message);
        status.textContent = "Your email app has been opened with the enquiry details.";
      } else {
        status.textContent = "Demo mode: add the gym's WhatsApp number or contact email in script.js before launch. No data has been sent or stored.";
      }
    });
  }

  // Subtle entrance motion: GSAP is optional, and content remains visible without it.
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-copy > *", { y: 24, opacity: 0, duration: .8, stagger: .09, ease: "power3.out", delay: .12 });
    if (window.ScrollTrigger) {
      gsap.utils.toArray(".program-card, .manifesto-copy, .coach-note, .membership-panel").forEach(item => {
        gsap.from(item, { y: 34, opacity: 0, duration: .75, ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 86%" } });
      });
    }
  }
});
