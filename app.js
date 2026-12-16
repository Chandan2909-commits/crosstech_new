/**
 * CrossTech Solutions — Master Application Controller
 * High-performance, accessible, interactive Vanilla JS
 */

// Master Products Repository from brain.md
const PRODUCTS_DATA = [
  {
    id: 'uplyhrms',
    name: 'UplyHRMS',
    logo: './assets/images/logos/uplyhrms-logo.jpg',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Human Resource Management System for unified workforce, attendance, and payroll operations.',
    oneLiner: 'Brings recruitment, biometric attendance, leave approvals, and payroll into one connected HR system.',
    problem: 'Modern organizations struggle with fragmented HR systems, disjointed attendance tracking, separate payroll spreadsheets, and clumsy employee self-service tools.',
    solution: 'UplyHRMS unifies the entire employee lifecycle—from onboarding and attendance to claims, payroll, and employee self-service—in a single, modern interface.',
    capabilities: ['Employee Lifecycle', 'Attendance & Leave', 'Payroll & Payslips', 'Claims & Expenses', 'Self-Service Portal', 'AI HR Assistant'],
    status: 'Live Production',
    isLive: true,
    url: 'https://empos1.vercel.app/index.html',
    badge: 'HRMS Platform'
  },
  {
    id: 'uplypos',
    name: 'UplyPOS',
    logo: './assets/images/logos/uplypos-logo.jpg',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Point of Sale & Store Logistics System for unified retail management.',
    oneLiner: 'A purpose-built retail point-of-sale system to coordinate billing, live inventory, and multi-outlet operations.',
    problem: 'Retailers face stock discrepancies, checkout friction, disconnected offline/online catalog records, and limited multi-outlet visibility.',
    solution: 'UplyPOS consolidates multi-register point of sale, real-time inventory management, sales logs, and store performance metrics into an intuitive command hub.',
    capabilities: ['Retail POS', 'Live Inventory Tracking', 'Multi-Outlet Sync', 'Sales Reporting', 'Staff Permissions', 'Catalog Control'],
    status: 'Live',
    isLive: true,
    url: 'https://cros-three.vercel.app/',
    badge: 'Retail POS'
  },
  {
    id: 'uplycrm',
    name: 'UplyCRM',
    logo: './assets/images/logos/uplycrm-logo.jpeg',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Customer Relationship Management engineered for clear sales pipelines and deal tracking.',
    oneLiner: 'Organize customer relationships, track qualified leads, and accelerate sales pipeline deal cycles.',
    problem: 'Sales teams lose critical deals due to unorganized customer notes, neglected follow-ups, and cumbersome CRM software designed for giant conglomerates.',
    solution: 'UplyCRM delivers a fast, focused sales pipeline and contact manager that keeps client history clear, action items prioritized, and team collaboration effortless.',
    capabilities: ['Lead Management', 'Visual Sales Pipeline', 'Deal Stages', 'Contact Directory', 'Follow-up Reminders', 'Activity Timeline'],
    status: 'Live Production',
    isLive: true,
    url: 'https://uplycrmapp.crosstechsolutions.in/',
    badge: 'CRM Platform'
  },
  {
    id: 'uplyconnect',
    name: 'UplyConnect',
    logo: './assets/images/logos/uplyconnect-logo.png',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Complete outreach & customer management suite with integrated WhatsApp bot moderation and digital marketing funnels.',
    oneLiner: 'Full digital marketing funnel with a WhatsApp-native interface, automated bot moderation, and lead-to-customer conversion.',
    problem: 'Business owners juggle disconnected ad campaigns, manual WhatsApp follow-ups, and cold outreach tools—losing high-intent leads before they ever convert into paying customers.',
    solution: 'UplyConnect gives owners an end-to-end outreach and customer management suite featuring a familiar WhatsApp look and feel where an intelligent bot interacts, moderates conversations, and guides leads across the entire digital marketing funnel until they become legitimate customers.',
    capabilities: ['WhatsApp-Native UI', 'Automated Bot Moderation', 'Digital Marketing Funnel', 'Owner Outreach Campaigns', 'Lead Management', 'Customer Conversion'],
    status: 'New Release',
    isLive: false,
    url: '#contact',
    badge: 'Outreach & Funnel Suite'
  },
  {
    id: 'uplyconstruct',
    name: 'UplyConstruct',
    logo: './assets/images/logos/uplyconstruct-logo.jpg',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Construction Operations & Site Ledger workspace for contractors, materials, and project tracking.',
    oneLiner: 'Empowers construction teams to track job sites, work orders, financial ledgers, and contractor access in one place.',
    problem: 'Construction and site operations run into budget overruns, delayed paperwork, untracked on-site changes, and fragmented contractor communications.',
    solution: 'UplyConstruct provides an organized operations workspace where site logs, expenses, material ledgers, and project phases are kept synchronized and verifiable.',
    capabilities: ['Site Project Tracking', 'Financial Ledgers', 'Team & Contractor Access', 'Work Orders', 'Document Storage', 'Site Progress Logs'],
    status: 'Live',
    isLive: true,
    url: 'https://constructionos-xi.vercel.app/signup',
    badge: 'Construction Ops'
  },
  {
    id: 'uplyteams',
    name: 'UplyTeams',
    logo: './assets/images/logos/uplyteams-logo.jpg',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Team Collaboration & Organizational OS for departments, permissions, and Kanban project boards.',
    oneLiner: 'Helps companies structure teams, manage departmental deliverables, and collaborate with role-based clarity.',
    problem: 'Cross-functional initiatives fail when departments operate in silos with disconnected task trackers, confusing permissions, and chaotic updates.',
    solution: 'UplyTeams structures organizations into clear departments, teams, and shared Kanban boards with strict role-based controls and transparent milestones.',
    capabilities: ['Organization Hierarchy', 'Department Channels', 'Kanban Board Engine', 'Role-Based Access', 'Shared Workspaces', 'Activity Feeds'],
    status: 'Live',
    isLive: true,
    url: 'https://collaboration-os.vercel.app/',
    badge: 'Team Collaboration'
  },
  {
    id: 'synergy',
    name: 'Synergy',
    branch: 'applications',
    branchName: 'Uply',
    branchColor: 'blue',
    tagline: 'Cross-system operational synergy and enterprise workflow connectivity.',
    oneLiner: 'Enterprise connectivity suite designed to bridge distinct operational tools into harmonized workflows.',
    problem: 'Enterprise departments waste hundreds of hours manually syncing data between enterprise databases, accounting tools, and operations.',
    solution: 'Synergy provides intelligent operational automation and connective tissue between disparate business applications to eliminate friction.',
    capabilities: ['Workflow Automation', 'Enterprise Connectors', 'Data Harmonization', 'Task Routing', 'Unified Dashboard'],
    status: 'In Development',
    isLive: false,
    url: '#contact',
    badge: 'In Development'
  },
  {
    id: 'mindspace',
    name: 'Mind Space',
    icon: './assets/images/logos/mindspace-logo.png',
    branch: 'conscious',
    branchName: 'Conscious Living',
    branchColor: 'pink',
    tagline: 'Private AI-powered digital sanctuary for journaling, memory, and personal reflection.',
    oneLiner: 'A local-first second brain that helps users reflect on daily life, track wellness, and preserve meaningful memories.',
    problem: 'People struggle to maintain reflective journaling habits, while existing digital diary apps compromise privacy or lock thoughts behind clunky interfaces.',
    solution: 'Mind Space combines voice dictation, local-first storage encryption, mood logs, and intelligent summaries into a serene, calming private sanctuary.',
    capabilities: ['Voice Dictation (Whisper)', 'Local-First Storage', 'Mood Tracking', 'AI Summarization', 'Semantic Memory Search', 'Optional Cloud Sync'],
    status: 'Live Production',
    isLive: true,
    url: 'https://mindspace.crosstechsolutions.in/',
    badge: 'Digital Sanctuary'
  },
  {
    id: 'honeytrack',
    name: 'HoneyTrack',
    icon: './assets/images/logos/honeytrack-logo.png',
    branch: 'conscious',
    branchName: 'Conscious Living',
    branchColor: 'pink',
    tagline: 'AI-native habit & wellness companion turning intentions into consistent daily action.',
    oneLiner: 'Empowers users to cultivate positive daily rituals, maintain streaks, and reflect with AI Letters.',
    problem: 'Habit trackers often induce guilt, rigid penalties, and abandonment when life inevitably interrupts a routine.',
    solution: 'HoneyTrack rethinks habit building through gentle streak freezes, Hero & Routine tasks, visual 365-day grids, mood timelines, and supportive AI reflections.',
    capabilities: ['Habit Streaks & Freezes', '365-Day Contribution Grid', 'Hero & Routine Tasks', 'Mood Calendar', 'AI Reflection Letters', 'PWA & Android Access'],
    status: 'Live Production',
    isLive: true,
    url: 'https://honeytrack.crosstechsolutions.in/',
    badge: 'Habit Companion'
  },
  {
    id: 'j',
    name: 'J',
    icon: './assets/images/logos/j-logo.png',
    branch: 'conscious',
    branchName: 'Conscious Living',
    branchColor: 'pink',
    tagline: 'Your personal AI assistant — reachable by call, in control of your computer.',
    oneLiner: 'Call J like a person. It understands what you need and acts directly on your computer.',
    problem: 'Navigating dozens of apps, tabs, and tools to get a single task done fragments attention and wastes time every day.',
    solution: 'J is an AI agent you call by voice. It operates your computer directly — scheduling, drafting, researching, managing files — and calls you back when it needs a decision or when a task is done.',
    capabilities: ['Voice-First Interface', 'Full Computer Control', 'Proactive Callbacks', 'Task Automation', 'Always Available'],
    status: 'In Development',
    isLive: false,
    url: 'j-waitlist.html',
    badge: 'Coming Soon'
  },
  {
    id: 'mivo',
    name: 'Mivo',
    branch: 'conscious',
    branchName: 'Conscious Living',
    branchColor: 'pink',
    tagline: 'Intentional wellness and mindful lifestyle experience for balanced living.',
    oneLiner: 'An upcoming Conscious Living product dedicated to mindful routines and restorative lifestyle balance.',
    problem: 'Digital noise and constant screen stimulation create chronic cognitive overload and stress in modern day-to-day life.',
    solution: 'Mivo is crafted to deliver gentle, sensory-aware moments of pause, intentional lifestyle guidance, and mindful digital tranquility.',
    capabilities: ['Mindful Routines', 'Digital Pause Cues', 'Sensory Calming', 'Lifestyle Well-Being', 'Personal Reflection'],
    status: 'In Development',
    isLive: false,
    url: '#contact',
    badge: 'In Development'
  }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFlowchart();
  initPortfolioGrid();
  initProductModal();
  initSearchModal();
  initContactForm();
  initScrollSpy();
});

