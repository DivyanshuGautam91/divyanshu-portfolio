(() => {
  "use strict";

  const FRAME_DIR = "frames/30fps";
  const SOURCE_FRAME_COUNT = 120;
  const SMOOTHING_LAMBDA = 14; // Higher = snappier, lower = silkier lag
  const VERTICAL_ANCHOR = 0.15; // Preserves top of hair on ultra-wide viewports

  // Single source of truth for Featured Project cards and modal details
  const PROJECT_DATA = [
    {
      id: "bank-loan",
      tag: "Data Analytics / Business Intelligence",
      title: "Bank Loan Portfolio Analysis",
      shortDescription:
        "Analyzed 38,576 bank loan records using Python, PostgreSQL, and Power BI to evaluate lending performance, loan quality, and repayment trends.",
      summary:
        "Analyzed 38,576 bank loan records using Python, PostgreSQL, and Power BI to evaluate lending performance, loan quality, and repayment trends. Developed SQL-based reporting and a multi-page Power BI dashboard with interactive KPIs.",
      image: "assets/bankloan.png",
      imageAlt: "Bank Loan Analysis Executive Summary Power BI dashboard showing 38.6K applications, $435.8M funded, and 86.2% good loan rate",
      mediaTheme: "media-dark",
      tech: ["Python", "SQL", "PostgreSQL", "Power BI", "DAX"],
      kpis: [
        { value: "38.6K", label: "Total Loan Applications" },
        { value: "$435.8M", label: "Total Funded Amount" },
        { value: "$473.1M", label: "Total Amount Received" },
        { value: "12.0%", label: "Avg. Interest Rate" },
        { value: "86.2%", label: "Good Loan Rate" },
        { value: "13.8%", label: "Bad Loan Rate" },
      ],
      highlights: [
        "Cleaned and transformed banking records.",
        "Developed 74 SQL queries for analysis and reporting.",
        "Created interactive loan performance dashboards.",
        "Used DAX measures for month-to-date and month-over-month analysis.",
        "Visualized good versus bad loan performance.",
      ],
      githubUrl: "https://github.com/DivyanshuGautam91/Bank-Loan-Portfolio-Analysis",
      secondaryUrl: "https://youtu.be/R9Vc-L-WIes",
      secondaryLabel: "Watch Demo",
    },
    {
      id: "customer-behavior",
      tag: "Data Analytics / Customer Insights",
      title: "Customer Shopping Behavior Analysis",
      shortDescription:
        "Analyzed 3,900+ retail shopping records to understand purchasing patterns, sales performance, subscriptions, and product category trends.",
      summary:
        "Analyzed 3,900+ retail shopping records to understand customer purchasing patterns, sales performance, subscriptions, and product category trends using Python, SQL, PostgreSQL, and Power BI.",
      image: "assets/customer.png",
      imageAlt: "Customer Behavior Power BI dashboard showing 3.9K customers, $59.76 average purchase amount, and 3.75 average rating",
      mediaTheme: "media-warm-light",
      tech: ["Python", "Pandas", "SQL", "PostgreSQL", "Power BI"],
      kpis: [
        { value: "3.9K", label: "Customers" },
        { value: "$59.76", label: "Avg. Purchase Amount" },
        { value: "3.75", label: "Avg. Review Rating" },
        { value: "89.1 days", label: "Avg. Purchase Frequency" },
        { value: "27% / 73%", label: "Subscription Split (Yes / No)" },
      ],
      highlights: [
        "Cleaned and analyzed retail shopping records.",
        "Developed 17 SQL queries.",
        "Created customer segmentation and purchasing analysis.",
        "Visualized sales and revenue by product category.",
        "Compared subscription behavior and age-group performance.",
      ],
      githubUrl: "https://github.com/DivyanshuGautam91/Customer-Shopping-Behavior-Analysis",
      secondaryUrl: "https://youtu.be/CUjdC28ZKxU",
      secondaryLabel: "Watch Demo",
    },
    {
      id: "fifa-world-cup",
      tag: "Sports Analytics / Business Intelligence",
      title: "FIFA World Cup Analytics Dashboard",
      shortDescription:
        "Interactive Power BI dashboard exploring FIFA World Cup history (1930–2022), team statistics, host countries, and the scheduled 2026 tournament.",
      summary:
        "Developed an interactive Power BI dashboard exploring FIFA World Cup history, tournament performance, team statistics, host countries, and the scheduled 2026 tournament.",
      image: "assets/fifa.png",
      imageAlt: "FIFA World Cup Analytics 1930-2026 Power BI dashboard showing 22 tournaments, 964 matches, 3K goals, and 104 scheduled 2026 matches",
      mediaTheme: "media-dark",
      tech: ["Power BI", "DAX", "Power Query"],
      kpis: [
        { value: "22", label: "Historical Tournaments (1930–2022)" },
        { value: "964", label: "Historical Matches" },
        { value: "3,000+", label: "Historical Goals" },
        { value: "42.73K", label: "Avg. Attendance" },
        { value: "104", label: "Scheduled Matches (2026)" },
      ],
      highlights: [
        "Analyzed historical World Cup results.",
        "Designed interactive country and tournament filters.",
        "Used DAX for analytical calculations.",
        "Visualized title-winning nations and tournament trends.",
        "Included scheduled 2026 matches as future fixtures rather than completed results.",
      ],
      githubUrl: "https://github.com/DivyanshuGautam91/FIFA-World-Cup-Analytics-Dashboard-Power-BI-DAX",
      secondaryUrl: "https://youtu.be/pI8C_8o-Uhw",
      secondaryLabel: "Watch Demo",
    },
    {
      id: "nutrikid",
      tag: "Full Stack Web Development / AI Integration",
      title: "NutriKid — AI-Powered Child Nutrition Platform",
      shortDescription:
        "Full-stack web application for personalized child nutrition combining meal recommendations, recipe customization, and an AI chatbot assistant.",
      summary:
        "Developed a full-stack web application focused on personalized nutrition for children, combining meal recommendations, recipe customization, and AI-powered nutrition assistance.",
      image: "assets/nutrikid.png",
      imageAlt: "NutriKid web application showing personalized nutrition homepage and AI health tips chatbot panel",
      mediaTheme: "media-white",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Google Gemini API"],
      kpis: [],
      highlights: [
        "Created a responsive frontend using React.",
        "Built backend functionality using Node.js and Express.",
        "Integrated MongoDB for application data.",
        "Developed REST API integrations.",
        "Integrated Google Gemini AI for nutrition assistance.",
        "Built an AI-powered chatbot for nutrition-related queries.",
      ],
      githubUrl: "https://github.com/DivyanshuGautam91/NutriKid",
      secondaryUrl: "https://nutri-kid.vercel.app/",
      secondaryLabel: "Live Website",
    },
  ];

  // Skip exact 24fps→30fps pulldown duplicate frames (frame_0003, 0008, ..., 0118)
  const framePaths = [];
  for (let i = 1; i <= SOURCE_FRAME_COUNT; i++) {
    if ((i - 3) % 5 === 0) continue;
    const padded = String(i).padStart(4, "0");
    framePaths.push(`${FRAME_DIR}/frame_${padded}.png`);
  }

  const totalFrames = framePaths.length;
  const frames = new Array(totalFrames).fill(null);

  const canvas = document.getElementById("frame-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const bgOverlay = document.getElementById("bg-overlay");
  const heroStage = document.getElementById("hero-headline-stage");
  const siteHeader = document.getElementById("site-header");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isNarrowViewport = () => window.innerWidth < 768;

  let canvasWidth = 0;
  let canvasHeight = 0;
  let currentFrame = 0;
  let targetFrame = 0;
  let currentProgress = 0;
  let targetProgress = 0;
  let lastRenderedIndex = -1;
  let rafId = null;
  let lastTimestamp = 0;

  function getScrollProgress() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return 0;
    const y = window.scrollY || window.pageYOffset || 0;
    return Math.min(1, Math.max(0, y / maxScroll));
  }

  function resizeCanvas() {
    const maxDpr = isNarrowViewport() ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvasWidth = width;
    canvasHeight = height;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    targetFrame = targetProgress * (totalFrames - 1);
    currentFrame = targetFrame;

    lastRenderedIndex = -1;
    renderFrame(Math.round(currentFrame));
    updateScrollEffects(currentProgress);
  }

  function findNearestLoadedFrame(targetIndex) {
    if (frames[targetIndex]) return targetIndex;

    for (let offset = 1; offset < totalFrames; offset++) {
      const before = targetIndex - offset;
      if (before >= 0 && frames[before]) return before;

      const after = targetIndex + offset;
      if (after < totalFrames && frames[after]) return after;
    }

    return -1;
  }

  function drawCover(img) {
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    if (!imgWidth || !imgHeight || !canvasWidth || !canvasHeight) return;

    const imgRatio = imgWidth / imgHeight;
    const viewRatio = canvasWidth / canvasHeight;

    let drawWidth;
    let drawHeight;
    let offsetX;
    let offsetY;

    if (viewRatio > imgRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) * VERTICAL_ANCHOR;
    } else {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) * 0.5;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }

  function renderFrame(requestedIndex) {
    const clamped = Math.min(totalFrames - 1, Math.max(0, requestedIndex));
    const drawIndex = findNearestLoadedFrame(clamped);
    if (drawIndex === -1 || drawIndex === lastRenderedIndex) return;

    drawCover(frames[drawIndex]);
    lastRenderedIndex = drawIndex;
  }

  function updateScrollEffects(progress) {
    const y = window.scrollY || window.pageYOffset || 0;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", y > 36);
    }

    if (bgOverlay) {
      const midWeight = Math.sin(progress * Math.PI);
      bgOverlay.style.opacity = (0.58 + midWeight * 0.16).toFixed(3);
    }

    if (heroStage && !reducedMotionQuery.matches) {
      const heroShift = Math.min(y, 700);
      const translateY = heroShift * -0.18;
      const opacity = Math.max(0, 1 - heroShift / 580);
      heroStage.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      heroStage.style.opacity = opacity.toFixed(3);
    } else if (heroStage) {
      heroStage.style.transform = "";
      heroStage.style.opacity = "";
    }
  }

  function animate(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
    lastTimestamp = timestamp;

    if (reducedMotionQuery.matches) {
      currentProgress = targetProgress;
      currentFrame = 0;
    } else {
      const alpha = 1 - Math.exp(-SMOOTHING_LAMBDA * dt);
      currentProgress += (targetProgress - currentProgress) * alpha;
      currentFrame += (targetFrame - currentFrame) * alpha;
    }

    const settled =
      Math.abs(targetFrame - currentFrame) < 0.005 &&
      Math.abs(targetProgress - currentProgress) < 0.0002;

    if (settled) {
      currentProgress = targetProgress;
      currentFrame = reducedMotionQuery.matches ? 0 : targetFrame;
    }

    renderFrame(Math.round(currentFrame));
    updateScrollEffects(currentProgress);

    if (!settled) {
      rafId = window.requestAnimationFrame(animate);
    } else {
      rafId = null;
      lastTimestamp = 0;
    }
  }

  function requestTick() {
    targetProgress = getScrollProgress();
    targetFrame = reducedMotionQuery.matches ? 0 : targetProgress * (totalFrames - 1);
    if (rafId === null) {
      rafId = window.requestAnimationFrame(animate);
    }
  }

  // Load frame 0 first, then coarse keyframes, then fill remaining frames
  function buildLoadOrder() {
    const order = [];
    const seen = new Uint8Array(totalFrames);

    const add = (idx) => {
      if (idx >= 0 && idx < totalFrames && !seen[idx]) {
        seen[idx] = 1;
        order.push(idx);
      }
    };

    add(0);
    if (reducedMotionQuery.matches) return order;

    add(totalFrames - 1);
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < totalFrames; i += step) {
        add(i);
      }
    }

    return order;
  }

  function loadFrame(index) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";

      const markLoaded = () => {
        frames[index] = img;
        const desired = Math.round(currentFrame);
        if (lastRenderedIndex === -1 || index === desired) {
          renderFrame(desired);
        } else if (Math.abs(index - desired) < Math.abs(lastRenderedIndex - desired)) {
          renderFrame(desired);
        }
        resolve();
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(markLoaded, markLoaded);
        } else {
          markLoaded();
        }
      };

      img.onerror = () => resolve();
      img.src = framePaths[index];
    });
  }

  function preloadAllFrames() {
    const order = buildLoadOrder();
    let cursor = 0;
    const concurrency = isNarrowViewport() ? 3 : 6;

    const first = order[cursor++];
    loadFrame(first).then(() => {
      const worker = () => {
        if (cursor >= order.length) return;
        const nextIndex = order[cursor++];
        loadFrame(nextIndex).then(worker);
      };

      for (let i = 0; i < concurrency; i++) {
        worker();
      }
    });
  }

  // Create safe external anchor element
  function createExternalButton(url, label, primary) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = primary ? "project-btn project-btn-primary" : "project-btn";
    link.textContent = label;
    link.addEventListener("click", (e) => e.stopPropagation());
    return link;
  }

  // Render Featured Project cards directly from PROJECT_DATA
  function renderProjectCards() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";

    PROJECT_DATA.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("data-project", String(index));
      card.setAttribute("aria-label", `View details for ${project.title}`);

      const media = document.createElement("div");
      media.className = `project-media ${project.mediaTheme || "media-dark"}`;
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "project-body";

      const topline = document.createElement("div");
      topline.className = "project-topline";
      const tag = document.createElement("span");
      tag.className = "tag-pill tag-pill-accent";
      tag.textContent = project.tag;
      const hint = document.createElement("span");
      hint.className = "details-hint";
      hint.textContent = "Details ↗";
      topline.append(tag, hint);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.shortDescription;

      const techList = document.createElement("ul");
      techList.className = "chip-list";
      project.tech.forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        techList.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "project-actions";
      if (project.githubUrl) {
        actions.appendChild(createExternalButton(project.githubUrl, "View GitHub", false));
      }
      if (project.secondaryUrl && project.secondaryLabel) {
        actions.appendChild(createExternalButton(project.secondaryUrl, project.secondaryLabel, true));
      }

      body.append(topline, title, desc, techList, actions);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  // Interactive Project Details Modal with focus restoration
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const mediaEl = document.getElementById("modal-media");
    const imgEl = document.getElementById("modal-image");
    const tagEl = document.getElementById("modal-tag");
    const titleEl = document.getElementById("modal-title");
    const summaryEl = document.getElementById("modal-summary");
    const kpisWrap = document.getElementById("modal-kpis-wrap");
    const kpisEl = document.getElementById("modal-kpis");
    const listEl = document.getElementById("modal-highlights");
    const techEl = document.getElementById("modal-tech");
    const actionsEl = document.getElementById("modal-actions");
    if (!modal || !closeBtn) return;

    let lastFocused = null;

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    };

    const openModal = (index, triggerEl) => {
      const data = PROJECT_DATA[index];
      if (!data) return;

      lastFocused = triggerEl || document.activeElement;

      mediaEl.className = `modal-media ${data.mediaTheme || "media-dark"}`;
      imgEl.src = data.image;
      imgEl.alt = data.imageAlt;

      tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;

      kpisEl.innerHTML = "";
      if (Array.isArray(data.kpis) && data.kpis.length) {
        kpisWrap.hidden = false;
        data.kpis.forEach((kpi) => {
          const li = document.createElement("li");
          const val = document.createElement("strong");
          val.textContent = kpi.value;
          const lbl = document.createElement("span");
          lbl.textContent = kpi.label;
          li.append(val, lbl);
          kpisEl.appendChild(li);
        });
      } else {
        kpisWrap.hidden = true;
      }

      listEl.innerHTML = "";
      data.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        listEl.appendChild(li);
      });

      techEl.innerHTML = "";
      data.tech.forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        techEl.appendChild(li);
      });

      actionsEl.innerHTML = "";
      if (data.githubUrl) {
        actionsEl.appendChild(createExternalButton(data.githubUrl, "View GitHub ↗", false));
      }
      if (data.secondaryUrl && data.secondaryLabel) {
        actionsEl.appendChild(createExternalButton(data.secondaryUrl, `${data.secondaryLabel} ↗`, true));
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openModal(Number(card.dataset.project), card);
      });
      card.addEventListener("keydown", (e) => {
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(Number(card.dataset.project), card);
        }
      });
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  // Scroll-triggered reveals & active nav scrollspy
  function initObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }

    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sectionIds = navLinks.map((link) => link.dataset.nav).filter(Boolean);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.nav === id);
            });
          }
        },
        { rootMargin: "-40% 0px -48% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  // Mobile Menu
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggle || !mobileNav) return;

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", close);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) close();
    });
  }

  renderProjectCards();
  initProjectModal();
  initObservers();
  initMobileMenu();

  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("orientationchange", resizeCanvas, { passive: true });
  window.addEventListener("load", () => {
    targetProgress = getScrollProgress();
    targetFrame = reducedMotionQuery.matches ? 0 : targetProgress * (totalFrames - 1);
    requestTick();
  });

  resizeCanvas();
  preloadAllFrames();
})();
