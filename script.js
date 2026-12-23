// Mobile Hamburger Menu Toggle
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (menu && icon) {
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }
}

// Toast Notification Helper
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Quick Copy Email Action
function copyEmail() {
  const email = "mannemyuvaraju9503@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast("Copied email: mannemyuvaraju9503@gmail.com");
    }).catch(() => {
      showToast("Email: " + email);
    });
  } else {
    showToast("Email: " + email);
  }
}

// Project Architecture Modal Data
const PROJECT_DETAILS = {
  agenteval: {
    title: "AgentEval Guard",
    tags: ["Python", "LangGraph", "Agentic RAG", "Guardrails", "Eval Suite", "Groq API"],
    summary:
      "Self-correcting Agentic RAG architecture with input prompt-injection/PII guardrails, BM25 retrieval + relevance grading, query rewriting loops, groundedness verification, and an automated golden eval harness.",
    highlights: [
      "Input guardrail blocks prompt injection attempts and sensitive PII (SSN/cards) before LLM invocation.",
      "LangGraph conditional loop grades retrieved chunks and rewrites low-relevance queries (capped by step budget).",
      "Output verifier computes token-support faithfulness against retrieved citations.",
      "Automated golden eval suite achieved 100% context recall, 100% guardrail block accuracy, and 0.935 avg faithfulness."
    ],
    liveUrl: "https://agenteval-guard.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/agenteval-guard"
  },
  rateshield: {
    title: "RateShield Gateway",
    tags: ["Python", "FastAPI", "Redis Lua", "Token Bucket", "Sliding Window", "Load Benchmark"],
    summary:
      "Production-grade distributed rate limiter supporting Token Bucket and Sliding Window algorithms with atomic Redis Lua scripts, thread-safe RLock fallback, and configurable Fail-Open / Fail-Closed degradation.",
    highlights: [
      "Atomic Redis Lua scripts prevent read-check-update race conditions across horizontally scaled API nodes.",
      "Supports burst-tolerant Token Bucket and strict-boundary Sliding Window with HTTP 429 & Retry-After headers.",
      "Configurable Fail-Open vs Fail-Closed outage policy for resilient API availability vs strict security.",
      "Benchmarked at 307,505 req/sec local throughput across 8 threads with 0.005ms p99 middleware overhead."
    ],
    liveUrl: "https://rateshield-gateway.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/rateshield-gateway"
  },
  pulsequeue: {
    title: "PulseQueue",
    tags: ["Python", "FastAPI", "SQLite WAL", "Idempotency", "Worker Leases", "Dead Letter Queue"],
    summary:
      "Fault-tolerant asynchronous job and webhook queue implementing at-least-once delivery, unique idempotency keys, visibility timeouts, exponential backoff retries, and Dead Letter Queue replay.",
    highlights: [
      "Idempotency keys prevent duplicate job creation on client retries.",
      "Worker visibility leases automatically reclaim and re-queue jobs if a worker crashes mid-execution.",
      "Exponential backoff retries route persistent poison-pill failures to a Dead Letter Queue (DLQ) with 1-click replay.",
      "Backed by SQLite WAL mode with atomic BEGIN IMMEDIATE lease claims."
    ],
    liveUrl: "https://pulsequeue-rose.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/pulsequeue"
  },
  turbocache: {
    title: "TurboCache",
    tags: ["Python", "FastAPI", "O(1) LRU & LFU", "Singleflight", "Asyncio", "TTL"],
    summary:
      "Thread-safe concurrent cache-aside engine supporting O(1) LRU and frequency-bucketed LFU eviction policies, TTL expiration, and Singleflight request coalescing to eliminate cache stampedes.",
    highlights: [
      "O(1) LRU via OrderedDict and O(1) LFU via min-frequency doubly-linked buckets with thread-safe RLock.",
      "Singleflight asyncio task coalescing collapses thundering-herd misses on hot expired keys into 1 origin DB fetch.",
      "Benchmark verified 100 concurrent misses reduced to 1 DB fetch (99% origin load reduction)."
    ],
    liveUrl: "https://turbocache-delta.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/turbocache"
  },
  reposcan: {
    title: "RepoScan Roadmap",
    tags: ["Python", "LangChain", "LangGraph", "Groq API", "FastAPI", "MongoDB"],
    summary:
      "Analyzes any public GitHub repository to map its folder architecture and REST API endpoints, then runs a 3-node LangGraph workflow powered by Groq to build a personalized learning roadmap and interview prep bank.",
    highlights: [
      "AST & multi-framework regex parser extracts GET/POST/PUT/DELETE routes across FastAPI, Flask, Express.js, and Spring Boot.",
      "Interactive Mermaid repository structure visualization with language breakdown.",
      "3-step LangGraph pipeline (Profile Analysis -> 4-Phase Roadmap -> Repo-Aware Interview Prep) using llama-3.3-70b-versatile.",
      "MongoDB Atlas persistence with automatic in-memory fallback for zero-config local runs."
    ],
    liveUrl: "https://reposcan-roadmap-yuvarajus-projects-e7a6bfc9.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/reposcan-roadmap"
  },
  prompt2sql: {
    title: "Prompt2SQL AI",
    tags: ["Python", "LangChain", "FastAPI", "SQLite", "EXPLAIN QUERY PLAN"],
    summary:
      "Translates plain English analytics questions into safe, read-only SQL queries, audits them for performance anti-patterns, and shows EXPLAIN QUERY PLAN execution insights alongside live query latency.",
    highlights: [
      "Strict read-only SQL guard blocks INSERT, UPDATE, DELETE, DROP, ALTER, and multi-statement injection attempts.",
      "Static query optimizer flags SELECT *, leading-wildcard LIKE '%...', and nested IN (SELECT ...) subqueries while adding safe LIMIT guards.",
      "Runs EXPLAIN QUERY PLAN on an indexed SQLite analytics schema (customers, products, orders, order_items).",
      "Supports LangChain Groq/OpenAI translation plus a deterministic fallback engine."
    ],
    liveUrl: "https://prompt2sql-ai-yuvarajus-projects-e7a6bfc9.vercel.app",
    githubUrl: "https://github.com/YuvarajuMannem/prompt2sql-ai"
  },
  documind: {
    title: "DocuMind AI",
    tags: ["LangChain", "RAG", "FastAPI", "FAISS Vector DB", "Python"],
    summary:
      "Enterprise document intelligence platform that indexes PDFs and technical manuals into FAISS vector embeddings for fast, citation-backed Q&A over REST APIs.",
    highlights: [
      "Chunked document ingestion and semantic retrieval with FAISS vector search.",
      "FastAPI backend with interactive Q&A endpoints and source-page citations.",
      "Designed for low-latency enterprise knowledge base search."
    ],
    liveUrl: "https://documind-ai-5eod.onrender.com/",
    githubUrl: "https://github.com/YuvarajuMannem/DocuMind-AI"
  },
  bookverse: {
    title: "My Book Verse",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    summary:
      "Full-stack digital library and reading tracker allowing users to browse books, manage reading lists, and publish reviews.",
    highlights: [
      "React frontend connected to an Express.js + MongoDB REST API.",
      "CRUD operations for reading lists, ratings, and personal book reviews."
    ],
    liveUrl: "https://my-book-verse.vercel.app/",
    githubUrl: "https://github.com/YuvarajuMannem/my-book-verse"
  },
  yuvbot: {
    title: "Yuv Personal Assistant Bot",
    tags: ["Python", "AI Bot", "Flask", "Vercel"],
    summary:
      "AI-powered web assistant built with Python and Flask to streamline daily productivity queries and task workflows.",
    highlights: [
      "Lightweight Flask backend deployed serverlessly on Vercel.",
      "Conversational interface focused on quick productivity automation."
    ],
    liveUrl: "https://yuv-personal-assistant-bot.vercel.app/",
    githubUrl: "https://github.com/YuvarajuMannem/Yuv---Personal-Assistant-bot"
  },
  heatmap: {
    title: "My Habit Heatmap Tracker",
    tags: ["React.js", "Heatmap Grid", "Node.js"],
    summary:
      "Interactive daily habit tracker modeled after GitHub contribution heatmaps to visualize streaks and long-term consistency.",
    highlights: [
      "Interactive calendar heatmap grid highlighting daily completion intensity.",
      "Real-time streak calculation and habit progress tracking."
    ],
    liveUrl: "https://my-habit-heatmap-tracker.vercel.app/",
    githubUrl: "https://github.com/YuvarajuMannem/MY-Habit-Heatmap-Tracker.git"
  },
  weather: {
    title: "Weather Forecast App",
    tags: ["JavaScript", "OpenWeather API", "Async UI"],
    summary:
      "Responsive weather forecast app fetching real-time meteorological conditions and location-based metrics.",
    highlights: [
      "Asynchronous OpenWeather API integration with clean error states.",
      "Dynamic weather indicators and responsive mobile layout."
    ],
    liveUrl: "",
    githubUrl: "https://github.com/YuvarajuMannem"
  }
};