/* ==========================================================================
   Navigation & Header
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-menu-btn');
  const navCapsule = document.querySelector('.nuvue-nav-capsule');
  const darkSection = document.getElementById('purpose');
  const footer = document.querySelector('.site-footer');

  const onScroll = () => {
    // Header gets .scrolled styling when scrolling past hero top
    if (window.scrollY > 40) {
      if (header) header.classList.add('scrolled');
    } else {
      if (header) header.classList.remove('scrolled');
    }

    // Header adapts color when over dark sections (#purpose or footer)
    const headerHeight = header ? header.offsetHeight : 80;
    let isHeaderDark = false;

    if (darkSection) {
      const rect = darkSection.getBoundingClientRect();
      if (rect.top <= headerHeight && rect.bottom >= 0) {
        isHeaderDark = true;
      }
    }

    if (footer) {
      const rect = footer.getBoundingClientRect();
      if (rect.top <= headerHeight && rect.bottom >= 0) {
        isHeaderDark = true;
      }
    }

    if (header) {
      if (isHeaderDark) {
        header.classList.add('on-dark');
      } else {
        header.classList.remove('on-dark');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (mobileToggle && navCapsule) {
    const hamburgerSvg = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 12h18M3 6h18M3 18h18" />
      </svg>`;
    const closeSvg = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M18 6L6 18M6 6l12 12" />
      </svg>`;

    const setMenuOpen = (open) => {
      navCapsule.classList.toggle('mobile-expanded', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileToggle.innerHTML = open ? closeSvg : hamburgerSvg;
    };

    mobileToggle.setAttribute('aria-expanded', 'false');

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isVisible = navCapsule.classList.contains('mobile-expanded');
      setMenuOpen(!isVisible);
    });

    // Close menu when clicking any navigation link
    navCapsule.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
      if (navCapsule.classList.contains('mobile-expanded') &&
          !navCapsule.contains(e.target) &&
          !mobileToggle.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navCapsule.classList.contains('mobile-expanded')) {
        setMenuOpen(false);
      }
    });
  }
}

/* ==========================================================================
   Dual Radial Mind Maps (MindMeister Style + Spring & Path Tracer Animations)
   ========================================================================== */
