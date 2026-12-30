/* ============================================================
   Fuse Bridge Global — Interactive Experience Logic
   ============================================================ */

(function () {
  "use strict";

  // 1. Sticky header border state
  const header = document.getElementById("siteHeader");
  const handleScroll = () => {
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile menu drawer
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // 3. Scroll reveal choreography
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // 4. Case study filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      caseCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 5. Case study data & slide-over drawer
  // Note: Quotes come directly from fusebridge.in. Metric slots are honestly marked TBD for verified client stats.
  const caseStudies = {
    ccc: {
      index: "Case 01 · Branding & Digital Strategy",
      title: "CCC",
      image: "assets/case-ccc.jpg",
      alt: "CCC brand identity and digital showcase",
      challenge: "Position CCC with a cohesive, modern brand identity and dependable digital execution pipeline capable of supporting ambitious growth.",
      strategy: "Built a clean visual direction, structured campaign execution, and aligned digital touchpoints through close collaboration with the CCC leadership team.",
      scope: "Brand Identity · Digital Strategy · Execution Support · Campaign Assets",
      metrics: [
        { value: "Add Verified %", label: "Lead / Inquiry Lift (TBD)" },
        { value: "Add Verified Metric", label: "Delivery Turnaround (TBD)" }
      ],
      quote: "Exceptional results and a fantastic team to work with.",
      author: "Rahul — CCC"
    },
    "moms-recipe": {
      index: "Case 02 · Food D2C & Content",
      title: "Mom's Recipe",
      image: "assets/case-moms-recipe.jpg",
      alt: "Mom's Recipe artisanal food photography",
      challenge: "Elevate an authentic food brand visually so it stands out across digital storefronts, social feeds, and modern retail consumers.",
      strategy: "Delivered a seamless end-to-end brand experience pairing warm editorial food styling with clear storytelling and consistent digital rollout.",
      scope: "Creative Direction · Content & Photography · Social Launch · Brand Experience",
      metrics: [
        { value: "Add Verified %", label: "Engagement / Reach Growth (TBD)" },
        { value: "Add Verified %", label: "Conversion / Order Lift (TBD)" }
      ],
      quote: "A seamless experience from start to finish. Highly recommend!",
      author: "Monica — Mom's Recipe"
    },
    cosally: {
      index: "Case 03 · Product Identity & Web",
      title: "Cosally",
      image: "assets/case-cosally.jpg",
      alt: "Cosally minimalist product visualization",
      challenge: "Create a crisp, contemporary product identity and web presentation strong enough to compete with international lifestyle brands.",
      strategy: "Focused on refined product visualization, minimalist packaging aesthetics, and clean digital hierarchy designed to build instant buyer trust.",
      scope: "Visual Identity · Product Visualization · Web Design · Social Graphics",
      metrics: [
        { value: "Add Verified %", label: "Website Conversion Rate (TBD)" },
        { value: "Add Verified Metric", label: "Time-to-Launch (TBD)" }
      ],
      quote: "Client testimonial slot — add a direct quote from the Cosally team for your global deck.",
      author: "Cosally Team (To Add)"
    },
    "extra-mile": {
      index: "Case 04 · EdTech & Content Engine",
      title: "Extra Mile Learning",
      image: "assets/case-extra-mile.jpg",
      alt: "Extra Mile Learning EdTech workspace",
      challenge: "Clarify Extra Mile Learning's brand voice quickly and establish an efficient digital communication system that resonates with learners.",
      strategy: "Translated core educational strengths into sharp messaging, disciplined content workflows, and responsive creative execution from day one.",
      scope: "Brand Voice · Content Strategy · Digital Design · Social Management",
      metrics: [
        { value: "Add Verified %", label: "Enrollment / Lead Growth (TBD)" },
        { value: "Add Verified Metric", label: "Content Output / Month (TBD)" }
      ],
      quote: "Quick, efficient, and truly understood our brand voice from day one.",
      author: "Naveen — Extra Mile"
    }
  };

  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("caseDrawer");
  const drawerIndex = document.getElementById("drawerIndex");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");

  const openDrawer = (projectKey) => {
    const data = caseStudies[projectKey];
    if (!data) return;
    drawerIndex.textContent = data.index;
    drawerBody.innerHTML = `
      <img src="${data.image}" alt="${data.alt}" class="drawer-image" />
      <div>
        <span class="mono-label">Selected Case Study</span>
        <h3 class="drawer-title" id="drawerTitle">${data.title}</h3>
      </div>
      <div class="drawer-block">
        <h4>The Challenge</h4>
        <p>${data.challenge}</p>
      </div>
      <div class="drawer-block">
        <h4>Our Strategy</h4>
        <p>${data.strategy}</p>
      </div>
      <div class="drawer-block">
        <h4>Scope Delivered</h4>
        <p>${data.scope}</p>
      </div>
      <div class="drawer-block">
        <h4>Verified Impact Slots (Editable Before Publish)</h4>
        <div class="drawer-metrics">
          ${data.metrics
            .map(
              (m) => `
            <div class="metric-slot">
              <strong>${m.value}</strong>
              <span>${m.label}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <blockquote class="drawer-quote">
        “${data.quote}”
        <cite>${data.author}</cite>
      </blockquote>
      <a href="#contact" class="btn btn-primary" id="drawerCta">Build Something Similar ↗</a>
    `;
    const drawerCta = document.getElementById("drawerCta");
    if (drawerCta) drawerCta.addEventListener("click", closeDrawer);

    backdrop.classList.add("open");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    backdrop.classList.remove("open");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  caseCards.forEach((card) => {
    card.addEventListener("click", () => openDrawer(card.dataset.project));
  });
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
  });

  // 6. Services Accordion
  const serviceItems = document.querySelectorAll(".service-item");
  serviceItems.forEach((item) => {
    const trigger = item.querySelector(".service-trigger");
    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      serviceItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".service-trigger").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 7. Currency switcher for pricing tiers
  const currencyBtns = document.querySelectorAll(".currency-btn");
  const tierPrices = document.querySelectorAll(".tier-price");
  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const curr = btn.dataset.currency.toLowerCase();
      currencyBtns.forEach((b) => b.classList.toggle("active", b === btn));
      tierPrices.forEach((el) => {
        el.textContent = el.dataset[curr] || el.dataset.usd;
      });
    });
  });

  // Pre-select tier in contact form when clicking pricing button
  document.querySelectorAll("[data-select-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tierSelect = document.getElementById("clientTier");
      if (tierSelect) tierSelect.value = btn.dataset.selectTier;
    });
  });

  // 8. Live global timezone clocks
  const clocks = [
    { id: "clockIST", tz: "Asia/Kolkata" },
    { id: "clockGST", tz: "Asia/Dubai" },
    { id: "clockLDN", tz: "Europe/London" },
    { id: "clockNYC", tz: "America/New_York" }
  ];

  const updateClocks = () => {
    const now = new Date();
    clocks.forEach(({ id, tz }) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(now);
    });
  };
  updateClocks();
  setInterval(updateClocks, 30000);

  // 9. Discovery Brief Form -> optional Google Sheets CRM webhook
  // Paste your deployed Google Apps Script Web App /exec URL below (see lead-tracking-system/SETUP_AUTOMATION.md)
  const CRM_WEBHOOK_URL = "";

  const form = document.getElementById("briefForm");
  const statusBox = document.getElementById("formStatus");
  const statusText = document.getElementById("formStatusText");
  const statusActions = document.getElementById("formStatusActions");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const email = document.getElementById("clientEmail").value.trim();
      const company = document.getElementById("clientCompany").value.trim() || "Not specified";
      const tier = document.getElementById("clientTier").value;
      const message = document.getElementById("clientMessage").value.trim();

      statusActions.innerHTML = "";

      if (!name || !email || !email.includes("@") || !message) {
        statusText.textContent = "Please fill in your name, a valid work email, and project goals before sending.";
        statusBox.classList.add("visible");
        return;
      }

      const payload = {
        name,
        email,
        company,
        tier,
        message,
        source: "Inbound Web"
      };

      const summary = `Fuse Bridge Discovery Brief\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nTier: ${tier}\nGoals: ${message}`;

      if (CRM_WEBHOOK_URL) {
        statusText.textContent = "Sending your brief to Fuse Bridge...";
        statusBox.classList.add("visible");
        try {
          await fetch(CRM_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
          statusText.innerHTML = `<strong>Thanks, ${name}!</strong> Your brief was logged straight into our team pipeline. We will reply within one business day.`;
        } catch (err) {
          statusText.innerHTML = `<strong>Brief captured locally.</strong> Webhook delivery hit an error—please use the email button below so we don't miss your inquiry.`;
        }
      } else {
        statusText.innerHTML = `<strong>Brief captured for preview!</strong> Paste your Apps Script <code>/exec</code> URL into <code>CRM_WEBHOOK_URL</code> in <code>app.js</code> to send submissions directly into Google Sheets.`;
      }

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-secondary btn-sm";
      copyBtn.style.color = "#f4f1ea";
      copyBtn.style.borderColor = "#4e4a43";
      copyBtn.textContent = "Copy Brief Summary";
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(() => {
            copyBtn.textContent = "Copied ✓";
          });
        }
      });

      const mailLink = document.createElement("a");
      mailLink.className = "btn btn-accent btn-sm";
      mailLink.href = `mailto:fusebridge@gmail.com?subject=${encodeURIComponent("Global Project Brief — " + company)}&body=${encodeURIComponent(summary)}`;
      mailLink.textContent = "Open in Email App ↗";

      statusActions.appendChild(copyBtn);
      statusActions.appendChild(mailLink);
      statusBox.classList.add("visible");
      form.reset();
    });
  }
})();
