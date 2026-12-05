export const EXPERIENCE = [
  {
    id: "brainchain",
    role: "Research Intern — Information Retrieval & Vector Systems",
    organization: "BrainChain",
    timeframe: "2026 — Present",
    location: "Remote / Mumbai",
    status: "RESEARCH INTERNSHIP",
    summary:
      "Designing and benchmarking a 3-stage asymmetric vector retrieval pipeline for collaborator and skill-need matchmaking—solving the mismatch between terse project queries and multi-faceted builder profiles.",
    highlights: [
      "Engineered an asymmetric dual-encoder + HNSW candidate recall stage that projects sparse problem statements and dense contributor histories into a unified latent space.",
      "Built a complementary co-build graph re-weighting layer to reward missing skill coverage and mitigate hubness bias over duplicate keyword overlap.",
      "Integrated a lightweight cross-encoder re-ranker over top-K candidates, significantly improving precision@5 while keeping end-to-end query latency under 100ms.",
    ],
    stack: ["Python", "PyTorch", "HNSW / Vector DB", "SentenceTransformers", "FastAPI"],
    diagramStages: [
      {
        id: "encode",
        label: "01. Asymmetric Encoder",
        detail:
          "Projects terse problem statements and rich builder histories into a shared dual-encoder latent space.",
      },
      {
        id: "hnsw",
        label: "02. HNSW Candidate Recall",
        detail:
          "Retrieves top-K semantically adjacent profiles in sub-10ms using hierarchical navigable small-world graphs.",
      },
      {
        id: "graph",
        label: "03. Co-Build Graph Boost",
        detail:
          "Re-weights candidates using past collaboration topology and complementary stack coverage rather than duplicate overlap.",
      },
      {
        id: "rerank",
        label: "04. Cross-Encoder Rank",
        detail:
          "Scores top candidates jointly against query constraints to surface high-precision collaborator matches.",
      },
    ],
    caseStudySlug: "brainchain",
  },
];

export const PROJECTS = [
  {
    slug: "ai-git",
    index: "01",
    title: "AI-Git",
    subtitle: "Content-Addressed Version Control for Large AI Models & Datasets",
    role: "Co-Creator & Systems Developer",
    timeframe: "2026 — Present",
    status: "ACTIVE // STANDALONE ENGINE",
    stack: ["C++", "FastCDC", "SHA-256", "SQLite", "MinIO / S3", "Python CLI"],
    summary:
      "Git chokes on multi-gigabyte model weights and dataset revisions because binary diffs explode repo history. AI-Git replaces line-based diffing with content-defined chunking (FastCDC) and content-addressable storage (CAS), deduplicating unchanged tensor blocks across checkpoints.",
    metrics: [
      { label: "CHUNKING", value: "FastCDC (Variable)" },
      { label: "ADDRESSING", value: "SHA-256 CAS" },
      { label: "METADATA", value: "SQLite Manifest" },
    ],
    diagramStages: [
      {
        id: "ingest",
        label: "01. Artifact Stream",
        detail:
          "Reads raw .safetensors, .pt, or Parquet files via buffered streaming I/O without loading full multi-GB tensors into RAM.",
      },
      {
        id: "chunk",
        label: "02. FastCDC Slicer",
        detail:
          "Gear-hash rolling window cuts variable-size chunks (min 16KB, avg 64KB, max 256KB) so byte insertions don't shift downstream boundaries.",
      },
      {
        id: "hash",
        label: "03. SHA-256 CAS",
        detail:
          "Computes cryptographic digest per chunk; skips disk/object writes if digest already exists in the local or MinIO object store.",
      },
      {
        id: "manifest",
        label: "04. SQLite Commit DAG",
        detail:
          "Records ordered chunk lists, commit parentage, and branch refs in an atomic SQLite WAL database for O(1) checkout lookups.",
      },
    ],
    caseStudy: {
      problem:
        "Standard Git stores full binary blobs per commit or relies on Git LFS pointer files that lack sub-file deduplication. Fine-tuning a 7B model or appending rows to a dataset forces re-uploading gigabytes of mostly unchanged bytes.",
      constraints:
        "Must run smoothly on consumer laptops without exhausting RAM, survive interrupted network pushes, and avoid heavy external daemons.",
      architecture:
        "A C++ core engine performs streaming FastCDC chunking and SHA-256 hashing, paired with a SQLite manifest tracking commit DAGs and chunk offsets, and pluggable local filesystem / MinIO S3-compatible remote storage.",
      tradeoffs:
        "Chose FastCDC over Rabin fingerprinting for ~3x faster boundary detection with simpler gear tables, and SQLite over RocksDB to keep the binary portable with zero background compaction overhead.",
      challenges:
        "Handling partial remote uploads cleanly without corrupting manifest state—solved by writing remote chunks to temporary keys and committing manifest rows only after all chunk digests verify.",
      impact:
        "Eliminates redundant storage across iterative model checkpoints where >75% of weights remain static between fine-tuning runs.",
      learned:
        "Designing storage engines forces extreme discipline around idempotency, endianness, and failure recovery at every I/O boundary.",
      nextSteps:
        "Adding parallel multi-part S3 chunk uploads, zstd compression per chunk before CAS write, and a lightweight diff inspector for tensor metadata.",
    },
    links: {
      repo: "https://github.com/Aarya-2601/AI-GIT",
    },
  },
  {
    slug: "cp-compass",
    index: "02",
    title: "CP-Compass",
    subtitle: "Competitive Programming Telemetry & Post-Contest Reflection Engine",
    role: "Solo Builder",
    timeframe: "2026",
    status: "LIVE TOOL // PERSONAL",
    stack: ["React", "FastAPI", "SQLite", "Codeforces API", "Tailwind CSS"],
    summary:
      "Built to stop mindless problem grinding. Aggregates submission telemetry across Codeforces, CodeChef, and LeetCode, surfaces weak algorithmic tags by time-to-solve, and enforces structured post-mortem notes on every failed contest problem.",
    metrics: [
      { label: "SOURCES", value: "CF · CC · LC" },
      { label: "TRACKED", value: "230+ Problems" },
      { label: "BACKEND", value: "FastAPI + SQLite" },
    ],
    diagramStages: [
      {
        id: "sync",
        label: "01. Telemetry Sync",
        detail:
          "Polls platform submission APIs and normalizes verdict codes, problem ratings, and algorithmic tags.",
      },
      {
        id: "decay",
        label: "02. Weak-Tag Detector",
        detail:
          "Computes weighted accuracy and retry count across DP, Graphs, Greedy, and Number Theory buckets.",
      },
      {
        id: "reflect",
        label: "03. Mistake Ledger",
        detail:
          "Links WA/TLE verdicts to structured root-cause tags (edge case, off-by-one, wrong greedy invariant).",
      },
      {
        id: "queue",
        label: "04. Spaced Upsolve",
        detail:
          "Schedules unsolved contest problems back into a daily upsolve queue based on rating delta.",
      },
    ],
    caseStudy: {
      problem:
        "Standard rating graphs tell you *that* you lost rating, not *why*—making it easy to solve 200 comfortable problems while repeatedly failing the same DP state-transition or greedy proof patterns under clock pressure.",
      constraints:
        "Zero-friction logging during daily college schedules and instant filtering across hundreds of submissions.",
      architecture:
        "FastAPI ingestion workers normalize platform API responses into SQLite, paired with a minimalist React analytics dashboard.",
      tradeoffs:
        "Used local SQLite with periodic JSON snapshots instead of cloud Postgres so the tracker works offline on campus Wi-Fi.",
      challenges:
        "Unifying inconsistent tag taxonomies across Codeforces and LeetCode into a single clean skill graph.",
      impact:
        "Turned post-contest upsolving into a repeatable feedback loop across 230+ solved problems and VJTI CP Club practice sets.",
      learned:
        "The best personal developer tools optimize for fast data entry—if logging a takeaway takes more than 15 seconds, you won't do it.",
      nextSteps:
        "Adding automated virtual-contest pacing charts comparing first-AC timestamps against target rating percentiles.",
    },
    links: {
      repo: "https://github.com/sanvinaik",
    },
  },
];