const MINDMAP_CONFIGS = {
  mindmapUply: {
    id: 'uply',
    theme: 'blue',
    rootLabel: 'Uply',
    width: 1200,
    height: 620,
    root: { x: 600, y: 310 },
    nodes: [
      { id: 'uplyhrms', side: 'left', px: 365, py: 112, jx: 235, ex: 195, tx: 22, caps: ['Payroll & Payslips', 'Biometric Attendance', 'Employee Lifecycle'] },
      { id: 'uplypos', side: 'left', px: 340, py: 310, jx: 210, ex: 170, tx: 22, caps: ['High-Speed Billing', 'Live Inventory', 'Multi-Outlet Sync'] },
      { id: 'uplycrm', side: 'left', px: 365, py: 508, jx: 235, ex: 195, tx: 22, caps: ['Visual Pipelines', 'Deal Forecasting', 'Client Timelines'] },
      { id: 'uplyconnect', side: 'right', px: 835, py: 85, jx: 965, ex: 1005, tx: 1178, caps: ['WhatsApp-Native UI', 'Bot Moderation', 'Marketing Funnel'] },
      { id: 'uplyconstruct', side: 'right', px: 855, py: 235, jx: 985, ex: 1025, tx: 1178, caps: ['Contractor Ledgers', 'Site Progress Logs', 'Material Tracking'] },
      { id: 'uplyteams', side: 'right', px: 855, py: 385, jx: 985, ex: 1025, tx: 1178, caps: ['Kanban Sprints', 'Department Trees', 'Role Permissions'] },
      { id: 'synergy', side: 'right', px: 835, py: 535, jx: 965, ex: 1005, tx: 1178, caps: ['Workflow Routing', 'Data Harmonization', 'Cross-App Sync'] }
    ]
  },
  mindmapConscious: {
    id: 'conscious',
    theme: 'pink',
    rootLabel: 'Conscious Living',
    width: 1200,
    height: 520,
    root: { x: 600, y: 260 },
    nodes: [
      { id: 'mindspace',  side: 'left',  px: 350, py: 260, jx: 220, ex: 180, tx: 22,   caps: ['Whisper Dictation', 'Local-First AES', 'Mood Synthesis'] },
      { id: 'honeytrack', side: 'right', px: 850, py: 90,  jx: 980, ex: 1020, tx: 1178, caps: ['Streak Freezes', '365-Day Visual Grid', 'AI Reflection Letters'] },
      { id: 'j',          side: 'right', px: 850, py: 260, jx: 980, ex: 1020, tx: 1178, caps: ['Voice-First', 'Full Computer Control', 'Proactive Callbacks'] }
    ]
  }
};

