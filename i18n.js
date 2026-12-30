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

    "footer.text": "J.M. Pedrosa · Fortaleza, Ceará · Static content, no trackers and no cookies.",

    "case.back": "← Projects",
    "case.git": "See code on GitHub",
    "case.arq": "Architecture",
    "case.evi": "Measured evidence",
    "case.demo": "What this project demonstrates",

    "vit.h2": "Showcases with real execution",
    "vit.sub": "Nine projects documented end to end: architecture, captured real execution (video and screenshots) and measured evidence. Every run is reproducible.",
    "vit.c1h": "Climate data pipeline",
    "vit.c1d": "284,910 rows with measured hygiene and an interactive panel recorded live.",
    "vit.c2h": "Personal finance API",
    "vit.c2d": "Transactions, rollback and monthly close against a real PostgreSQL.",
    "vit.c3h": "Multiagent orchestrator",
    "vit.c3d": "DAG with retry and human approval gate, with audit trail.",
    "vit.c4h": "Machine learning pipeline",
    "vit.c4d": "Cross-validation of 4 models, registry with hashes and drift monitor.",
    "vit.c5h": "Autonomous document audit",
    "vit.c5d": "Compliance agent with verbatim citations verified independently.",
    "vit.c6h": "Automation platform",
    "vit.c6d": "Signed webhooks with a fail-closed edge and measured deterministic rules.",
    "vit.c7h": "LLM evaluation toolkit",
    "vit.c7d": "Three deterministic meters: RAG, agent trajectories and log SLOs.",
    "vit.c8h": "RAG customer service",
    "vit.c8d": "Local LLM with per-stage latency measured and a 3/3 evaluation bank.",
    "vit.c9h": "LangGraph customer service",
    "vit.c9d": "FastAPI + pgvector HNSW with 49 green tests on a real Postgres.",
    "vit.go": "See real execution →",

    "da.title": "Autonomous document audit — J.M. Pedrosa",
    "da.meta": "Showcase: autonomous document audit agent that checks contracts against compliance policies with independently verified verbatim citations.",
    "da.kick": "Real-execution showcase — RAG + Agent",
    "da.h1": "Autonomous document audit",
    "da.sub": "An agent that audits contracts against compliance policies: PDF extraction, vector indexing, adversarial review and an <strong>anti-hallucination guardrail</strong> — every finding quotes the exact passage, verified independently.",
    "da.cta": "See real execution",
    "da.arqsub": "Real worker pipeline without a broker: the textual-evidence guardrail is the same in demo and cloud — a finding without a citation dies.",
    "da.n1": "Contract PDF", "da.n1s": "upload / polling",
    "da.n2": "Extraction", "da.n2s": "pdfplumber · Textract",
    "da.n3": "Vector index", "da.n3s": "Qdrant · multi-tenant",
    "da.n4": "Auditor agent", "da.n4s": "tool calling · Agno",
    "da.n5": "Adversarial reviewer", "da.n5s": "consistency check",
    "da.n6": "Report + evidence", "da.n6s": "verbatim citation",
    "da.n7": "Compliance policies", "da.n7s": "8 rules · severity",
    "da.exe": "Real execution",
    "da.execap": "Measured offline demo (<code>run_demo_execution.py</code>) followed by proof verification (<code>verify_demo.py</code>): 7 findings with citations, CRITICAL risk, 3 critical ones.",
    "da.g1": "Findings by severity on the demo contract — generated from the measured evidence.",
    "da.m1": "clauses audited from the contract",
    "da.m2": "findings with textual citation",
    "da.m3": "critical findings in the global risk",
    "da.m4": "citations verified verbatim",
    "da.d1": "RAG with a real guardrail: a finding without a citation present in the document is removed by the consistency check.",
    "da.d2": "Multi-tenancy in the vector index with per-tenant isolation and TTL expiration.",
    "da.d3": "Deterministic offline pipeline: same contract, same findings — CI-ready.",
    "da.limit": "Known limitations: the demo swaps LLM and Qdrant for deterministic leaves (documented in the script); the demo tenant must match the policy one (<code>AUDIT_DEFAULT_TENANT</code>); cloud mode (Textract/Qdrant/LLM) not executed here.",

    "ah.title": "Intelligent automation platform — J.M. Pedrosa",
    "ah.meta": "Showcase: intelligent automation platform with HMAC-signed webhooks, fail-closed edge and measured deterministic rules.",
    "ah.kick": "Real-execution showcase — Automation",
    "ah.h1": "Intelligent automation platform",
    "ah.sub": "HMAC-SHA256-signed webhooks with an anti-replay window and <strong>fail-closed</strong> design, a deterministic rules engine, SQLite persistence and JSONL auditing — in the measured demo, 1 of 5 webhooks is rejected for security.",
    "ah.cta": "See real execution",
    "ah.arqsub": "The security edge decides before any rule runs: an invalid signature or replay never reaches the engine.",
    "ah.n1": "Webhook sender", "ah.n1s": "HMAC signature",
    "ah.n2": "Security edge", "ah.n2s": "HMAC · anti-replay",
    "ah.nrej": "Rejection recorded", "ah.nrejs": "audited in JSONL",
    "ah.n3": "Rules engine", "ah.n3s": "7 deterministic rules",
    "ah.n4": "Pure handlers", "ah.n4s": "no network I/O",
    "ah.n5": "SQLite", "ah.n5s": "persisted executions",
    "ah.n6": "Auditing", "ah.n6s": "JSONL per event",
    "ah.exe": "Real execution",
    "ah.execap": "Measured offline demo (<code>python main.py --demo</code>) followed by the test suite: 5 webhooks received, 4 accepted, 1 rejected for security, 20 green tests.",
    "ah.g1": "Measured demo result: accepted × rejected for security, with rules and latency.",
    "ah.m1": "webhooks received in the demo",
    "ah.m2": "rejected by the security edge",
    "ah.m3": "rules applied · 1 rule failure",
    "ah.m4": "green tests (stdlib)",
    "ah.d1": "Fail-closed security: without a valid signature there is no execution — not even rules run.",
    "ah.d2": "Pure, testable rules: handlers without network I/O make the demo deterministic.",
    "ah.d3": "Per-event auditing: every decision (accept, rejection, rule failure) becomes a JSONL line.",
    "ah.limit": "Known limitations: SQLite instead of Postgres (the <code>Banco</code> interface is the swap point); LLM enrichment is optional and off the demo's critical path.",

    "ev.title": "LLM evaluation toolkit — J.M. Pedrosa",
    "ev.meta": "Showcase: LLM evaluation toolkit — three deterministic meters for RAG, agents and logs, with honest measured metrics.",
    "ev.kick": "Real-execution showcase — Evaluation",
    "ev.h1": "LLM evaluation toolkit",
    "ev.sub": "Three deterministic meters in pure Python: <strong>RAG groundedness</strong>, <strong>agent trajectory accuracy</strong> and <strong>log parsing with SLO</strong>. The toolkit measures without inflating: it reports 0.44 when the agent errs, not 1.0.",
    "ev.cta": "See real execution",
    "ev.arqsub": "Each tool is isolated and reproducible: text/JSON input, metric output with the execution source recorded in <code>evidencia.json</code>.",
    "ev.in1": "answers + context", "ev.in1s": "labeled dataset",
    "ev.t1": "RAG evaluator", "ev.t1s": "groundedness + detection",
    "ev.in2": "trajectories + tools", "ev.in2s": "executed tasks",
    "ev.t2": "Agent evaluator", "ev.t2s": "tool + trajectory",
    "ev.in3": "structured logs", "ev.in3s": "production JSONL",
    "ev.t3": "Log analyzer", "ev.t3s": "p95 + error rate + SLO",
    "ev.ev": "Evidence per tool", "ev.evs": "metrics + execution source",
    "ev.rep": "Measured report", "ev.reps": "charts + limitations",
    "ev.ci": "CI-reproducible", "ev.cis": "stdlib unittest · no network",
    "ev.exe": "Real execution",
    "ev.execap": "The three tools in sequence: <code>main.py --build</code> generates evidence and <code>unittest</code> validates the rules — all offline, no network, stdlib.",
    "ev.g1": "Single panel: RAG detector, agent accuracy and p95 per endpoint — all from the measured run.",
    "ev.m1": "precision/recall of the hallucination detector",
    "ev.m2": "average groundedness of the evaluated RAG",
    "ev.m3": "agent tool accuracy",
    "ev.m4": "error rate across the 1,000 analyzed logs",
    "ev.d1": "Metric honesty: the evaluator reports what the dataset supports (groundedness 0.6 ≠ 1.0).",
    "ev.d2": "Determinism: same data, same metrics — CI-runnable without secrets.",
    "ev.d3": "Observable SLOs: p95 per endpoint and error rate with the discarded-lines yard declared.",
    "ev.limit": "Known limitations: small curated datasets (5 RAG items, 3 tasks); the toolkit is an evaluation base, not a substitute for production-scale evaluation.",
    "ev.guicap": "The report the toolkit generates (<code>python relatorio.py</code>): each tool's measures presented in a self-contained HTML, no JavaScript.",

    "ar.title": "RAG customer service pipeline — J.M. Pedrosa",
    "ar.meta": "Showcase: RAG customer service pipeline — local LLM measured with per-stage latency, real answer and its own evaluation bank.",
    "ar.kick": "Real-execution showcase — RAG + local LLM",
    "ar.h1": "RAG customer service pipeline",
    "ar.sub": "Customer service with retrieval over an internal base and a <strong>local LLM</strong> (Ollama): real answer, per-stage latency measured and an evaluation bank with 3/3 accuracy — all reproducible without paid APIs.",
    "ar.cta": "See real execution",
    "ar.arqsub": "The same base feeds the answer and the evaluation: every benchmark question has an answer key, and the metric comes from the run — not from an estimate.",
    "ar.n1": "Question", "ar.n1s": "CLI or API",
    "ar.n2": "Retrieval", "ar.n2s": "nomic-embed · cosine",
    "ar.n3": "Local LLM", "ar.n3s": "qwen2.5-coder:7b",
    "ar.n4": "Answer + telemetry", "ar.n4s": "rag_s · llm_s per stage",
    "ar.n5": "Docs base", "ar.n5s": "16 chunks indexed",
    "ar.n6": "Evaluation bank", "ar.n6s": "answer key + measured accuracy",
    "ar.n7": "Metrics", "ar.n7s": "3/3 · latency per stage",
    "ar.exe": "Real execution",
    "ar.execap": "Indexing of the 16 chunks, a real question with the local LLM answer and the full evaluation bank (<code>--avaliar</code>).",
    "ar.qa_q": "What is RAG?",
    "ar.qa_a": "RAG, or Retrieval-Augmented Generation, is a language model that consults a knowledge base before answering a question. Unlike models that depend only on training data, RAG can access external information, making it more flexible and able to provide more accurate and up-to-date answers.",
    "ar.qa_src": "Literal answer from the local LLM in the 30/12/2026 run · sources: rag.md, latencia.md · max score 0.76",
    "ar.g1": "Latency per question decomposed into RAG retrieval and local LLM, with the 3/3 accuracy of the evaluation bank.",
    "ar.m1": "chunks indexed from the internal base",
    "ar.m2": "hits in the evaluation bank",
    "ar.m3": "average latency per question",
    "ar.m4": "worst case measured in the run",
    "ar.d1": "Complete, measurable RAG without paid APIs: local embedding, local LLM, evaluation with an answer key.",
    "ar.d2": "Per-stage telemetry: separation between retrieval cost and generation cost on each question.",
    "ar.d3": "Reproducible evaluation: the same command regenerates the metrics bank from the docs.",
    "ar.limit": "Known limitations: the local 7B LLM has seconds of latency per question; the evaluation bank has 3 questions — a base for growth, not a public benchmark.",

    "ai.title": "LangGraph customer service platform — J.M. Pedrosa",
    "ai.meta": "Showcase: LangGraph + FastAPI + pgvector (HNSW) customer service platform with 49 green tests on a real Postgres.",
    "ai.kick": "Real-execution showcase — LangGraph + Postgres",
    "ai.h1": "LangGraph customer service platform",
    "ai.sub": "FastAPI API with JWT, LangGraph agent with state, <strong>pgvector with HNSW index</strong> and a local LLM — schema created and verified by the Postgres catalog, <strong>49 green tests on the real database</strong>.",
    "ai.cta": "See real execution",
    "ai.arqsub": "The LangGraph graph decides the route with explicit state; below the confidence threshold (0.63), the conversation escalates to a human.",
    "ai.n1": "FastAPI API", "ai.n1s": "JWT · Swagger /docs",
    "ai.n2": "LangGraph agent", "ai.n2s": "explicit state",
    "ai.n3": "pgvector HNSW", "ai.n3s": "PostgreSQL · v0.8.7",
    "ai.n4": "Local LLM", "ai.n4s": "Ollama · qwen2.5",
    "ai.n5": "Answer", "ai.n5s": "with confidence",
    "ai.n6": "Escalate to human", "ai.n6s": "threshold 0.63 measured",
    "ai.n7": "Work queue", "ai.n7s": "memory in the demo",
    "ai.exe": "Real execution",
    "ai.execap": "Schema creation on the real Postgres (tables, HNSW index and pgvector verified by the catalog) followed by the full test suite.",
    "ai.g1": "Swagger of the API running locally — documented, testable endpoints.",
    "ai.g2": "Confidence threshold calibrated with a real measurement (execution screenshot).",
    "ai.g3": "Test suite run against the real Postgres (execution screenshot).",
    "ai.g4": "API in operation in the previous demo (execution screenshot).",
    "ai.m1": "green tests on the real Postgres",
    "ai.m2": "schema operations created",
    "ai.m3": "vector index created and verified",
    "ai.m4": "pgvector on the server",
    "ai.d1": "LangGraph with explicit state and escalation by a calibrated confidence threshold.",
    "ai.d2": "Serious infrastructure: pgvector + HNSW index created and verified by the Postgres catalog itself.",
    "ai.d3": "Real integration tests: 49 tests run against the database, not against mocks.",
    "ai.limit": "Known limitations: work queue in memory in the demo (swappable interface); local 7B LLM with seconds of latency; threshold 0.63 calibrated on the demo dataset.",
    "ai.guicap": "Streamlit demo live: documentation indexing, question answered with sources and measured confidence — and the second question escalated to human.",

    "ml.apicap": "The same API in the interface: /health, /modelo and POST /predict executed through Swagger with the registry's v3 model — real 200 responses.",
    "orch.apicap": "The orchestrator through its API: POST /run with the topic \"rag\" returns the full report — DAG, retries and gate in a single call.",
    "ah.apicap": "Security edge at the API: unsigned webhook rejected with 401 (fail-closed), plus events and rules served by the running API.",
    "ar.apicap": "The pipeline as a service: Swagger executes /health and POST /perguntar — the local LLM answers through the API with measured metrics.",
    "da.apicap": "Local stack (moto/SQS stub) with the real API: /health 200 and demo contract upload through Swagger — 202 QUEUED with the document id.",

    "vit.c10h": "RAG evaluator (groundedness)",
    "vit.c10d": "Measures hallucination against the retrieved context, with detector precision and recall.",
    "vit.c11h": "Agent trajectory evaluator",
    "vit.c11d": "Compares tool calls with the reference trajectory: accuracy, order and extra calls.",

    "rge.title": "RAG evaluator: measuring hallucination (groundedness) — J.M. Pedrosa",
    "rge.meta": "Showcase: deterministic RAG groundedness evaluator — assertions vs context, hallucination-detector precision/recall, stdlib and measured evidence.",
    "rge.kick": "Real-execution showcase — Evaluation",
    "rge.h1": "RAG evaluator: measuring hallucination",
    "rge.sub": "Splits each answer into assertions, checks each one against the retrieved context and measures the hallucination rate with <strong>precision and recall</strong> — without leaning on another LLM to judge.",
    "rge.cta": "See real execution",
    "rge.arqsub": "A deterministic pipeline: no judge model, no network — the metric comes from the labeled set and the execution.",
    "rge.n1": "Answer + context", "rge.n1s": "labeled dataset",
    "rge.n2": "Assertion splitting", "rge.n2s": "normalization",
    "rge.n3": "Grounding check", "rge.n3s": "assertion × context",
    "rge.n4": "Detector metrics", "rge.n4s": "precision · recall",
    "rge.n5": "Measured report", "rge.n5s": "evidencia.json + HTML",
    "rge.exe": "Real execution",
    "rge.execap": "Measured run: <code>main.py --build</code> regenerates the evidence, the stdlib suite validates the rules and <code>relatorio.py</code> renders the report.",
    "rge.guicap": "Browsing the report the project generates: the measured numbers, nothing estimated.",
    "rge.m1": "items evaluated in the labeled set",
    "rge.m2": "average groundedness of the RAG",
    "rge.m3": "detector precision and recall",
    "rge.m4": "stdlib tests green",
    "rge.d1": "Hallucination measured, not guessed: every assertion is checked against the context before counting.",
    "rge.d2": "Honest metrics: the detector reports what the labeled set supports (groundedness 0.6 ≠ 1.0).",
    "rge.d3": "CI-ready: stdlib only, no secrets, no network — same data, same numbers.",
    "rge.limit": "Known limitations: the labeled set is small and curated (5 items); the detector uses normalized textual matching — free paraphrases need a larger set or an external judge.",

    "agt.title": "Agent trajectory evaluator — J.M. Pedrosa",
    "agt.meta": "Showcase: deterministic agent trajectory evaluator — tool accuracy, order and extra calls vs the reference trajectory, stdlib and measured evidence.",
    "agt.kick": "Real-execution showcase — Evaluation",
    "agt.h1": "Agent trajectory evaluator",
    "agt.sub": "Compares the sequence of tools the agent calls with the reference trajectory and measures <strong>tool accuracy, order and unnecessary calls</strong> — what separates a useful agent from one that \"gets the answer by luck\".",
    "agt.cta": "See real execution",
    "agt.arqsub": "Judging the path, not just the final answer: position-based order and extra-call detection on the reference trajectory.",
    "agt.n1": "Agent trajectory", "agt.n1s": "tool calls executed",
    "agt.n2": "Reference trajectory", "agt.n2s": "curated by hand",
    "agt.n3": "Tool accuracy", "agt.n3s": "per call",
    "agt.n4": "Order + extras", "agt.n4s": "unnecessary calls",
    "agt.n5": "Measured report", "agt.n5s": "evidencia.json + HTML",
    "agt.exe": "Real execution",
    "agt.execap": "Measured run: <code>main.py --build</code> regenerates the evidence, the stdlib suite validates the rules and <code>relatorio.py</code> renders the report.",
    "agt.guicap": "Browsing the report the project generates: the measured numbers, nothing estimated.",
    "agt.m1": "tasks evaluated against the reference",
    "agt.m2": "tool-call accuracy",
    "agt.m3": "trajectory accuracy",
    "agt.m4": "extra calls detected",
    "agt.d1": "The path matters: a right answer via the wrong tool does not score full marks.",
    "agt.d2": "Extra-call detection exposes agents that wander beyond the reference.",
    "agt.d3": "CI-ready: stdlib only, no secrets, no network — same data, same numbers.",
    "agt.limit": "Known limitations: reference trajectories are curated by hand (3 tasks); order comparison is positional — branching-valid trajectories need a richer reference.",

    "mob.h2": "MOBILE projects",
    "mob.sub": "AI projects for smartphone operating systems — Android and iOS — built, measured and tested by JASPEM's mobile agent.",
    "mob.c1h": "Android/iOS crash triage",
    "mob.c1d": "logcat + .ips: 7 events triaged, 6 crashes and 1 ANR, with precision/recall 1.0 against a labeled gold standard.",

    "mct.title": "Android/iOS crash triage — J.M. Pedrosa",
    "mct.meta": "Showcase: deterministic crash triage for Android (logcat) and iOS (.ips) — root cause, signatures and precision/recall measured against a labeled gold standard.",
    "mct.kick": "Real-execution showcase — Mobile (Android/iOS)",
    "mct.h1": "Android/iOS crash triage",
    "mct.sub": "Reads <strong>Android logcat</strong> (FATAL EXCEPTION, ANR, Fatal signal) and <strong>iOS .ips crash reports</strong>, classifies the root cause of each event and ranks the most frequent signatures — with <strong>classifier precision and recall measured</strong> against a labeled gold standard, no model and no network.",
    "mct.cta": "See real execution",
    "mct.arqsub": "Two real operating-system formats, one deterministic pipeline: parse, classify, aggregate and measure.",
    "mct.n1": "logcat (Android)", "mct.n1s": "FATAL · ANR · signal",
    "mct.n2": "crash report .ips (iOS)", "mct.n2s": "exception · termination",
    "mct.n3": "Parsers", "mct.n3s": "threadtime + JSON",
    "mct.n4": "Classifier", "mct.n4s": "normalized root cause",
    "mct.n5": "Aggregation", "mct.n5s": "ranked signatures",
    "mct.n6": "Measured report", "mct.n6s": "evidencia.json + precision/recall",
    "mct.exe": "Real execution",
    "mct.execap": "Measured run: <code>main.py --demo</code> triages the logcat and the .ips reports, <code>--build</code> records the evidence and the stdlib suite (10 tests) validates parsers, classifier and metrics.",
    "mct.guicap": "Browsing the report the project generates: measured cards, events by root cause and top signatures — nothing estimated.",
    "mct.m1": "events triaged (5 Android + 2 iOS)",
    "mct.m2": "crashes + ANR detected",
    "mct.m3": "classifier precision",
    "mct.m4": "classifier recall",
    "mct.d1": "Real operating-system format knowledge: logcat threadtime and iOS .ips payload, without external libraries.",
    "mct.d2": "Measured mobile reliability: normalized root cause, signature aggregation and precision/recall against a labeled gold standard.",
    "mct.d3": "CI-ready: stdlib only, deterministic, no secrets and no network — same data, same numbers.",
    "mct.limit": "Known limitations: the parser covers logcat in threadtime format (brief is not supported); only the JSON payload of a real .ips is ingested (cutting out the header is out of scope); the classifier is deterministic — exceptions outside the tables fall into <code>*_unknown</code> and show up in the evidence.",

    "cl.title": "Brazil climate pipeline — J.M. Pedrosa",
    "cl.meta": "Showcase: public climate data pipeline for Brazil — 284,910 rows with measured hygiene and an interactive panel.",
    "cl.kick": "Real-execution showcase — Data",
    "cl.h1": "Public data pipeline — Brazil climate",
    "cl.sub": "ETL over 25 years of Open-Meteo open data for 30 state capitals: 284,910 rows with rule-based cleaning, dedupe by key and rejections traced by reason — answering three questions about hot days, decade growth and rainfall in an interactive panel.",
    "cl.cta": "See real execution",
    "cl.arqsub": "Collection with cache and rate-limit, cleaning with declared rules, a single analytical base and a panel that never invents numbers.",
    "cl.n1": "Open-Meteo API", "cl.n1s": "open data · attribution",
    "cl.n2": "Ingestion", "cl.n2s": "cache + rate-limit",
    "cl.n3": "Cleaning + validation", "cl.n3s": "ranges · dedupe · dates",
    "cl.nrej": "Traced rejections", "cl.nrejs": "rejeitos.csv · reason",
    "cl.n4": "analise.csv", "cl.n4s": "284,910 clean rows",
    "cl.n5": "Streamlit panel", "cl.n5s": "filters · metrics · charts",
    "cl.n6": "3 questions answered", "cl.n6s": "hot days · growth · rain",
    "cl.exe": "Real execution",
    "cl.execap": "Real recording of the running panel (Playwright + ffmpeg): scrolling through sections and applying a region filter live on the clean base.",
    "cl.g1": "Rainfall by region and year (Altair) over the filtered base.",
    "cl.g2": "Data quality: read, approved and rejected with reason.",
    "cl.g3": "Region filter removed live — metrics recomputed on the spot.",
    "cl.m1": "rows read from the public API",
    "cl.m2": "approved by the cleaning rules",
    "cl.m3": "rejections without a recorded reason",
    "cl.m4": "automated pipeline tests",
    "cl.d1": "Measured data hygiene: range rules, dedupe by key and rejections traced by reason.",
    "cl.d2": "Reproducibility: the same commands regenerate base, panel and cleaning report.",
    "cl.d3": "Honest interface: the panel guides the user when the base is missing, instead of crashing.",
    "cl.limit": "Known limitation: the panel depends on the local base <code>data/analise.csv</code>; there is no public panel deployment.",

    "fin.title": "Personal finance API — J.M. Pedrosa",
    "fin.meta": "Showcase: personal finance API with business rules guaranteed by the database — transactions, rollback and measured monthly close.",
    "fin.kick": "Real-execution showcase — API + database",
    "fin.h1": "Personal finance API — rules the database guarantees",
    "fin.sub": "CLI and REST API over a real PostgreSQL: a transfer moves two accounts in a single transaction, invalid values are rejected with rollback, and the monthly report closes against account balances — demonstrated live against the database, not against mocks.",
    "fin.cta": "See real execution",
    "fin.arqsub": "Two entries (CLI and API) share the same rules engine; the database enforces constraints and transactions.",
    "fin.n1": "CLI panel", "fin.n1s": "python painel.py",
    "fin.n2": "REST API FastAPI", "fin.n2s": "JWT · bcrypt · OpenAPI",
    "fin.n3": "Business rules", "fin.n3s": "values · balances · goals",
    "fin.n4": "PostgreSQL", "fin.n4s": "CHECK · transactions · rollback",
    "fin.n5": "Monthly report", "fin.n5s": "close + reconciliation",
    "fin.exe": "Real execution",
    "fin.execap": "Real output of the CLI panel against PostgreSQL: re-run without duplicating, invalid expense rejected, transfer without balance rolled back and monthly close checked account by account.",
    "fin.g1": "Swagger UI generated by the running application (OpenAPI 3.1).",
    "fin.m1": "automated tests (rules + API)",
    "fin.m2": "monthly close: report matches the balance",
    "fin.m3": "accounts reconciled in the report",
    "fin.m4": "divergences in the monthly close",
    "fin.d1": "Real transactionality: transfer debit+credit with the same transfer_id or nothing.",
    "fin.d2": "Fail-closed validation: invalid value and insufficient balance rejected with structured error.",
    "fin.d3": "Security: login JWT with expiration, bcrypt hash and credentials only via environment variable.",
    "fin.limit": "Known limitation: depends on a local PostgreSQL instance; there is no public API deployment.",

    "orch.title": "Multiagent orchestrator — J.M. Pedrosa",
    "orch.meta": "Showcase: deterministic multiagent orchestrator with DAG, retry with feedback and auditable human approval gate.",
    "orch.kick": "Real-execution showcase — Agents",
    "orch.h1": "Deterministic and auditable multiagent orchestrator",
    "orch.sub": "Plans a research → writing → review DAG, rejections trigger retry with reviewer feedback, and sensitive actions pass through a human approval gate — all recorded in a JSONL trail, with a 100% stdlib core.",
    "orch.cta": "See real execution",
    "orch.arqsub": "The orchestrator dispatches by dependencies; agents do not know each other (pub/sub bus); every sensitive decision becomes an audit line.",
    "orch.n1": "CLI / API", "orch.n1s": "optional FastAPI",
    "orch.n2": "Orchestrator", "orch.n2s": "plan as DAG",
    "orch.n3": "Research agent", "orch.n3s": "curated corpus",
    "orch.n4": "Writing agent", "orch.n4s": "template or LLM",
    "orch.n5": "Review agent", "orch.n5s": "checklist → score 0..1",
    "orch.retry": "score &lt; 0.7 + feedback",
    "orch.n6": "Approval gate", "orch.n6s": "sensitive actions",
    "orch.n7": "approvals.jsonl", "orch.n7s": "JSONL audit",
    "orch.n8": "run.jsonl + evidencia.json", "orch.n8s": "measured evidence of the run",
    "orch.exe": "Real execution",
    "orch.execap": "Measured offline demo (<code>python main.py --demo --topic rag</code>) followed by the test suite — real numbers, reproducible at any time.",
    "orch.m1": "tasks completed in the DAG",
    "orch.m2": "reviewer score · verdict approved",
    "orch.m3": "characters of article via approval gate",
    "orch.m4": "tests · 100% stdlib core",
    "orch.d1": "Deterministic and offline core: same input, same output — CI-friendly.",
    "orch.d2": "Isolated failures: an agent exception does not kill the run; retry with reviewer feedback.",
    "orch.d3": "Auditable human approval: every sensitive action produces a decision recorded in JSONL.",
    "orch.limit": "Known limitation: the offline demo uses a curated corpus; prose generation via Ollama is optional and not active in this run.",

    "ml.title": "Machine learning pipeline — J.M. Pedrosa",
    "ml.meta": "Showcase: machine learning pipeline with model comparison by cross-validation, versioned registry with hashes and drift monitor.",
    "ml.kick": "Real-execution showcase — MLOps",
    "ml.h1": "Machine learning pipeline with measured evidence",
    "ml.sub": "Full cycle: deterministic stratified split, EDA, comparison of 4 models by cross-validation, versioned registry with SHA-256 hash, drift monitor and inference API that refuses corrupted artifacts.",
    "ml.cta": "See real execution",
    "ml.arqsub": "Each stage writes structured evidence; the registry only accepts an artifact whose hash matches.",
    "ml.n1": "Digits 1797×64", "ml.n1s": "scikit-learn · no network",
    "ml.n2": "data.py", "ml.n2s": "stratified split + EDA",
    "ml.n3": "features.py", "ml.n3s": "identity · PCA 95%",
    "ml.n4": "train.py", "ml.n4s": "zoo 4 models + CV",
    "ml.n5": "registry.py", "ml.n5s": "version + SHA-256 hash",
    "ml.n6": "monitor + serve", "ml.n6s": "drift z-score · API",
    "ml.exe": "Real execution",
    "ml.execap": "Real comparative training (<code>python main.py train</code>) followed by the test suite — registry v3 written with artifact and data hashes.",
    "ml.g1": "Comparison generated from the real numbers of <code>evidencia.json</code> from this run.",
    "ml.m1": "test accuracy — SVM RBF selected",
    "ml.m2": "cross-validation (±0.004) of the selected model",
    "ml.m3": "train→test drift: max z (threshold 3.0)",
    "ml.m4": "tests + inference API smoke test",
    "ml.d1": "Reproducibility: stratified split and fixed seed — same result on every run.",
    "ml.d2": "Model engineering with discipline: declared selection, versioned registry and verified hash.",
    "ml.d3": "Defensive operations: the inference API refuses corrupted artifacts and the monitor measures drift per attribute.",
    "ml.limit": "Known limitation: the demo dataset (Digits) is bundled with scikit-learn; the goal is to demonstrate the engineering cycle, not the record on the dataset.",

    "fin.exe2": "Real interaction with the live API (Swagger UI): <code>/health</code> answers 200 and <code>/contas</code> without a token is refused with 401 — the fail-closed rule working in the interface.",
    "fin.cli": "CLI against the database",
    "fin.g3": "Verified monthly close: receitas, despesas and resultado match the account balances.",
    "fin.g4": "Expenses by category in the real database — total checked in the report.",
    "fin.g5": "Monthly goal progress and balances per account, read-only queries.",

    "ml.api.h2": "API in practice",
    "ml.api.sub": "Real call to the running inference API: the first sample of the test set goes in and the registered model answers — a hit against the true label.",
    "ml.api.req": "Request (sample digits.data[0], 64 attributes)",
    "ml.api.res": "API response (model v3)",
    "ml.api.ok": "True class of the sample: 0 — the prediction matches, served by the v3 artifact whose hash the registry verified before loading.",
    "ml.g2": "Swagger UI of the inference API serving the v3 model from the registry.",
    "ml.g3": "<code>/modelo</code> endpoint executed in Swagger: metrics and SHA-256 hashes of the served artifact.",
    "ml.reg.h2": "Versioned registry",
    "ml.reg.sub": "Each training writes a version with artifact and data hashes — the API only serves what checks out.",

    "orch.trace.h2": "Audit trail",
    "orch.trace.sub": "Every run writes events in JSONL — the same trail that serves as audit becomes visual evidence.",
    "orch.trace.note": "Events of the last run recorded in <code>data/run.jsonl</code> and <code>data/approvals.jsonl</code> — the cyan sweep in the diagram above shows this execution order.",
    "orch.art.h2": "Generated article",
    "orch.art.sub": "Real output of the writing agent, saved only after approval at the gate — with sources cited per claim.",
    "orch.art.meta": "outputs/artigo_212c79ae.md · written via approval gate (write_file, decision: auto)",
    "orch.art.intro": "Introduction",
    "orch.art.dev": "Body",
    "orch.art.conc": "Conclusion"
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
    var tKey = document.documentElement.getAttribute("data-title-en") || "title";
    document.title = lang === "en" ? (EN[tKey] || EN["title"]) : originals["title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var dKey = document.documentElement.getAttribute("data-desc-en") || "meta.desc";
      meta.setAttribute("content", lang === "en" ? (EN[dKey] || EN["meta.desc"]) : originals["meta.desc"]);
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