export const EXTRA_CASE_STUDIES = [
  {
    slug: "brainchain",
    index: "EXP-01",
    title: "BrainChain Research",
    subtitle: "3-Stage Asymmetric Vector Retrieval for Collaborator Matchmaking",
    role: "Research Intern",
    timeframe: "2026 — Present",
    status: "RESEARCH INTERNSHIP",
    stack: ["Python", "PyTorch", "HNSW / Vector DB", "SentenceTransformers", "FastAPI"],
    diagramStages: EXPERIENCE[0].diagramStages,
    caseStudy: {
      problem:
        "Keyword search misses builders with transferable systems skills, while naive embedding similarity matches people who look identical on paper rather than people whose skills complement a project's missing pieces.",
      constraints:
        "Low query latency (<100ms end-to-end) with cold-start profiles that have minimal text descriptions.",
      architecture:
        "Three-stage funnel: (1) Asymmetric bi-encoder HNSW recall, (2) Complementary skill-gap scoring over repository/project graphs, and (3) Lightweight cross-encoder re-ranking.",
      tradeoffs:
        "Separated recall (bi-encoder) from fine-grained interaction (cross-encoder) so expensive attention runs only on the top 25 candidates instead of the entire index.",
      challenges:
        "Preventing popular generalists from dominating top-K results—mitigated via hubness normalization on embedding cosine distances.",
      impact:
        "Significantly higher precision@5 on curated project-to-builder benchmark pairs compared to single-stage dense retrieval.",
      learned:
        "In retrieval systems, representation asymmetry and post-retrieval normalization matter just as much as the underlying embedding model.",
      nextSteps:
        "Evaluating learned sparse-dense hybrid weights (SPLADE + dense) for exact framework/library matching.",
    },
    links: {
      repo: "https://github.com/sanvinaik",
    },
  },
];