function initFlowchart() {
  Object.entries(MINDMAP_CONFIGS).forEach(([containerId, cfg]) => {
    renderRadialMindMap(containerId, cfg);
  });

  // Scroll-triggered entrance animation (resets past <5% visibility, replays on every scroll-in)
  const stages = document.querySelectorAll('.radial-mindmap-stage');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.16) {
          if (!entry.target.classList.contains('is-animated')) {
            playMindMapAnimation(entry.target, true);
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          entry.target.classList.remove('is-animated');
        }
      });
    }, { threshold: [0, 0.05, 0.16] });
    stages.forEach(stage => observer.observe(stage));
  } else {
    stages.forEach(stage => playMindMapAnimation(stage));
  }
}

function renderRadialMindMap(containerId, cfg) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { width, height, root, nodes, theme, rootLabel } = cfg;
  const subOffsets = [-34, 0, 34];

  let svgPaths = '';
  let svgTracers = '';
  let svgSubPaths = '';
  let svgJunctions = '';
  let nodesHtml = '';
  let capsHtml = '';
  let mobileItemsHtml = '';

  nodes.forEach((node, idx) => {
    const prod = PRODUCTS_DATA.find(p => p.id === node.id);
    if (!prod) return;

    const dir = node.side === 'left' ? -1 : 1;
    const pathId = `${containerId}-branch-${node.id}`;
    const delayPrimary = 140 + idx * 85;
    const delayNode = 340 + idx * 85;
    const delaySub = 500 + idx * 85;

    // Smooth MindMeister S-curve from root center to pill center, plus stem to junction dot
    const c1x = root.x + dir * 105;
    const c2x = node.px - dir * 105;
    const dMain = `M ${root.x},${root.y} C ${c1x},${root.y} ${c2x},${node.py} ${node.px},${node.py}`;
    const dStemToDot = `M ${node.px},${node.py} L ${node.jx},${node.py}`;

    svgPaths += `
      <path id="${pathId}" d="${dMain}" class="mm-branch-path" data-node="${node.id}" style="--mm-delay:${delayPrimary}ms" />
      <path d="${dStemToDot}" class="mm-stem-to-dot" data-node="${node.id}" style="--mm-delay:${delayNode + 100}ms" />
    `;

    // Dual-layer Path Tracer: glowing dashed shimmer + SVG animateMotion orb tracing the exact curve
    const tracerDur = (2.6 + (idx % 3) * 0.45).toFixed(2);
    const tracerBegin = ((idx * 0.45) % 2.4).toFixed(2);
    svgTracers += `
      <path d="${dMain}" class="mm-path-tracer-glow" data-node="${node.id}" />
      <g class="mm-tracer-orb-group" data-node="${node.id}">
        <circle r="7.5" class="mm-tracer-halo">
          <animateMotion dur="${tracerDur}s" repeatCount="indefinite" begin="${tracerBegin}s" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.42 0 0.58 1">
            <mpath href="#${pathId}" />
          </animateMotion>
        </circle>
        <circle r="3.6" class="mm-tracer-dot">
          <animateMotion dur="${tracerDur}s" repeatCount="indefinite" begin="${tracerBegin}s" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.42 0 0.58 1">
            <mpath href="#${pathId}" />
          </animateMotion>
        </circle>
      </g>
    `;

    // Junction dot
    svgJunctions += `
      <circle cx="${node.jx}" cy="${node.py}" r="5.5" class="mm-junction-dot" data-node="${node.id}" style="--mm-delay:${delaySub - 40}ms" />
    `;

    // Capability sub-branches (curved elbow + horizontal underline stem like MindMeister)
    node.caps.forEach((cap, cIdx) => {
      const sy = node.py + subOffsets[cIdx];
      const sc1x = node.jx + dir * 22;
      const sc2x = node.ex - dir * 24;
      const dSub = `M ${node.jx},${node.py} C ${sc1x},${node.py} ${sc2x},${sy} ${node.ex},${sy} L ${node.tx},${sy}`;
      svgSubPaths += `
        <path d="${dSub}" class="mm-sub-path" data-node="${node.id}" style="--mm-delay:${delaySub + cIdx * 55}ms" />
      `;

      const labelLeftPct = node.side === 'left' ? (node.tx / width) * 100 : (node.ex / width) * 100;
      const labelWidthPct = (Math.abs(node.tx - node.ex) / width) * 100;
      const labelTopPct = ((sy - 4) / height) * 100;

      capsHtml += `
        <div class="mm-cap-label ${node.side === 'left' ? 'align-left' : 'align-right'}"
             data-node="${node.id}"
             style="left:${labelLeftPct.toFixed(2)}%; width:${labelWidthPct.toFixed(2)}%; top:${labelTopPct.toFixed(2)}%; --mm-delay:${delaySub + 140 + cIdx * 55}ms;">
          ${cap}
        </div>
      `;
    });

    // Product Pill HTML
    const pillLeftPct = ((node.px / width) * 100).toFixed(2);
    const pillTopPct = ((node.py / height) * 100).toFixed(2);
    const pillInner = prod.logo
      ? `<img src="${prod.logo}" alt="${prod.name}" class="mm-pill-logo" loading="lazy">`
      : prod.icon
        ? `<span class="mm-pill-icon-lockup"><img src="${prod.icon}" alt="${prod.name}" class="mm-pill-icon" loading="lazy"><span class="mm-pill-name">${prod.name}</span></span>`
        : `<span class="mm-pill-name">${prod.name}</span>`;

    nodesHtml += `
      <button type="button"
              class="mm-product-pill ${prod.logo ? 'has-logo' : ''}"
              data-node="${node.id}"
              data-product-id="${prod.id}"
              style="left:${pillLeftPct}%; top:${pillTopPct}%; --mm-delay:${delayNode}ms;"
              aria-label="Inspect ${prod.name}">
        ${pillInner}
      </button>
    `;

    // Mobile responsive tree card
    mobileItemsHtml += `
      <div class="mm-mobile-branch-item" data-product-id="${prod.id}" style="--mm-delay:${idx * 70}ms;">
        <div class="mm-mobile-node-head">
          ${pillInner}
          <span class="mm-mobile-arrow">&rarr;</span>
        </div>
        <div class="mm-mobile-caps">
          ${node.caps.map(c => `<span class="mm-mobile-cap-tag">${c}</span>`).join('')}
        </div>
      </div>
    `;
  });

  const rootLeftPct = ((root.x / width) * 100).toFixed(2);
  const rootTopPct = ((root.y / height) * 100).toFixed(2);

  container.innerHTML = `
    <div class="radial-mindmap-desktop theme-${theme}" style="aspect-ratio: ${width} / ${height};">
      <svg class="radial-mindmap-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g class="mm-layer-subpaths">${svgSubPaths}</g>
        <g class="mm-layer-branches">${svgPaths}</g>
        <g class="mm-layer-tracers">${svgTracers}</g>
        <g class="mm-layer-junctions">${svgJunctions}</g>
      </svg>

      <div class="mm-root-pill theme-${theme}" style="left:${rootLeftPct}%; top:${rootTopPct}%;">
        <span>${rootLabel}</span>
      </div>

      ${nodesHtml}
      ${capsHtml}
    </div>

    <div class="radial-mindmap-mobile theme-${theme}">
      <div class="mm-mobile-root">
        <span class="mm-root-pill-inline theme-${theme}">${rootLabel}</span>
      </div>
      <div class="mm-mobile-branches-list">
        ${mobileItemsHtml}
      </div>
    </div>
  `;

  // Measure exact SVG path lengths for crisp stroke-dashoffset path drawing
  container.querySelectorAll('.mm-branch-path, .mm-stem-to-dot, .mm-sub-path').forEach(path => {
    const len = Math.ceil(path.getTotalLength());
    path.style.setProperty('--path-len', len);
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
  });

  // Hover branch highlighting + click to inspect product modal
  container.querySelectorAll('.mm-product-pill').forEach(pill => {
    const nodeId = pill.getAttribute('data-node');
    pill.addEventListener('mouseenter', () => {
      container.querySelectorAll(`[data-node="${nodeId}"]`).forEach(el => el.classList.add('is-highlighted'));
    });
    pill.addEventListener('mouseleave', () => {
      container.querySelectorAll(`[data-node="${nodeId}"]`).forEach(el => el.classList.remove('is-highlighted'));
    });
    pill.addEventListener('click', () => {
      openProductModal(pill.getAttribute('data-product-id'));
    });
  });

  container.querySelectorAll('.mm-mobile-branch-item').forEach(item => {
    item.addEventListener('click', () => {
      openProductModal(item.getAttribute('data-product-id'));
    });
  });
}

