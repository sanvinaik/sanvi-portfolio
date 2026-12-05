import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function ArchitectureDiagram({ stages }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = stages[activeIdx] || stages[0];

  return (
    <div
      className="rounded-lg border p-4 sm:p-5"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="mb-3.5 flex items-center justify-between font-mono-tech text-[11px]">
        <span style={{ color: "var(--muted)" }}>
          SYSTEM PIPELINE // CLICK NODE TO INSPECT
        </span>
        <span style={{ color: "var(--accent)" }}>
          STAGE 0{activeIdx + 1} / 0{stages.length}
        </span>
      </div>

      {/* Responsive Schematic Node Grid (Zero Text Overflow) */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, idx) => {
          const isSelected = idx === activeIdx;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-md border p-3 text-left transition-all"
              style={{
                borderColor: isSelected ? "var(--accent)" : "var(--border)",
                backgroundColor: isSelected ? "var(--surface)" : "var(--bg)",
                boxShadow: isSelected ? "0 0 0 1px var(--accent)" : "none",
              }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: isSelected ? "var(--accent)" : "var(--border)",
                  }}
                />
                {idx < stages.length - 1 && (
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    style={{
                      color: idx < activeIdx ? "var(--accent)" : "var(--muted)",
                    }}
                  />
                )}
              </div>

              <span
                className="font-mono-tech text-xs leading-snug"
                style={{
                  color: "var(--ink)",
                  fontWeight: isSelected ? 600 : 400,
                }}
              >
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Explanation Readout */}
      <div
        className="mt-3.5 rounded border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--surface)",
        }}
      >
        <span
          className="mr-2 font-mono-tech text-xs font-semibold uppercase"
          style={{ color: "var(--accent)" }}
        >
          [{activeStage.label}]
        </span>
        <span style={{ color: "var(--ink)" }}>{activeStage.detail}</span>
      </div>
    </div>
  );
}