export const OPEN_SOURCE = {
  project: "Apache Fineract",
  tagline: "Enterprise Core Banking Engine · Java 21 · Spring Boot · JPA · Liquibase",
  repoUrl: "https://github.com/apache/fineract",
  summary:
    "Contributing bug fixes, persistence lifecycle flushes, scheduler retry safeguards, and multi-database integration tests (PostgreSQL & MariaDB) to Apache Fineract's core savings, loan, and accounting engines.",
  contributions: [
    {
      ticket: "FINERACT-3363",
      pr: "PR #7146",
      status: "MERGED",
      title: "Fix NullPointerException on backdated savings account withdrawals",
      detail:
        "Traced entity persistence timing during backdated withdrawal processing; invoked saveAllAndFlush() prior to journal entry generation so transaction IDs resolve cleanly across JPA providers.",
      url: "https://github.com/apache/fineract/pull/7146",
    },
    {
      ticket: "FINERACT-3206",
      pr: "IN REVIEW",
      status: "ACTIVE",
      title: "Dependent savings accrual reversal logic in pivot-date mode",
      detail:
        "Extending backdated savings accrual reversals to accurately recalculate and reverse dependent accrual entries when transactions cross pivot-date boundaries.",
      url: "https://github.com/apache/fineract",
    },
    {
      ticket: "FINERACT-3379",
      pr: "PATCH",
      status: "ACTIVE",
      title: "Scheduler retry fallback & veto guardrails",
      detail:
        "Hardening batch job scheduler retry behavior to prevent duplicate execution races under concurrent node misfires.",
      url: "https://github.com/apache/fineract",
    },
    {
      ticket: "FINERACT-3173",
      pr: "REFACTOR",
      status: "ACTIVE",
      title: "Decouple domain calculation logic from loan persistence entities",
      detail:
        "Extracting pure financial calculation routines out of heavy JPA entity classes into isolated, unit-testable domain services.",
      url: "https://github.com/apache/fineract",
    },
  ],
};

export const TECH_STACK = [
  {
    category: "LANGUAGES",
    items: ["C++", "Java 21", "Python", "SQL", "JavaScript (ES6+)", "C"],
  },
  {
    category: "BACKEND & STORAGE",
    items: [
      "Spring Boot",
      "FastAPI",
      "JPA / Hibernate",
      "PostgreSQL",
      "MariaDB",
      "SQLite (WAL)",
      "Liquibase",
      "MinIO / S3",
    ],
  },
  {
    category: "ML, IR & QUANTUM",
    items: [
      "PyTorch",
      "SentenceTransformers",
      "HNSW / Vector Search",
      "OpenCV",
      "NumPy",
      "Google OR-Tools",
      "IBM Qiskit",
    ],
  },
  {
    category: "SYSTEMS & TOOLING",
    items: [
      "Git / GitHub Actions",
      "Gradle / Maven",
      "Linux / PowerShell",
      "FastCDC / CAS",
      "React",
      "Tailwind CSS",
    ],
  },
];

export const CP_AND_ACHIEVEMENTS = {
  platforms: [
    {
      name: "LeetCode",
      metric: "230+ Solved",
      focus: "Graphs, Dynamic Programming, Trees & Sliding Window",
      url: "https://leetcode.com/",
    },
    {
      name: "CodeChef",
      metric: "2★ Rated",
      focus: "Div-3 / Div-2 Contests & Constructive Algorithms",
      url: "https://www.codechef.com/",
    },
    {
      name: "Codeforces",
      metric: "Active",
      focus: "Speed Implementation, Math & Greedy Invariants",
      url: "https://codeforces.com/",
    },
  ],
  achievements: [
    {
      badge: "PROJECT X // SELECTED",
      title: "Selected for Project X — VJTI Technical Mentorship Program",
      detail:
        "Selected through multi-stage technical proposal review and interviews to build AI-Git—a standalone content-addressed version control engine for large AI/ML artifacts.",
    },
    {
      badge: "CLUB SELECTION // VJTI",
      title: "Selected Member — VJTI Competitive Programming Club",
      detail:
        "Selected into VJTI's Competitive Programming Club; actively solving algorithmic problem sets under strict constraints and organizing hands-on Git & open-source onboarding events for first-year students.",
    },
    {
      badge: "OPEN SOURCE // APACHE",
      title: "Upstream Contributor — Apache Fineract Core Banking",
      detail:
        "Authored and merged upstream bug fixes and integration tests across Fineract's savings and general ledger modules.",
    },
  ],
};

export const NOW_ITEMS = [
  {
    tag: "RESEARCH INTERN",
    text: "Benchmarking asymmetric bi-encoder + cross-encoder retrieval pipelines at BrainChain.",
  },
  {
    tag: "OPEN SOURCE",
    text: "Shipping savings accrual reversal fixes (FINERACT-3206) and loan domain refactors upstream in Apache Fineract.",
  },
  {
    tag: "SYSTEMS",
    text: "Building out the standalone C++ FastCDC + SQLite storage engine for AI-Git under Project X.",
  },
  {
    tag: "ACADEMICS",
    text: "Second-year B.Tech Electronics Engineering at VJTI, Mumbai (8.66 CGPA) + weekly CP Club contest upsolving.",
  },
];