function playMindMapAnimation(stage, reset = false) {
  if (!stage) return;
  if (reset) {
    stage.classList.remove('is-animated');
    // Force reflow so CSS transitions/keyframes replay cleanly
    void stage.offsetWidth;
  }
  requestAnimationFrame(() => {
    stage.classList.add('is-animated');
  });
}

/* ==========================================================================
   Product Portfolio Grid & Filtering (brain.md Sec 7 & 69)
   ========================================================================== */
function initPortfolioGrid() {
  const gridContainer = document.getElementById('portfolioGrid');
  const filterTabs = document.querySelectorAll('.filter-tab-pill');

  if (!gridContainer) return;

  function renderGrid(filter = 'all') {
    const filtered = filter === 'all' 
      ? PRODUCTS_DATA 
      : PRODUCTS_DATA.filter(p => p.branch === filter);

    gridContainer.innerHTML = filtered.map(prod => `
      <article class="portfolio-card branch-${prod.branch}" data-product-id="${prod.id}">
        <div class="card-top-meta">
          <span class="card-branch-tag ${prod.branch === 'applications' ? 'tag-app' : 'tag-conscious'}">
            ${prod.branch === 'applications' ? 'Uply' : 'Conscious Living'}
          </span>
        </div>

        <div class="card-body">
          <h3 class="card-title">${prod.name}</h3>
          <p class="card-positioning">${prod.oneLiner}</p>

          <div class="card-caps-list">
            ${prod.capabilities.slice(0, 4).map(c => `<span class="cap-pill">${c}</span>`).join('')}
          </div>
        </div>

        <div class="card-actions-row">
          <button type="button" class="card-btn-inspect" onclick="openProductModal('${prod.id}')">
            Detailed Overview &rarr;
          </button>
          ${prod.isLive ? `
            <a href="${prod.url}" target="_blank" rel="noopener noreferrer" class="card-btn-external" title="Open live production app in new window">
              Launch App ↗
            </a>
          ` : `
            <a href="#contact" class="card-btn-external" style="background:#555761;" title="Get in touch for early preview">
              Inquire
            </a>
          `}
        </div>
      </article>
    `).join('');
  }

  // Initial render
  renderGrid('all');

  // Tab click events
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filterVal = tab.getAttribute('data-filter');
      renderGrid(filterVal);
    });
  });
}

