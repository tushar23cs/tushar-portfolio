"use strict";

var SKILL_ICONS = {
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
  page: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>',
  authority: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  ads: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  social: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/>',
  ai: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'
};

var SKILLS = [
  {
    icon: "search",
    title: "Keyword Research",
    description: "Finding the high-intent search terms your customers actually use across Google."
  },
  {
    icon: "page",
    title: "On-Page SEO",
    description: "Optimizing titles, meta descriptions, content hierarchy, and internal linking to rank higher."
  },
  {
    icon: "authority",
    title: "Off-Page SEO",
    description: "Building brand visibility, citations, and domain authority beyond the website."
  },
  {
    icon: "ads",
    title: "Google Ads",
    description: "Structuring, running, and optimizing paid search campaigns for measurable ROI."
  },
  {
    icon: "social",
    title: "Meta Ads",
    description: "Targeting the right audience segments across Facebook and Instagram."
  },
  {
    icon: "ai",
    title: "GEO & AEO",
    description: "Making content structured and easy to cite in AI-powered search and answer engines."
  }
];

var PROJECTS = [
  {
    name: "Purewood India",
    description: "Furniture manufacturer and exporter",
    url: "https://thepurewood.com/",
    logo: "assets/images/logos/purewood-india.svg",
    alt: "Purewood India official brand logo"
  },
  {
    name: "Purewood US",
    description: "Solid wood and custom furniture for the US",
    url: "https://thepurewood.us/",
    logo: "assets/images/logos/purewood-us.webp",
    alt: "Purewood US official brand logo"
  },
  {
    name: "Sandcolour",
    description: "Solid wood furniture and chopping boards",
    url: "https://www.sandcolour.com/",
    logo: "assets/images/logos/sandcolour.png",
    alt: "Sandcolour official brand logo"
  },
  {
    name: "Boon Doors",
    description: "Premium wooden doors and windows",
    url: "https://boondoors.com/",
    logo: "assets/images/logos/boon-doors.png",
    alt: "Boon Doors official brand logo"
  },
  {
    name: "Divena World",
    description: "Ethnic clothing for women and men",
    url: "https://divenaworld.com/",
    logo: "assets/images/logos/divena-world.png",
    alt: "Divena World official brand logo"
  },
  {
    name: "Chisel Drop",
    description: "Handcrafted silver and gemstone jewellery",
    url: "https://www.chiseldrop.com/",
    logo: "assets/images/logos/chisel-drop.png",
    alt: "Chisel Drop official brand logo"
  },
  {
    name: "Jaipur Engineering College",
    description: "B.Tech and M.Tech programs",
    url: "https://www.jeckukas.org.in/",
    logo: "assets/images/logos/jaipur-engineering-college.png",
    alt: "Jaipur Engineering College official crest and logo"
  },
  {
    name: "Agrasen College",
    description: "BA, BSc and MA programs",
    url: "https://agrasencollege.org.in/",
    logo: "assets/images/logos/agrasen-college.png",
    alt: "Agrasen College official crest and logo"
  },
  {
    name: "Medical365",
    description: "Cloud hospital management software",
    url: "https://www.medical365.in/",
    logo: "assets/images/logos/medical365.png",
    alt: "Medical365 official brand logo"
  },
  {
    name: "Leads365",
    description: "Lead management CRM for sales teams",
    url: "https://www.leads365.in/",
    logo: "assets/images/logos/leads365.png",
    alt: "Leads365 official brand logo"
  }
];

var EXPERIENCES = [
  {
    role: "SEO Executive",
    company: "Chonexa Technologies",
    period: "Sep to Dec 2026",
    summary: "Managed SEO across 8 websites, reached first-page Google rankings and delivered a 20% rise in organic traffic."
  },
  {
    role: "Digital Marketing Intern",
    company: "HSIA, Hyderabad (Remote)",
    period: "Apr to Jul 2026",
    summary: "Worked on SEO, keyword research, and website content optimization."
  },
  {
    role: "Digital Marketing Executive",
    company: "Ecuzen Software Pvt. Ltd.",
    period: "Oct 2024 to Apr 2025",
    summary: "Managed SEO for 2 corporate websites and ran Google Ads and social media campaigns."
  }
];

