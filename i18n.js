/* Portfólio J.M. Pedrosa — seletor de idioma PT/EN.
   Progressivo: sem este arquivo o site funciona 100% em português.
   Dicionário estático (sem requisições) — compatível com a CSP do site. */
(function () {
  "use strict";

  var EN = {
    "title": "J.M. Pedrosa — Artificial Intelligence Engineering",
    "meta.desc": "J.M. Pedrosa — Artificial Intelligence Engineer. RAG, agents, LLM evaluation and data pipelines. Portfolio with public, tested and measured projects.",

    "nav.sobre": "About",
    "nav.esp": "Expertise",
    "nav.proj": "Projects",
    "nav.semanais": "Weekly projects",
    "nav.metodo": "Method",
    "nav.contato": "Contact",

    "hero.h1": "<span class=\"grad\">Artificial Intelligence</span> Engineer",
    "hero.sub": "I build LLM systems that I can <strong>prove</strong> work: RAG with verifiable citation, agents with human approval, quantitative evaluation and pipelines with measured evidence. Every project below has executed automated tests and declared limitations.",
    "hero.cta1": "See projects",
    "hero.cta2": "How I work",
    "hero.s1": "public repositories",
    "hero.s2": "automated tests",
    "hero.s3n": "284,910",
    "hero.s3": "rows of data processed with measured hygiene",
    "hero.s4": "of the metrics come from real executions",

    "sobre.h2": "About",
    "sobre.p1": "Starting my career in AI Engineering with a verifiable method: I write tests that try to break the system, not tests that confirm it works. I declare what doesn't work — every project has a known-limitations section.",
    "sobre.p2": "My technical path covers the full cycle of AI solutions: RAG architecture (chunking, hybrid search, reranking, groundedness), agent orchestration with function calling and human approval, quantitative LLM evaluation, data pipelines with rejection traceability, and operations (Docker, FastAPI, PostgreSQL, Prometheus, CI).",
    "sobre.p3": "Education: Artificial Intelligence — UNIFOR (in progress). Open to opportunities as AI Engineer, MLOps and LLM solutions Developer — AI agent automation projects, local AI with privacy (LGPD), automated customer service, LLM evaluation, data pipelines, and voice and vision solutions.",

    "esp.h2": "AI Expertise",
    "esp.c1p": "Semantic retrieval with vector database, mandatory source citation and hallucination (groundedness) measurement against a labeled set.",
    "esp.c1f": "precision 1.0 / recall 1.0 on the RAG evaluator",
    "esp.c2h": "Agents & Orchestration",
    "esp.c2p": "Specialized agents in a dependency graph, function calling, contextual memory, retries with feedback and human approval for sensitive actions.",
    "esp.c2f": "JSONL audit trail of every decision",
    "esp.c3h": "LLM Evaluation",
    "esp.c3p": "Groundedness, tool-call trajectory judging, output guardrails and logs as indicators — deterministic and reproducible evaluation.",
    "esp.c3f": "same input, same output — CI possible",
    "esp.c4h": "Data Pipelines",
    "esp.c4p": "ETL with measured cleaning rules, rejections traced by reason, dedupe and auditable aggregations over imperfect public data.",
    "esp.c4f": "284,910 records, 0 unexplained rejections",
    "esp.c5h": "Classic ML & MLOps",
    "esp.c5p": "Model comparison with cross-validation, selection by declared criteria, versioned registry with hash and drift monitoring.",
    "esp.c5f": "a corrupted model is never served",
    "esp.c6h": "AI Security",
    "esp.c6p": "Prompt injection detection, PII redaction before the LLM (LGPD), credentials managed via environment variables and secrets auditing.",
    "esp.c6f": "zero secrets across 9 public repositories",

    "stack.h2": "Tech stack",
    "stack.sub": "Selected from research on AI Engineer / MLOps job openings (Dec/2026).",
    "chip.mlflow": "MLflow (basics)",
    "chip.k8s": "Kubernetes (basics)",

    "proj.h2": "Projects",
    "proj.sub": "Each card links to the public code. Metrics come from real executions recorded in <code>evidencia.json</code>.",
    "proj.p1h": "Autonomous Document Audit",
    "proj.p1t": "RAG + Agent",
    "proj.p1d": "Agent that audits contracts against compliance policies: PDF extraction (Textract/pdfplumber), Qdrant indexing, adversarial review and anti-hallucination guardrail — every finding cites the exact excerpt of the document.",
    "proj.p1m1": "<strong>8 clauses → 7 findings</strong> (3 critical)",
    "proj.p1m2": "verbatim citations <strong>7/7</strong>",
    "proj.p1m3": "FastAPI, multi-tenancy, HMAC-signed webhook",
    "proj.p2h": "Multiagent Orchestrator",
    "proj.p2t": "Agents",
    "proj.p2d": "Deterministic orchestrator: plans a research → writing → review DAG, rejections trigger retry with feedback, and sensitive actions pass through a human approval gate with audit trail.",
    "proj.p2m1": "measured demo: <strong>3/3 tasks, score 1.0, 8 ms</strong>",
    "proj.p2m2": "<strong>22 tests</strong> · 100% stdlib core",
    "proj.p2m3": "Optional Ollama · Optional FastAPI",
    "proj.p3h": "Machine Learning Pipeline",
    "proj.p3d": "Full cycle: deterministic stratified split, EDA, comparison of 4 models via cross-validation, versioned registry with SHA-256 hash, inference API that refuses corrupted artifacts and drift monitor.",
    "proj.p3m1": "SVM selected: CV <strong>0.987</strong> / test <strong>0.992</strong>",
    "proj.p3m2": "train→test drift: not detected (max z 0.19)",
    "proj.p3m3": "<strong>22 tests</strong> + API smoke test",
    "proj.p4h": "LLM Evaluation Toolkit",
    "proj.p4d": "Three deterministic tools (stdlib): RAG groundedness evaluator, agent tool-call trajectory judging and log parsing into incident indicators.",
    "proj.p4m1": "RAG: precision <strong>1.0</strong> / recall <strong>1.0</strong> on a labeled set",
    "proj.p4m2": "agents: per-step tool accuracy measured",
    "proj.p4m3": "logs: 1000 lines parsed, malformed counted",
    "proj.p5h": "Customer Service Platform with LangGraph",
    "proj.p5t": "GenAI in production",
    "proj.p5d": "Service with an explicit-state agent: vector search in PostgreSQL (pgvector, HNSW index), JWT authentication with bcrypt, async queue and Prometheus metrics.",
    "proj.p5m1": "<strong>49</strong> automated tests",
    "proj.p5m2": "vector search in the database itself (HNSW)",
    "proj.p5m3": "per-stage telemetry",
    "proj.p6h": "Service Pipeline with RAG",
    "proj.p6d": "Answers based on company documentation and escalates to a human when confidence is insufficient — 768-dimension embeddings, cosine search, per-stage telemetry.",
    "proj.p6m1": "<strong>30</strong> automated tests",
    "proj.p6m2": "confidence-based escalation",
    "proj.p6m3": "Local LLM (Ollama) — zero cost",
    "proj.p7h": "Personal Finance API",
    "proj.p7d": "Financial system with a rules engine: transfers affect two accounts, the monthly report must close against the balances, and the API rejects anything that violates the rules.",
    "proj.p7m1": "<strong>69 tests</strong> (rules + API)",
    "proj.p7m2": "JWT with expiration, bcrypt, secrets never leak",
    "proj.p7m3": "credentials only via environment variables",
    "proj.p8h": "Climate Data Pipeline",
    "proj.p8t": "Data",
    "proj.p8d": "ETL over 25 years of Open-Meteo open data for 30 state capitals: collection with rate-limit and cache, cleaning with range rules, dedupe by key and rejections traced by reason.",
    "proj.p8m1": "<strong>284,910 records</strong> processed",
    "proj.p8m2": "indicators by region and decade measured",
    "proj.p8m3": "<strong>16 tests</strong>",
    "proj.p9h": "Intelligent Automation Platform",
    "proj.p9t": "Automation",
    "proj.p9d": "HMAC-SHA256-signed webhooks with anti-replay window and fail-closed design, deterministic rules engine, SQLite persistence and JSONL auditing. Optional enrichment via Ollama.",
    "proj.p9m1": "measured demo: 5 webhooks, 4 processed, <strong>1 rejected for security</strong>",
    "proj.p9m2": "<strong>20 tests</strong> (security, rules, database, API)",
    "proj.p9m3": "Optional FastAPI · stdlib core",

    "met.h2": "Method: I measure before deciding",
    "met.p": "Every project in this portfolio follows the same cycle — and the proof is in the code:",
    "met.s1": "<strong>Build</strong> with documented architecture and organized code.",
    "met.s2": "<strong>Measure</strong> — the build generates an <code>evidencia.json</code> with real execution numbers.",
    "met.s3": "<strong>Test</strong> — tests that attack the weak points (corrupted artifact, wrong dimension, persistent rejection).",
    "met.s4": "<strong>Publish</strong> — README with demo, known limitations and license.",
    "met.s5": "<strong>Iterate</strong> — failures become test cases in the next round.",
    "met.d1": "Build",
    "met.d2": "Measure",
    "met.d3": "Test",
    "met.d4": "Publish",
    "met.d5": "Iterate",

    "cont.h2": "Professional contact",
    "cont.intro": "Get in touch with me to start your artificial intelligence projects. Talk to me on WhatsApp <a href=\"https://wa.me/5585988170077\" target=\"_blank\" rel=\"noopener\">+558598817-0077</a>.",
    "cont.avail": "Available for: AI Engineer · MLOps · LLM solutions Developer — AI agent automation projects, local AI with privacy (LGPD), automated customer service, LLM evaluation, data pipelines, and voice and vision solutions.",

    "footer.text": "J.M. Pedrosa · Fortaleza, Ceará · Static content, no trackers and no cookies."
  };

  var SVG_NS = "http://www.w3.org/2000/svg";
  var originals = Object.create(null);
  var captured = false;

  function isSvg(el) {
    return el.namespaceURI === SVG_NS;
  }

  function read(el) {
    return isSvg(el) ? el.textContent : el.innerHTML;
  }

  function write(el, value) {
    if (isSvg(el)) { el.textContent = value; } else { el.innerHTML = value; }
  }

  function capture() {
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      if (!(key in originals)) { originals[key] = read(els[i]); }
    }
    captured = true;
  }

  function apply(lang) {
    if (!captured) capture();
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.getAttribute("data-i18n");
      if (lang === "en" && Object.prototype.hasOwnProperty.call(EN, key)) {
        write(el, EN[key]);
      } else if (key in originals) {
        write(el, originals[key]);
      }
    }
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = lang === "en" ? EN["title"] : originals["title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", lang === "en" ? EN["meta.desc"] : originals["meta.desc"]);
    }
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "en" ? "PT" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "Mudar para português" : "Switch to English");
    }
    try { localStorage.setItem("jaspem-lang", lang); } catch (e) { /* modo privado */ }
  }

  capture();
  originals["title"] = document.title;
  var metaEl = document.querySelector('meta[name="description"]');
  originals["meta.desc"] = metaEl ? metaEl.getAttribute("content") : "";

  var saved = "pt";
  try { saved = localStorage.getItem("jaspem-lang") || "pt"; } catch (e) { /* ignora */ }
  if (saved === "en") apply("en");

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = document.documentElement.lang === "en" ? "en" : "pt";
      apply(current === "en" ? "pt" : "en");
    });
  }
})();