/* ==========================================================================
   Product Detail Modal Dialog
   ========================================================================== */
function initProductModal() {
  const modal = document.getElementById('productDetailModal');
  const closeBtn = document.getElementById('closeProductModal');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
}

window.openProductModal = function(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById('productDetailModal');
  const container = document.getElementById('productModalBody');

  if (!modal || !container) return;

  container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
      <span class="card-branch-tag ${prod.branch === 'applications' ? 'tag-app' : 'tag-conscious'}">
        ${prod.branchName}
      </span>
    </div>

    ${prod.logo
      ? `<img src="${prod.logo}" alt="${prod.name} logo" class="modal-product-logo"><h2 id="modalProductTitle" class="sr-only">${prod.name}</h2>`
      : prod.icon
        ? `<div class="modal-product-icon-row"><img src="${prod.icon}" alt="${prod.name} logo" class="modal-product-icon"><h2 id="modalProductTitle" style="font-size: clamp(2rem, 4vw, 2.8rem); line-height: 1.1; margin: 0; text-transform: none;">${prod.name}</h2></div>`
        : `<h2 id="modalProductTitle" style="font-size: clamp(2rem, 4vw, 2.8rem); line-height: 1.1; margin-bottom: 12px; text-transform: none;">${prod.name}</h2>`}
    <p style="font-size: 1.15rem; font-weight: 500; color: var(--text-black); margin-bottom: 28px;">
      ${prod.tagline}
    </p>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; background: var(--bg-surface); padding: 24px; border-radius: 16px; border: 1px solid var(--border-light);">
      <div>
        <h4 style="font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">
          The Operational Challenge
        </h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
          ${prod.problem}
        </p>
      </div>
      <div>
        <h4 style="font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: ${prod.branch === 'applications' ? 'var(--pastel-blue-deep)' : 'var(--pastel-pink-deep)'}; margin-bottom: 8px;">
          The CrossTech Solution
        </h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
          ${prod.solution}
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h4 style="font-family: var(--font-mono); font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16px;">
        Core Architecture & Verified Capabilities
      </h4>
      <div style="display: flex; flex-wrap: wrap; gap: 10px;">
        ${prod.capabilities.map(c => `
          <span style="font-family: var(--font-mono); font-size: 0.8rem; padding: 6px 14px; border-radius: 9999px; background: #FFFFFF; border: 1px solid var(--border-light); color: var(--text-black);">
            &bull; ${c}
          </span>
        `).join('')}
      </div>
    </div>

    <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 24px; border-top: 1px solid var(--border-light); flex-wrap: wrap; gap: 16px;">
      <div style="font-size: 0.82rem; color: var(--text-muted);">
        Uply &amp; Conscious Living Product Architecture
      </div>
      <div>
        ${prod.isLive ? `
          <a href="${prod.url}" target="_blank" rel="noopener noreferrer" class="cta-btn-primary" style="padding: 12px 28px; font-size: 0.95rem;">
            <span>Open ${prod.name} Production App</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17l9.2-9.2M17 17V7.8H7.8"/></svg>
          </a>
        ` : `
          <a href="#contact" class="cta-btn-primary" onclick="document.getElementById('productDetailModal').classList.remove('open');" style="padding: 12px 28px; font-size: 0.95rem;">
            <span>Request Early Access / Demo</span>
          </a>
        `}
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

/* ==========================================================================
   Global Search Modal (⌘K / Ctrl+K) (brain.md Sec 25)
   ========================================================================== */
function initSearchModal() {
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('searchResultsContainer');
  const searchTriggers = document.querySelectorAll('[data-action="open-search"]');
  const closeSearchBtn = document.getElementById('closeSearchModal');

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
      renderSearchResults('');
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  searchTriggers.forEach(btn => btn.addEventListener('click', openSearch));
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }

  // Keyboard shortcut ⌘K / Ctrl+K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && searchModal.classList.contains('open')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === 'Escape' && searchModal && searchModal.classList.contains('open')) {
      closeSearch();
    }
  });

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value.trim().toLowerCase());
    });
  }

  function renderSearchResults(query) {
    if (!searchResults) return;

    let matches = PRODUCTS_DATA;
    if (query) {
      matches = PRODUCTS_DATA.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.oneLiner.toLowerCase().includes(query) ||
        p.branchName.toLowerCase().includes(query) ||
        p.capabilities.some(c => c.toLowerCase().includes(query))
      );
    }

    if (matches.length === 0) {
      searchResults.innerHTML = `
        <div style="padding: 32px; text-align: center; color: var(--text-muted); font-size: 0.9rem;">
          No matching products or pages found for "<strong>${escapeHtml(query)}</strong>".
        </div>
      `;
      return;
    }

    searchResults.innerHTML = matches.map(prod => `
      <div class="search-result-item" onclick="handleSearchSelect('${prod.id}')">
        <div class="item-info">
          <h5>${prod.name}</h5>
          <p>${prod.tagline}</p>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="card-branch-tag ${prod.branch === 'applications' ? 'tag-app' : 'tag-conscious'}" style="font-size: 0.65rem; padding: 2px 8px;">
            ${prod.branch === 'applications' ? 'Uply' : 'Conscious'}
          </span>
          <span style="font-size: 0.8rem; color: var(--text-black);">&rarr;</span>
        </div>
      </div>
    `).join('');
  }
}