var TOOLS_AND_TRAINING = [
  {
    title: "Analytics & Tracking",
    description: "Google Analytics and campaign performance tracking across organic and paid channels.",
    type: "pixelgrid"
  },
  {
    title: "Creative Tools",
    description: "Canva Pro and Wondershare Filmora for ad creatives and promotional videos.",
    badges: ["Canva Pro", "Wondershare Filmora"]
  },
  {
    title: "Education",
    description: "B.Tech in Computer Science Engineering, Anand International College of Engineering, Jaipur (2023 to 2027).",
    badges: ["B.Tech CSE", "2023 – 2027"]
  },
  {
    title: "Digital Marketing Training",
    description: "Digital Marketing Executive Training, May to Sep 2024: SEO, SEM, Google Analytics, and ad copywriting.",
    badges: ["SEO & SEM", "Google Analytics", "Ad Copywriting"]
  }
];

var PROCESS_STEPS = [
  {
    step: "01",
    title: "Research",
    description: "Keyword research and competitor analysis to find what’s worth ranking for."
  },
  {
    step: "02",
    title: "Optimize",
    description: "On-page improvements to content, titles, technical signals, and structure."
  },
  {
    step: "03",
    title: "Build Authority",
    description: "Off-page SEO and targeted paid campaigns on Google Ads and Meta Ads."
  },
  {
    step: "04",
    title: "Track & Improve",
    description: "Monitoring performance in Google Analytics and refining what drives growth."
  }
];

function renderIcon(name) {
  return '<svg class="feature-icon" viewBox="0 0 24 24" aria-hidden="true">' + SKILL_ICONS[name] + "</svg>";
}

function renderTicker() {
  var container = document.getElementById("logoTicker");
  if (!container) return;

  var itemsHtml = PROJECTS.map(function (project) {
    return '<a class="ticker-item" href="' + project.url + '" target="_blank" rel="noopener">' + project.name + "</a>";
  }).join("");

  // Duplicate list once for seamless infinite scroll
  container.innerHTML = itemsHtml + itemsHtml;
}

function renderSkills() {
  var container = document.getElementById("skillGrid");
  if (!container) return;

  container.innerHTML = SKILLS.map(function (skill) {
    return (
      '<article class="feature-card reveal">' +
      '<div class="feature-title-row">' +
      renderIcon(skill.icon) +
      "<h3>" + skill.title + "</h3>" +
      "</div>" +
      "<p>" + skill.description + "</p>" +
      "</article>"
    );
  }).join("");
}

function renderProjects() {
  var container = document.getElementById("projectGrid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(function (project) {
    return (
      '<a class="project-card reveal" href="' + project.url + '" target="_blank" rel="noopener" aria-label="Visit ' + project.name + ' website">' +
      '<div class="hover-glow" aria-hidden="true"></div>' +
      '<div class="logo-stage">' +
      '<img class="brand-logo" src="' + project.logo + '" alt="' + project.alt + '" loading="lazy" decoding="async" data-brand="' + project.name + '">' +
      "</div>" +
      '<div class="project-body">' +
      "<h3>" + project.name + "</h3>" +
      "<p>" + project.description + "</p>" +
      "</div>" +
      '<span class="project-link">Visit website <span aria-hidden="true">→</span></span>' +
      "</a>"
    );
  }).join("");

  // Graceful fallback handling if an image asset fails to load
  var logoImages = container.querySelectorAll(".brand-logo");
  logoImages.forEach(function (img) {
    img.addEventListener("error", function () {
      var stage = img.parentElement;
      if (!stage) return;
      var brandName = img.getAttribute("data-brand") || img.alt || "Brand logo";
      img.remove();
      var fallback = document.createElement("span");
      fallback.className = "logo-fallback";
      fallback.textContent = brandName + " (Logo unavailable)";
      stage.appendChild(fallback);
    });
  });
}

