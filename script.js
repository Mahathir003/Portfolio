(function () {
  const root = document.documentElement;

  // 1. Monochrome Theme Toggle (Noir ↔ Ivory)
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const savedTheme = localStorage.getItem("mmm-theme");

  if (savedTheme === "ivory" || savedTheme === "noir") {
    root.setAttribute("data-theme", savedTheme);
  }

  function syncThemeLabel() {
    const current = root.getAttribute("data-theme") || "noir";
    themeLabel.textContent = current === "noir" ? "Ivory" : "Noir";
  }
  syncThemeLabel();

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "noir" ? "ivory" : "noir";
    root.setAttribute("data-theme", next);
    localStorage.setItem("mmm-theme", next);
    syncThemeLabel();
  });

  // 2. Mobile menu toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });

  // 3. Live Dhaka (BST · UTC+6) clock
  const clockDesktop = document.getElementById("dhaka-clock");
  const clockMobile = document.getElementById("dhaka-clock-mobile");

  function updateClock() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const text = `BD · ${fmt.format(new Date())} BST`;
      if (clockDesktop) clockDesktop.textContent = text;
      if (clockMobile) clockMobile.textContent = text;
    } catch {
      if (clockDesktop) clockDesktop.textContent = "BD · UTC+6";
      if (clockMobile) clockMobile.textContent = "BD · UTC+6";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 4. Screenshot switcher tabs (cross-fade preloaded images)
  document
    .querySelectorAll("[data-swap-group][data-swap-index]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-swap-group");
        const index = btn.getAttribute("data-swap-index");

        document
          .querySelectorAll(`[data-shot-group="${group}"]`)
          .forEach((img) => {
            img.classList.toggle(
              "is-active",
              img.getAttribute("data-shot-index") === index,
            );
          });

        btn.parentElement
          .querySelectorAll("[data-swap-group]")
          .forEach((tab) => {
            tab.classList.remove("active");
          });
        btn.classList.add("active");
      });
    });

  // 5. Category filter tabs (StudioSpace is excluded from AI)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectRows = document.querySelectorAll("#flagship-list article");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectRows.forEach((row) => {
        const tags = (row.getAttribute("data-tags") || "").split(" ");
        row.style.display =
          filter === "all" || tags.includes(filter) ? "" : "none";
      });
    });
  });

  // 6. Case Study Modal
  const CASES = {
    greenloop: {
      eyebrow: "Case Study 01 — Dec 2026 · Full-Stack Platform",
      title: "GreenLoop",
      gallery: [
        {
          src: "https://i.ibb.co/C5FmGcgW/greenloop-services.jpg",
          caption: "Smart Waste Collection Services & Eco AI",
        },
      ],
      summary:
        "A three-role smart waste collection and recycling management platform connecting customers, collection operators, and administrators in one cohesive Next.js 15 & Express 4 architecture.",
      highlights: [
        "Three dedicated portals (/dashboard, /operator, /admin) guarded by role-based access control and Lax first-party auth proxy cookies.",
        "Full pickup lifecycle: request submission, admin approval/rejection, operator scheduling, collection, fee finalization, and recycling completion tracking.",
        "Integrated Stripe Checkout with raw-body webhooks plus Cloudinary image uploads handled via Multer.",
        "Built-in GreenLoop AI assistant powered by Gemini API, dynamically grounded with live pricing and examples from active MongoDB waste categories.",
      ],
      api: "Models (7): User · WasteCategory · ServiceArea · RecyclingCenter · CollectionRequest · Payment · Notification\nRoutes: /api/auth/* · /api/public/* · /api/profile · /api/customer/* · /api/operator/* · /api/admin/* · /api/payments/* · /api/upload · /api/ai/chat · /api/notifications",
      stack: [
        "Next.js 15",
        "React 19",
        "Express 4",
        "Mongoose 8",
        "Better Auth",
        "Stripe 17",
        "Cloudinary",
        "Gemini AI",
        "Recharts",
        "Zod",
      ],
      links: [
        {
          label: "Live Demo ↗",
          url: "https://greenloop-client.vercel.app",
          primary: true,
        },
        {
          label: "Client Repo",
          url: "https://github.com/Mahathir003/Greenloop-client",
        },
        {
          label: "Server Repo",
          url: "https://github.com/Mahathir003/Greenloop-server",
        },
      ],
    },
    salonbook: {
      eyebrow: "Case Study 02 — Dec 2026 · Booking & Payments",
      title: "SalonBook",
      gallery: [
        {
          src: "https://i.ibb.co/rR3KWwhs/salonbook-services.jpg",
          caption: "Services Catalog",
        },
        {
          src: "https://i.ibb.co/chtxhnsF/salonbook-admin.jpg",
          caption: "Admin Overview",
        },
      ],
      summary:
        "A full-stack salon appointment booking platform combining conflict-free scheduling, Better Auth + JWT security, Stripe Checkout webhooks, ImgBB uploads, and a safe one-click portfolio demo experience.",
      highlights: [
        "Prevents double-booking at both application and database layers via slot validation and a MongoDB unique partial index.",
        "Session-verified JWT exchange (POST /api/auth/token) plus role middleware blocking unauthorized roles and disabled accounts.",
        "Atomic Stripe webhook fulfillment verifies raw-body signatures and upserts Transaction records so retried events never duplicate.",
        "Restricted Demo Customer mode (POST /api/auth/demo) lets recruiters preview the full dashboard with payments disabled and active test bookings capped at 5.",
      ],
      api: "Models (4): User · Service · Appointment · Transaction (+ Better Auth collections)\nRoutes: /api/auth/* · /api/services/* · /api/appointments/* · /api/payments/* (incl. /webhook) · /api/users/* · /api/dashboard/*",
      stack: [
        "Next.js 16",
        "React 19",
        "Tailwind v4",
        "Express 4",
        "Mongoose 8",
        "Better Auth 1.7",
        "Stripe 17",
        "JWT",
        "Axios",
        "ImgBB",
      ],
      links: [
        {
          label: "Live Demo ↗",
          url: "https://salonbook-client-mauve.vercel.app",
          primary: true,
        },
        {
          label: "Client Repo",
          url: "https://github.com/Mahathir003/salonbook-client",
        },
        {
          label: "Server Repo",
          url: "https://github.com/Mahathir003/salonbook-server",
        },
      ],
    },
    studiospace: {
      eyebrow: "Case Study 03 — Dec 2026 · Marketplace & Security",
      title: "StudioSpace",
      gallery: [
        {
          src: "https://i.ibb.co/Jj9W5RQq/studiospace-hero.jpg",
          caption: "Hero View (Dark Mode)",
        },
        {
          src: "https://i.ibb.co/fz40JzTr/studiospace-explore.jpg",
          caption: "Explore Creative Studios",
        },
      ],
      summary:
        "A peer-to-peer marketplace for booking and hosting photography lofts, sound stages, podcast rooms, music suites, and art workshops—engineered with Express 5, TypeScript 6, and a hardened security posture.",
      highlights: [
        "Dual Guest & Host architecture: every signed-in account can browse & book spaces (/my-bookings) and manage listings & incoming requests (/my-listings).",
        "First-party Next.js OAuth proxy keeps Better-Auth state and session cookies on the client domain, preventing cross-domain state mismatch errors.",
        "Server-side pricing recalculation, past-date rejection, double-booking conflict checks on creation & approval, regex-escaped search, and strict field allowlists.",
        "Privacy & HTTP hardening: ownerEmail stripped from public reads, x-powered-by disabled, 1mb payload cap, HSTS, X-Frame-Options: DENY, and nosniff.",
      ],
      api: "Database: Native MongoDB driver\nRoutes: /api/auth/*splat · POST /api/jwt · POST /api/logout · /api/studios (GET, /mine, /:id, POST, PATCH, DELETE) · /api/bookings (GET, /incoming, POST, PATCH)",
      stack: [
        "Next.js 16",
        "React 19",
        "shadcn/ui",
        "Express 5",
        "TypeScript 6",
        "MongoDB",
        "Better Auth",
        "next-themes",
        "Swiper",
        "ImgBB",
      ],
      links: [
        {
          label: "Live Demo ↗",
          url: "https://studiospace-client-blush.vercel.app",
          primary: true,
        },
        {
          label: "Client Repo",
          url: "https://github.com/Mahathir003/studiospace-client",
        },
        {
          label: "Server Repo",
          url: "https://github.com/Mahathir003/studiospace-server",
        },
      ],
    },
  };

  const modal = document.getElementById("case-modal");
  const caseEyebrow = document.getElementById("case-eyebrow");
  const caseTitle = document.getElementById("case-title");
  const caseGallery = document.getElementById("case-gallery");
  const caseSummary = document.getElementById("case-summary");
  const caseHighlights = document.getElementById("case-highlights");
  const caseApi = document.getElementById("case-api");
  const caseStack = document.getElementById("case-stack");
  const caseLinks = document.getElementById("case-links");

  function openCase(key) {
    const data = CASES[key];
    if (!data) return;

    caseEyebrow.textContent = data.eyebrow;
    caseTitle.textContent = data.title;

    if (data.gallery.length > 0) {
      caseGallery.classList.remove("hidden", "cols-2");
      if (data.gallery.length > 1) caseGallery.classList.add("cols-2");
      caseGallery.innerHTML = data.gallery
        .map(
          (g) => `
          <figure>
            <img src="${g.src}" alt="${g.caption}" />
            <figcaption>${g.caption}</figcaption>
          </figure>`,
        )
        .join("");
    } else {
      caseGallery.classList.add("hidden");
      caseGallery.innerHTML = "";
    }

    caseSummary.textContent = data.summary;
    caseHighlights.innerHTML = data.highlights
      .map((h) => `<li><span class="dash">—</span> ${h}</li>`)
      .join("");
    caseApi.innerHTML = data.api.replace(/\n/g, "<br/>");
    caseStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join("");
    caseLinks.innerHTML = data.links
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="${l.primary ? "btn-primary" : "btn-outline"} btn-sm">${l.label}</a>`,
      )
      .join("");

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCase() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-case]").forEach((btn) => {
    btn.addEventListener("click", () =>
      openCase(btn.getAttribute("data-case")),
    );
  });
  document.getElementById("case-close").addEventListener("click", closeCase);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCase();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCase();
  });

  // 7. Copy email toast
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer;

  copyBtn.addEventListener("click", async () => {
    const email = "mahathirmahi03@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });

  // 8. Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