window.handleSearchSelect = function(productId) {
  const searchModal = document.getElementById('searchModal');
  if (searchModal) {
    searchModal.classList.remove('open');
    document.body.style.overflow = '';
  }
  openProductModal(productId);
};

/* ==========================================================================
   Contact Form Handler with Anti-Spam & Purpose Selector (brain.md Sec 22)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactEnquiryForm');
  if (!form) return;

  const APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwTivyPs5IPH51sVY2XKNWeDBEVy9zyCOMNZZSx2rwaYBQy2foSir2uon2SjZo_42GLeg/exec';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Anti-spam Honeypot verification (brain.md Sec 22)
    const honeyField = form.querySelector('input[name="user_nickname_field"]');
    if (honeyField && honeyField.value.trim() !== '') {
      console.warn('Spam submission suppressed by honeypot.');
      return;
    }

    const name = form.querySelector('#contactName')?.value?.trim() || '';
    const email = form.querySelector('#contactEmail')?.value?.trim() || '';
    const company = form.querySelector('#contactCompany')?.value?.trim() || '';
    const purpose = form.querySelector('#contactPurpose')?.value?.trim() || '';
    const message = form.querySelector('#contactMessage')?.value?.trim() || '';

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const payload = new URLSearchParams({
        source: 'Contact',
        full_name: name,
        email,
        company,
        purpose,
        message
      });

      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: payload
      });

      showToast(`Thank you, ${name}! Your ${purpose} inquiry has been transmitted.`);
      form.reset();
    } catch (err) {
      console.error('Contact form submission failed:', err);
      showToast('Something went wrong. Please try again or email contact@crosstechsolutions.in.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}

function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <span class="toast-indicator-icon">&#10003;</span>
      <span id="toastMessage">${message}</span>
    `;
    document.body.appendChild(toast);
  } else {
    document.getElementById('toastMessage').textContent = message;
  }

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/* ==========================================================================
   ScrollSpy for Header Navigation
   ========================================================================== */
