import fs from "node:fs";
import path from "node:path";

const GITHUB_USER = "sanvinaik";
const REPOS = [
  {
    repo: "apache/fineract",
    label: "Apache Fineract",
    tagline: "Enterprise Core Banking Engine · Java · Spring Boot · JPA · Liquibase",
    since: "2026",
  },
];

const ROOT = process.cwd();
const CURATED_PATH = path.join(ROOT, "src", "data", "curatedContributions.json");
const OUTPUT_PATH = path.join(ROOT, "src", "data", "contributions.json");

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "sanvi-portfolio-sync",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

function extractJiraTicket(title = "", body = "") {
  const match = `${title} ${body}`.match(/\b([A-Z]+-\d+)\b/);
  return match ? match[1] : null;
}

function summarizeBody(body = "") {
  if (!body) return "";
  const cleaned = body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/[#>*`_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > 220 ? `${cleaned.slice(0, 217)}...` : cleaned;
}

async function searchIssues(query) {
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100&sort=updated&order=desc`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.items || [];
}

async function run() {
  const curated = fs.existsSync(CURATED_PATH)
    ? JSON.parse(fs.readFileSync(CURATED_PATH, "utf8"))
    : {};

  const repositories = [];

  for (const cfg of REPOS) {
    const [mergedItems, openItems] = await Promise.all([
      searchIssues(`repo:${cfg.repo} type:pr author:${GITHUB_USER} is:merged`),
      searchIssues(`repo:${cfg.repo} type:pr author:${GITHUB_USER} is:open`),
    ]);

    const formatPR = (item, isMerged) => {
      const key = `${cfg.repo}#${item.number}`;
      const custom = curated[key] || {};
      const ticket = custom.ticket || extractJiraTicket(item.title, item.body);
      const cleanTitle = item.title.replace(/^\[?[A-Z]+-\d+\]?:?\s*/i, "");

      return {
        number: item.number,
        ticket,
        title: custom.title || cleanTitle,
        status: isMerged ? "MERGED" : item.draft ? "DRAFT" : "IN REVIEW",
        url: item.html_url,
        createdAt: item.created_at,
        mergedAt: item.pull_request?.merged_at || item.closed_at || null,
        detail: custom.detail || summarizeBody(item.body),
      };
    };

    const merged = mergedItems
      .map((item) => formatPR(item, true))
      .sort((a, b) => new Date(b.mergedAt) - new Date(a.mergedAt));

    const active = openItems
      .map((item) => formatPR(item, false))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    repositories.push({
      repo: cfg.repo,
      repoUrl: `https://github.com/${cfg.repo}`,
      pullsUrl: `https://github.com/${cfg.repo}/pulls/${GITHUB_USER}`,
      label: cfg.label,
      tagline: cfg.tagline,
      since: cfg.since,
      counts: {
        merged: merged.length,
        active: active.length,
      },
      merged,
      active,
    });
  }

  const nextPayload = {
    author: GITHUB_USER,
    repositories,
  };

  // Compare ignoring timestamp so git only commits when PR data actually changes
  if (fs.existsSync(OUTPUT_PATH)) {
    const existing = JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8"));
    const { lastSynced, ...existingComparable } = existing;
    if (JSON.stringify(existingComparable) === JSON.stringify(nextPayload)) {
      console.log("No PR changes detected. Skipping write.");
      return;
    }
  }

  const finalOutput = {
    lastSynced: new Date().toISOString(),
    ...nextPayload,
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(finalOutput, null, 2) + "\n");
  console.log(`Updated ${OUTPUT_PATH}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});