function openProjectModal(projectId) {
  const modal = document.getElementById("project-modal");
  const data = PROJECT_DETAILS[projectId];
  if (!modal || !data) return;

  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-summary").textContent = data.summary;
  document.getElementById("modal-tags").innerHTML = data.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("");
  document.getElementById("modal-bullets").innerHTML = data.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  const actions = [];
  if (data.liveUrl) {
    actions.push(
      `<a href="${data.liveUrl}" target="_blank" class="btn-card-primary"><i class="fa-solid fa-globe"></i> Open Live App</a>`
    );
  }
  actions.push(
    `<a href="${data.githubUrl}" target="_blank" class="btn-card-secondary"><i class="fa-brands fa-github"></i> View on GitHub</a>`
  );
  document.getElementById("modal-actions").innerHTML = actions.join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
  }
});

// Handle Direct Quick Message Submission
function handleDirectMessageSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const statusMsg = document.getElementById('form-status-msg');
  const submitBtn = form.querySelector('.btn-send-msg');

  const name = document.getElementById('msg-name').value || 'Anonymous Visitor';
  const contact = document.getElementById('msg-contact').value || 'Not provided';
  const message = document.getElementById('msg-text').value;

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';

  const isLocalFile = window.location.protocol === 'file:';

  if (isLocalFile) {
    const mailtoUrl = `mailto:mannemyuvaraju9503@gmail.com?subject=${encodeURIComponent("Portfolio Message from " + name)}&body=${encodeURIComponent("Sender Name: " + name + "\nContact Details: " + contact + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    if (statusMsg) {
      statusMsg.className = 'form-status-badge success';
      statusMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Opening your email client to send message directly to Yuvaraju... (Background FormSubmit active on live Vercel deployment)';
      statusMsg.style.display = 'inline-flex';
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Direct Message';
    form.reset();
  } else {
    fetch('https://formsubmit.co/ajax/mannemyuvaraju9503@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `New Direct Message from ${name} (Portfolio)`,
        Sender_Name: name,
        Contact_Info: contact,
        Message: message
      })
    })
    .then(response => response.json())
    .then(() => {
      if (statusMsg) {
        statusMsg.className = 'form-status-badge success';
        statusMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent directly to Yuvaraju.';
        statusMsg.style.display = 'inline-flex';
      }
      form.reset();
    })
    .catch(() => {
      const mailtoUrl = `mailto:mannemyuvaraju9503@gmail.com?subject=${encodeURIComponent("Portfolio Message from " + name)}&body=${encodeURIComponent("Sender Name: " + name + "\nContact Details: " + contact + "\n\nMessage:\n" + message)}`;
      window.location.href = mailtoUrl;
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Direct Message';
    });
  }
}

// Smooth Scrolling for Internal Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Theme Toggle, Project Filters, Scroll Progress, Scroll Spy, and Reveal Animations
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark / Light Executive Theme Toggle
  const themeButtons = [
    document.getElementById("theme-toggle"),
    document.getElementById("theme-toggle-mobile")
  ].filter(Boolean);

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeButtons.forEach((btn) => {
      btn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    });
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  applyTheme(savedTheme === "dark");

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextDark);
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    });
  });

  // 2. Project Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 3. Scroll Progress, Back-to-Top, and Active Nav Highlight
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll("#desktop-nav .nav-links a");
  const sections = document.querySelectorAll("section[id]");

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 420);
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active-link", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Scroll Reveal Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  const animatedElements = document.querySelectorAll(
    ".about-card, .education-card, .experience-card, .skill-category, .cert-card, .project-card, .contact-card, .direct-message-card"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(el);
  });
});