function initScrollSpy() {
  const navItems = document.querySelectorAll('.nuvue-nav-item');
  const sections = [
    { id: 'home', navHref: '#home' },
    { id: 'bifurcation', navHref: '#bifurcation' },
    { id: 'know-us', navHref: '#know-us' },
    { id: 'applications-showcase', navHref: '#applications-showcase' },
    { id: 'conscious-showcase', navHref: '#conscious-showcase' },
    { id: 'purpose', navHref: '#purpose' },
    { id: 'insights', navHref: '#insights' },
    { id: 'start-today', navHref: '#start-today' },
    { id: 'contact', navHref: '#contact' }
  ];

  window.addEventListener('scroll', () => {
    // Update active navbar item
    sections.forEach(sec => {
      const el = document.getElementById(sec.id);
      if (el) {
        const top = el.offsetTop - 120;
        const bottom = top + el.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
          navItems.forEach(item => {
            if (item.getAttribute('href') === sec.navHref) {
              item.classList.add('active');
            } else {
              item.classList.remove('active');
            }
          });
        }
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   Legal & Compliance Modal Handler (brain.md Sec 27-36)
   ========================================================================== */
const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy & Data Protection (DPDP Act 2023)',
    tag: 'Indian Regulatory Compliance &middot; Data Fiduciary Notice',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>1. Entity & Scope:</strong> CrossTech Solutions operates as a parent entity and Data Fiduciary under the <em>Digital Personal Data Protection (DPDP) Act, 2023</em> of India. This policy governs how we collect, process, and safeguard personal and organizational data across Uply and Conscious Living.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>2. Local-First Privacy for Conscious Living:</strong> In products such as <strong>Mind Space</strong> and <strong>HoneyTrack</strong>, personal reflections, journal entries, and habit logs reside strictly in local-first storage on your device by default. Cloud synchronization is entirely opt-in and encrypted in transit. We never sell, rent, or trade your personal journal data to advertisers or third-party brokers.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>3. Enterprise SaaS Boundaries:</strong> For Uply business software (UplyHRMS, UplyPOS, UplyCRM, UplyConnect, UplyConstruct, UplyTeams, Synergy), customer data is isolated in multi-tenant environments with strict role-based access control (RBAC), and processed exclusively for providing operational services.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>4. Data Principal Rights:</strong> Users and organizations maintain the right to access, rectify, and permanently erase their records. To exercise your rights, contact our Data Grievance Officer at <code>privacy@crosstechsolutions.in</code>.
      </p>
    `
  },
  terms: {
    title: 'Terms of Service',
    tag: 'Operational Master Agreement',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>1. Acceptance of Terms:</strong> By accessing CrossTech Solutions or any of our branch applications, you agree to comply with and be bound by these Terms of Service.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>2. Intellectual Property:</strong> All software code, UI designs, brand marks, and documentation under CrossTech Solutions, Uply, and Conscious Living are the exclusive intellectual property of CrossTech Solutions.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>3. Acceptable Use:</strong> Users agree not to misuse, probe, exploit, or reverse-engineer any product, or use our software to distribute malicious payloads or unlawful content.
      </p>
    `
  },
  cookies: {
    title: 'Cookie & Tracking Policy',
    tag: 'Minimal Tracker Philosophy',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        CrossTech Solutions believes in transparent, privacy-respecting software. Our corporate website does not employ third-party surveillance cookies or cross-site advertising pixels.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        We strictly utilize essential local session tokens to remember user preferences (such as branch focus and theme selections) and protect our forms against automated spam attacks.
      </p>
    `
  },
  disclaimer: {
    title: 'Wellness & Medical Disclaimer',
    tag: 'Conscious Living Branch Notice',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>Crucial Clarification:</strong> Conscious Living products—including Mind Space, HoneyTrack, and Mivo—are digital self-reflection, habit cultivation, and lifestyle tools designed to foster mindfulness and personal intentionality.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        They are <strong>not</strong> medical devices, diagnostic systems, or psychiatric treatment platforms. They are not designed or certified to diagnose, cure, treat, or prevent any psychological, mental health, or medical disorder. Always seek the advice of a qualified physician or healthcare provider for medical questions or acute crises.
      </p>
    `
  },
  security: {
    title: 'Security Architecture & Responsible Disclosure',
    tag: 'Infrastructure Safeguards',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>1. Safeguards:</strong> We apply industry-standard TLS 1.3 encryption in transit, strict HTTPS enforcement, encrypted storage at rest, and multi-factor authentication across all production database environments.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        <strong>2. Responsible Disclosure:</strong> If you discover a security vulnerability in any CrossTech product, we invite you to report it directly to our security engineering team at <code>security@crosstechsolutions.in</code>. We commit to prompt investigation, respectful coordination, and no legal action against white-hat researchers acting in good faith.
      </p>
    `
  },
  accessibility: {
    title: 'Accessibility Statement (WCAG 2.2 AA)',
    tag: 'Inclusive Design Standard',
    content: `
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        CrossTech Solutions is committed to digital accessibility. We target <strong>WCAG 2.2 Level AA</strong> compliance across our websites and applications.
      </p>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px;">
        Our interactive flowchart includes full semantic textual fallback for screen readers, high-contrast keyboard navigation focus indicators, visible text labels, and respect for operating system <code>prefers-reduced-motion</code> settings.
      </p>
    `
  }
};

window.openLegalModal = function(policyKey) {
  const doc = LEGAL_DOCS[policyKey] || LEGAL_DOCS['privacy'];
  const modal = document.getElementById('legalModal');
  const container = document.getElementById('legalModalBody');
  const closeBtn = document.getElementById('closeLegalModal');

  if (!modal || !container) return;

  container.innerHTML = `
    <div style="margin-bottom: 20px;">
      <span class="card-branch-tag tag-app" style="font-size: 0.72rem; padding: 4px 12px;">
        ${doc.tag}
      </span>
    </div>
    <h2 id="legalModalTitle" style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); line-height: 1.15; margin-bottom: 24px; text-transform: uppercase;">
      ${doc.title}
    </h2>
    <div style="background: var(--bg-surface); padding: 28px; border-radius: 16px; border: 1px solid var(--border-light); margin-bottom: 28px;">
      ${doc.content}
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 1px solid var(--border-light);">
      <span style="font-size: 0.8rem; color: var(--text-muted);">CrossTech Solutions Legal Trust Center</span>
      <button type="button" class="cta-btn-primary" onclick="document.getElementById('legalModal').classList.remove('open'); document.body.style.overflow='';" style="padding: 8px 20px; font-size: 0.85rem;">
        <span>Close Notice</span>
      </button>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };
  }

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };
};

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
