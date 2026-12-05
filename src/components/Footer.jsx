import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "sanvi.naik0103@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16">
        <span
          className="font-mono-tech text-xs tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          08 // CONTACT
        </span>

        <h2 className="font-display mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Want to talk systems, open source, or research collaborations?
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs uppercase tracking-wider">
          <a
            href={`mailto:${email}`}
            className="rounded border px-4 py-2.5 font-medium transition-opacity hover:opacity-85"
            style={{
              borderColor: "var(--accent)",
              backgroundColor: "var(--accent)",
              color: "#fff",
            }}
          >
            Email Me ↗
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex cursor-pointer items-center gap-2 rounded border px-4 py-2.5 transition-opacity hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg)",
            }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Copied {email}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {email}
              </>
            )}
          </button>

          <a
            href="https://github.com/sanvinaik"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border-b pb-1 hover:opacity-70"
            style={{ borderColor: "var(--ink)" }}
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border-b pb-1 hover:opacity-70"
            style={{ borderColor: "var(--ink)" }}
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono-tech text-[11px]"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          <span>SANVI NAIK · BUILT FROM SCRATCH WITH REACT + TAILWIND</span>
          <span>MUMBAI, INDIA · 2026</span>
        </div>
      </div>
    </footer>
  );
}