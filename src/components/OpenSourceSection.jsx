import { ArrowUpRight, GitPullRequest, GitMerge } from "lucide-react";
import contributionsData from "../data/contributions.json";

function formatDate(isoString) {
  if (!isoString) return null;
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ContributionRow({ item, isMerged }) {
  const mergedDate = formatDate(item.mergedAt);

  return (
    <div
      className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start sm:p-6"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs">
          <span
            className="inline-flex items-center gap-1 font-semibold"
            style={{ color: "var(--accent)" }}
          >
            {isMerged ? (
              <GitMerge className="h-3.5 w-3.5" />
            ) : (
              <GitPullRequest className="h-3.5 w-3.5" />
            )}
            {item.ticket ? `${item.ticket}` : `PR #${item.number}`}
          </span>

          {item.ticket && item.number > 0 && (
            <span style={{ color: "var(--muted)" }}>· PR #{item.number}</span>
          )}

          <span
            className="rounded border px-2 py-0.5 text-[10px]"
            style={{
              borderColor: isMerged ? "var(--accent)" : "var(--border)",
              backgroundColor: "var(--bg)",
              color: isMerged ? "var(--accent)" : "var(--muted)",
            }}
          >
            {item.status}
          </span>

          {isMerged && mergedDate && (
            <span className="text-[11px]" style={{ color: "var(--muted)" }}>
              · Merged {mergedDate}
            </span>
          )}
        </div>

        <h4 className="font-display text-lg font-semibold">{item.title}</h4>

        {item.detail && (
          <p
            className="max-w-2xl text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {item.detail}
          </p>
        )}
      </div>

      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-xs uppercase underline underline-offset-4 hover:opacity-75"
        style={{ color: "var(--ink)" }}
      >
        PR ↗
      </a>
    </div>
  );
}

export default function OpenSourceSection() {
  const { repositories, lastSynced } = contributionsData;
  const syncedLabel = formatDate(lastSynced);

  return (
    <section
      id="opensource"
      className="bg-ledger-rules border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        {repositories.map((repo) => (
          <div key={repo.repo} className="space-y-8">
            {/* Section Header */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 font-mono-tech text-xs tracking-widest uppercase">
                  <span style={{ color: "var(--muted)" }}>04 // OPEN SOURCE</span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px]"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      color: "var(--accent)",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    GITHUB SYNCED
                  </span>
                </div>

                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {repo.label}
                </h2>
                <p
                  className="mt-1 font-mono-tech text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  {repo.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={repo.pullsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium uppercase transition-opacity hover:opacity-75"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--surface)",
                    color: "var(--accent)",
                  }}
                >
                  All My PRs <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium uppercase transition-opacity hover:opacity-75"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  Upstream Repo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Live Contribution Counters */}
            <div className="grid grid-cols-3 gap-4">
              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div
                  className="font-display text-3xl font-bold sm:text-4xl"
                  style={{ color: "var(--accent)" }}
                >
                  {String(repo.counts.merged).padStart(2, "0")}
                </div>
                <div
                  className="mt-1 font-mono-tech text-[11px] tracking-wider uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  MERGED PRs
                </div>
              </div>

              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="font-display text-3xl font-bold sm:text-4xl">
                  {String(repo.counts.active).padStart(2, "0")}
                </div>
                <div
                  className="mt-1 font-mono-tech text-[11px] tracking-wider uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  ACTIVE PRs
                </div>
              </div>

              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="font-display text-3xl font-bold sm:text-4xl">
                  {repo.since}
                </div>
                <div
                  className="mt-1 font-mono-tech text-[11px] tracking-wider uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  CONTRIBUTING SINCE
                </div>
              </div>
            </div>

            {/* Merged Contributions Ledger */}
            {repo.merged.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span
                    className="font-semibold tracking-wider uppercase"
                    style={{ color: "var(--ink)" }}
                  >
                    MERGED CONTRIBUTIONS ({repo.merged.length})
                  </span>
                  {syncedLabel && (
                    <span
                      className="text-[11px]"
                      style={{ color: "var(--muted)" }}
                    >
                      Synced {syncedLabel}
                    </span>
                  )}
                </div>

                <div
                  className="divide-y rounded-xl border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  {repo.merged.map((item) => (
                    <ContributionRow
                      key={`merged-${item.number}-${item.ticket}`}
                      item={item}
                      isMerged={true}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Active / In-Review PRs Subsection */}
            {repo.active.length > 0 && (
              <div className="space-y-3">
                <div
                  className="font-mono-tech text-xs font-semibold tracking-wider uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  ACTIVE / IN REVIEW ({repo.active.length})
                </div>

                <div
                  className="divide-y rounded-xl border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  {repo.active.map((item) => (
                    <ContributionRow
                      key={`active-${item.number}-${item.ticket}`}
                      item={item}
                      isMerged={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}