function renderExperience() {
  var container = document.getElementById("experienceGrid");
  if (!container) return;

  container.innerHTML = EXPERIENCES.map(function (exp) {
    return (
      '<article class="exp-card reveal">' +
      '<span class="exp-date">' + exp.period + "</span>" +
      "<h3>" + exp.role + "</h3>" +
      '<div class="exp-company">' + exp.company + "</div>" +
      '<p class="exp-desc">' + exp.summary + "</p>" +
      "</article>"
    );
  }).join("");
}

function buildPixelGridHtml() {
  var cells = [];
  for (var i = 0; i < 24; i += 1) {
    var delay = ((i % 8) * 0.18 + Math.floor(i / 8) * 0.28).toFixed(2);
    cells.push('<span class="pixel-cell" style="--pg-delay:' + delay + 's"></span>');
  }
  return '<div class="pixel-grid" aria-hidden="true">' + cells.join("") + "</div>";
}

function renderToolsAndTraining() {
  var container = document.getElementById("toolsGrid");
  if (!container) return;

  container.innerHTML = TOOLS_AND_TRAINING.map(function (item) {
    var stageHtml = "";
    if (item.type === "pixelgrid") {
      stageHtml = buildPixelGridHtml();
    } else if (item.badges) {
      stageHtml =
        '<div class="tool-badges">' +
        item.badges.map(function (badge) {
          return '<span class="tool-badge">' + badge + "</span>";
        }).join("") +
        "</div>";
    }

    return (
      '<article class="tool-card reveal">' +
      '<div class="hover-glow" aria-hidden="true"></div>' +
      '<div class="tool-stage">' + stageHtml + "</div>" +
      '<div class="tool-copy">' +
      "<h3>" + item.title + "</h3>" +
      "<p>" + item.description + "</p>" +
      "</div>" +
      "</article>"
    );
  }).join("");
}

function renderProcess() {
  var container = document.getElementById("processGrid");
  if (!container) return;

  container.innerHTML = PROCESS_STEPS.map(function (item) {
    return (
      '<article class="process-card reveal">' +
      '<div class="glyph-tile">' + item.step + "</div>" +
      "<h3>" + item.title + "</h3>" +
      "<p>" + item.description + "</p>" +
      "</article>"
    );
  }).join("");
}

function setupScrollReveal() {
  var targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  // Assign gentle stagger delays within card grids
  var gridSelectors = [".results-grid", ".feature-grid", ".projects-grid", ".panel-grid", ".tools-bento", ".process-grid", ".bento-row"];
  gridSelectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (grid) {
      var children = grid.querySelectorAll(".reveal");
      children.forEach(function (child, idx) {
        child.style.setProperty("--stagger", (idx * 70) + "ms");
      });
    });
  });

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
}

function setupMobileMenu() {
  var toggle = document.getElementById("menuToggle");
  var drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  function setMenuOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

function setupHeroParallax() {
  var hero = document.querySelector(".hero");
  var layers = document.querySelectorAll(".hero-stack .layer-card");
  if (!hero || !layers.length) return;

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || window.innerWidth < 810) return;

  hero.addEventListener("mousemove", function (event) {
    var rect = hero.getBoundingClientRect();
    var relX = (event.clientX - rect.left) / rect.width - 0.5;
    var relY = (event.clientY - rect.top) / rect.height - 0.5;

    layers.forEach(function (card, index) {
      var depth = (index + 1) * 3;
      card.style.transform = "translate3d(" + (relX * depth).toFixed(1) + "px, " + (relY * depth).toFixed(1) + "px, 0)";
    });
  });

  hero.addEventListener("mouseleave", function () {
    layers.forEach(function (card) {
      card.style.transform = "";
    });
  });
}

function initPortfolio() {
  renderTicker();
  renderSkills();
  renderProjects();
  renderExperience();
  renderToolsAndTraining();
  renderProcess();
  setupScrollReveal();
  setupMobileMenu();
  setupHeroParallax();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
