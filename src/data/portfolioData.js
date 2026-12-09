export const EXPERIENCE = [
  {
    id: "brainchain",
    role: "Research Intern - Information Retrieval & Vector Systems",
    organization: "Brainchain MPI People Pvt. Ltd.",
    timeframe: "2026 - Present",
    location: "Remote / Mumbai",
    status: "RESEARCH INTERNSHIP",
    offerLetterUrl:
      "https://drive.google.com/file/d/1siE4M0uUOr4IPQeruvH35FqTIL4Ok1Ee/view?usp=sharing",
    summary:
      "Working on a 3-stage asymmetric vector retrieval pipeline for collaborator and skill-need matchmaking, addressing the gap between short project queries and detailed builder profiles.",
    highlights: [
      "Built an asymmetric dual-encoder and HNSW candidate recall stage to map short problem descriptions and longer contributor histories into the same latent space.",
      "Added a co-build graph re-weighting step that rewards complementary skills and reduces hubness bias instead of relying only on keyword overlap.",
      "Integrated a lightweight cross-encoder re-ranker over the top-K candidates to improve precision@5 while keeping query latency under 100ms.",
    ],
    stack: ["Python", "PyTorch", "HNSW / Vector Search", "SentenceTransformers", "FastAPI"],
    diagramStages: [
      {
        id: "encode",
        label: "01. Asymmetric Encoder",
        detail:
          "Maps short problem statements and richer builder histories into a shared dual-encoder latent space.",
      },
      {
        id: "hnsw",
        label: "02. HNSW Candidate Recall",
        detail:
          "Retrieves top-K semantically close profiles in under 10ms using hierarchical navigable small-world graphs.",
      },
      {
        id: "graph",
        label: "03. Co-Build Graph Boost",
        detail:
          "Re-weights candidates using past collaboration history and complementary stack coverage rather than duplicate overlap.",
      },
      {
        id: "rerank",
        label: "04. Cross-Encoder Rank",
        detail:
          "Scores top candidates directly against query constraints to surface stronger collaborator matches.",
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
    timeframe: "2026 - Present",
    status: "ACTIVE // STANDALONE ENGINE",
    stack: ["C++", "FastCDC", "SHA-256", "SQLite", "MinIO / S3", "Python CLI"],
    summary:
      "Git's object model and Git LFS are not designed specifically for versioning large AI artifacts, leading to heavy storage and transfer overhead when changes are localized to small portions of large files. AI-Git explores a content-addressed approach using FastCDC content-defined chunking so unchanged chunks can be identified and reused across artifact versions.",
    metrics: [
      { label: "CHUNKING", value: "FastCDC (Variable)" },
      { label: "ADDRESSING", value: "SHA-256 CAS" },
      { label: "MANIFEST", value: "SQLite + MinIO/S3" },
    ],
    diagramStages: [
      {
        id: "ingest",
        label: "01. Artifact ingestion",
        detail:
          "Stream large files through buffered I/O without loading full multi-gigabyte tensors into RAM.",
      },
      {
        id: "chunk",
        label: "02. FastCDC chunking",
        detail:
          "Identify content-defined chunk boundaries using a gear-hash rolling window so local edits do not shift downstream chunks.",
      },
      {
        id: "hash",
        label: "03. SHA-256 content addressing",
        detail:
          "Generate cryptographic chunk identifiers and detect existing content to skip duplicate writes.",
      },
      {
        id: "manifest",
        label: "04. SQLite commit manifest",
        detail:
          "Record ordered chunk references, commit parentage, and version relationships inside an ACID SQLite manifest.",
      },
      {
        id: "remote",
        label: "05. Remote storage",
        detail:
          "Push and retrieve content-addressed chunks through MinIO and S3-compatible object storage.",
      },
    ],
    caseStudy: {
      problem:
        "Git's object model and Git LFS are not designed specifically for versioning large AI artifacts. While Git supports delta compression, large model checkpoints and evolving datasets can still result in substantial storage and transfer overhead, particularly when changes are localized to small portions of otherwise unchanged files. AI-Git explores a content-addressed approach using content-defined chunking, allowing unchanged chunks to be identified and reused across artifact versions.",
      constraints:
        "Needs to run smoothly on consumer laptops without exhausting RAM, survive interrupted network pushes, and avoid heavy external daemons.",
      architecture:
        "A C++ core engine handles streaming FastCDC chunking and SHA-256 hashing, paired with a SQLite manifest tracking commit DAGs, branch refs, and ordered chunk mappings, plus pluggable local filesystem and MinIO S3-compatible remote storage.",
      tradeoffs:
        "Chose FastCDC over Rabin fingerprinting for faster boundary detection with simpler lookup tables. For local metadata, SQLite was chosen over an embedded key-value store like RocksDB because commit history, branch refs, and ordered chunk mappings map naturally to relational tables with SQL queries, ACID transactions, and straightforward single-file inspection during debugging.",
      challenges:
        "Handling interrupted remote pushes without leaving the repository in a half-committed or dangling state. If a network drop occurs mid-upload, some chunks may reach object storage while the commit manifest has not yet been updated, or a manifest entry might reference missing blobs. Solved this by writing uploaded chunks to temporary staging keys, verifying SHA-256 digests before promoting objects to their final content-addressed paths, and committing manifest rows in SQLite only after all chunks are confirmed. On retry, existing content-addressed chunks are detected and skipped automatically, making pushes idempotent.",
      impact:
        "Substantially reduces storage and transfer overhead across iterative model checkpoints where most tensor blocks remain unchanged between fine-tuning runs.",
      learned:
        "Building storage infrastructure is as much about failure recovery and data consistency as it is about the core algorithm. Idempotency, partial writes, and integrity verification shape the reliability of the entire system.",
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
    stack: ["Python", "FastAPI", "SQLite", "Codeforces API"],
    summary:
      "Built to make competitive programming practice more deliberate. CP-Compass brings together submission history from Codeforces, CodeChef, and LeetCode to help identify recurring weaknesses, understand problem-solving patterns, and turn unsuccessful attempts into structured post-contest reviews. Rather than just tracking how many problems I've solved, it focuses on what those attempts reveal about how I solve problems.",
    metrics: [
      { label: "SOURCES", value: "CF · CC · LC" },
      { label: "TRACKED", value: "230+ Problems" },
      { label: "STORAGE", value: "Local SQLite" },
    ],
    diagramStages: [
      {
        id: "sync",
        label: "01. Submission Sync",
        detail:
          "Pulls submission history on demand via FastAPI endpoints, deduplicating entries by platform submission ID and normalizing problem keys.",
      },
      {
        id: "taxonomy",
        label: "02. Taxonomy & Metadata",
        detail:
          "Maps platform-specific tags into a common topic layer while retaining raw platform tags, difficulty ratings, and missing-metadata flags.",
      },
      {
        id: "reflect",
        label: "03. Post-Contest Review",
        detail:
          "Attaches structured failure notes to unsolved or slow problems, separating implementation bugs from approach-discovery gaps.",
      },
      {
        id: "upsolve",
        label: "04. Practice & Upsolve Queue",
        detail:
          "Surfaces topic-level patterns across difficulty, attempt history, and solve duration to prioritize which unsolved problems to revisit.",
      },
    ],
    differentiator: {
      headline: "Solved ≠ Understood",
      body: "A problem can be accepted without the underlying concept being understood. Conversely, an unsuccessful attempt can reveal a recurring weakness worth addressing.",
      questions: [
        "Which topics consistently take me longer to solve?",
        "Which problems do I repeatedly fail to solve?",
        "Am I struggling with implementation or approach discovery?",
        "Which previously unsolved problems should I revisit?",
      ],
    },
    practiceInsights: {
      note: "Replace the placeholder topic metrics below with your actual CP-Compass numbers or drop a dashboard screenshot at public/cp-compass-dashboard.png.",
      screenshotPath: "/cp-compass-dashboard.png",
      stats: [
        { label: "TRACKED PROBLEMS", value: "230+" },
        { label: "PLATFORMS", value: "03 (CF · CC · LC)" },
        { label: "ACTIVE UPSOLVE QUEUE", value: "Spaced Review" },
      ],
      topics: [
        {
          topic: "Dynamic Programming",
          status: "HIGH RETRY / LONGER SOLVE TIME",
          detail: "State transitions and optimization steps frequently require post-contest review.",
        },
        {
          topic: "Greedy & Constructive",
          status: "APPROACH DISCOVERY BOTTLENECK",
          detail: "Fast implementation once invariant is found, but prone to early wrong-answer assumptions.",
        },
        {
          topic: "Graphs & Trees",
          status: "STEADY ACCURACY",
          detail: "Consistent solve times on standard traversal and shortest-path variants; edge cases tracked on harder ratings.",
        },
      ],
    },
    caseStudy: {
      problem:
        "Most competitive programming platforms emphasize ratings, rankings, and solved counts. These metrics say relatively little about recurring weaknesses, time-to-solve patterns, or why a problem remained unsolved. CP-Compass aims to bridge that gap by turning submission history and post-contest reflections into actionable practice insights.",
      constraints:
        "Low-friction logging during daily college schedules, zero external cloud database overhead, and fast local querying across hundreds of submissions.",
      architecture:
        "On-demand FastAPI sync endpoints fetch submission history from platform APIs and persist records into SQLite. Duplicate submissions are prevented using composite uniqueness constraints on platform name and platform submission ID, while problems are normalized under canonical platform-prefixed keys (such as cf-1920C or lc-300). A curated mapping table links raw platform tags to unified topic categories while preserving the original platform metadata and handling missing or unrated problem fields gracefully. Analytics queries aggregate attempt counts, verdict distributions, problem ratings, and solve-time proxies directly from SQLite.",
      tradeoffs:
        "Chose SQLite over a hosted database to keep personal telemetry local, reduce infrastructure overhead, and make the tool usable without a persistent internet connection. Periodic JSON snapshots provide a portable backup of tracked data. One caveat: API synchronization itself still needs connectivity, as offline analytics and offline ingestion are different things.",
      challenges:
        "Unifying problem metadata across platforms without losing fidelity. The same problem can carry multiple tags, use different tag names across platforms (such as 'dp' vs. 'Dynamic Programming' or 'dsu' vs. 'Union Find'), lack tags altogether on certain contests, or sit at different levels of specificity. Instead of overwriting raw labels, CP-Compass stores the untouched platform tag payload alongside a many-to-many canonical topic mapping table, allowing cross-platform rollups without losing original granularity.",
      impact:
        "Built a unified view of 230+ tracked problems across competitive programming platforms, bringing submission telemetry, topic-level attempt analysis, and post-contest reflections into one workflow.",
      learned:
        "Raw counts are noisy unless paired with context. Combining attempt history, problem difficulty, solve duration, and short post-mortem notes creates a tighter feedback loop than a plain solved counter ever could.",
      nextSteps:
        "Adding automated virtual-contest pacing charts comparing first-AC timestamps against target rating percentiles and refining spaced-upsolve intervals.",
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
    title: "Brainchain MPI People Pvt. Ltd.",
    subtitle: "3-Stage Asymmetric Vector Retrieval for Collaborator Matchmaking",
    role: "Research Intern",
    timeframe: "2026 - Present",
    status: "RESEARCH INTERNSHIP",
    stack: ["Python", "PyTorch", "HNSW / Vector Search", "SentenceTransformers", "FastAPI"],
    diagramStages: EXPERIENCE[0].diagramStages,
    caseStudy: {
      problem:
        "Keyword search misses builders with transferable systems skills, while standard embedding similarity tends to match profiles that look identical on paper rather than people whose skills fill a project's missing gaps.",
      constraints:
        "Query latency needed to stay under 100ms end-to-end while handling cold-start profiles with sparse text descriptions.",
      architecture:
        "Three-stage pipeline: (1) Asymmetric bi-encoder HNSW recall, (2) Complementary skill-gap scoring over repository and project graphs, and (3) Lightweight cross-encoder re-ranking.",
      tradeoffs:
        "Separated candidate recall (bi-encoder) from fine-grained scoring (cross-encoder) so heavier attention runs only on the top 25 candidates instead of the full index.",
      challenges:
        "Keeping broad generalist profiles from dominating top-K results, addressed using hubness normalization on embedding cosine distances.",
      impact:
        "Improved precision@5 on curated project-to-builder evaluation pairs compared to single-stage dense retrieval.",
      learned:
        "In retrieval pipelines, representation asymmetry and post-retrieval normalization matter just as much as the choice of embedding model.",
      nextSteps:
        "Testing learned sparse-dense hybrid weights (SPLADE + dense) for exact framework and library matching.",
    },
    links: {
      repo: "https://github.com/sanvinaik",
    },
  },
];

export const OPEN_SOURCE = {
  project: "Apache Fineract",
  tagline: "Enterprise Core Banking Engine · Java 21 · SQL · Liquibase · Gradle",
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
        "Traced entity persistence timing during backdated withdrawal processing; invoked saveAllAndFlush() prior to journal entry generation so transaction IDs resolve cleanly across database providers.",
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
        "Extracting pure financial calculation routines out of heavy domain entity classes into isolated, unit-testable domain services.",
      url: "https://github.com/apache/fineract",
    },
  ],
};

export const TECH_STACK = [
  {
    category: "LANGUAGES",
    items: ["C++", "Java", "Python", "SQL", "C"],
  },
  {
    category: "BACKEND & STORAGE",
    items: [
      "FastAPI",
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
      "Streamlit",
    ],
  },
];

export const MILESTONES = {
  platforms: [
    {
      name: "LeetCode",
      metric: "230+ Solved",
      submetric: "Consistent Practice",
      focus: "Graphs · Dynamic Programming · Trees · Sliding Window",
      url: "https://leetcode.com/",
    },
    {
      name: "CodeChef",
      metric: "2★ Rated",
      submetric: "1410+ Rating",
      focus: "Division 3 Contests · Constructive Algorithms",
      url: "https://www.codechef.com/",
    },
    {
      name: "Codeforces",
      metric: "850+ Rating",
      submetric: "Active Competitor",
      focus: "Implementation · Mathematics · Greedy · Problem Solving",
      url: "https://codeforces.com/",
    },
  ],
  selections: [
    {
      badge: "PROJECT X // VJTI",
      highlight: "TECHNICAL MENTORSHIP",
      title: "Selected - Project X Technical Mentorship Program",
      detail:
        "Selected through a multi-stage technical proposal review and interview process to develop AI-Git, a standalone content-addressed version control system for large AI/ML artifacts.",
    },
    {
      badge: "COMMUNITY // VJTI",
      highlight: "ONLY 5 SELECTED IN FY · RE-SELECTED IN SY",
      title: "Competitive Programming Club - Selected Member",
      detail:
        "Selected among only 5 students across the entire first-year batch, and re-selected in second year through a competitive programming contest and 45-day consistency challenge. Participated in algorithmic problem-solving sessions and organized hands-on Git and open-source onboarding sessions for first-year students.",
    },
  ],
};

export const NOW_ITEMS = [
  {
    index: "01",
    tag: "RESEARCH",
    focus: "Asymmetric retrieval · Bi-encoders · Cross-encoders",
    context: "BrainChain Systems",
    detail:
      "Working on benchmarking asymmetric bi-encoder and cross-encoder retrieval pipelines at BrainChain Systems, exploring retrieval quality and ranking performance.",
  },
  {
    index: "02",
    tag: "OPEN SOURCE",
    focus: "Savings accruals · Persistence · Domain refactoring",
    context: "Apache Fineract",
    detail:
      "Contributing to Apache Fineract, currently working on savings accrual reversal logic, persistence issues, and domain-level refactoring.",
  },
  {
    index: "03",
    tag: "SYSTEMS",
    focus: "C++ · FastCDC · SHA-256 · SQLite",
    context: "AI-Git / Project X",
    detail:
      "Developing AI-Git, a standalone C++ content-addressed storage and version control engine for large AI artifacts, using FastCDC, SHA-256 and SQLite.",
  },
  {
    index: "04",
    tag: "ACADEMICS",
    focus: "Electronics Engineering · Competitive Programming",
    context: "VJTI Mumbai",
    detail:
      "Pursuing a B.Tech in Electronics Engineering at VJTI, Mumbai (8.66 CGPA), alongside competitive programming practice and weekly contest upsolving.",
  },
];