import { useState } from "react";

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
      <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px]">
        <span style={{ color: "var(--muted)" }}>
          SYSTEM PIPELINE // CLICK NODE TO INSPECT
        </span>
        <span style={{ color: "var(--accent)" }}>
          STAGE 0{activeIdx + 1} / 0{stages.length}
        </span>
      </div>

      {/* Interactive SVG Pipeline */}
      <svg
        viewBox="0 0 680 96"
        className="w-full overflow-visible"
        role="img"
        aria-label="Interactive system architecture diagram"
      >
        {stages.map((stage, idx) => {
          const x = idx * 172;
          const isSelected = idx === activeIdx;

          return (
            <g
              key={stage.id}
              onClick={() => setActiveIdx(idx)}
              className="cursor-pointer"
            >
              {/* Connector arrow to next box */}
              {idx < stages.length - 1 && (
                <g>
                  <line
                    x1={x + 152}
                    y1={44}
                    x2={x + 170}
                    y2={44}
                    stroke={
                      idx < activeIdx ? "var(--accent)" : "var(--border)"
                    }
                    strokeWidth="1.75"
                  />
                  <polygon
                    points={`${x + 172},44 ${x + 165},40 ${x + 165},48`}
                    fill={idx < activeIdx ? "var(--accent)" : "var(--border)"}
                  />
                </g>
              )}

              {/* Stage Node Box */}
              <rect
                x={x}
                y={12}
                width={152}
                height={64}
                rx={6}
                fill={isSelected ? "var(--surface)" : "var(--bg)"}
                stroke={isSelected ? "var(--accent)" : "var(--border)"}
                strokeWidth={isSelected ? "2" : "1.25"}
              />

              {/* Active indicator dot */}
              <circle
                cx={x + 14}
                cy={28}
                r={3.5}
                fill={isSelected ? "var(--accent)" : "var(--border)"}
              />

              {/* Stage Label */}
              <text
                x={x + 14}
                y={52}
                fill="var(--ink)"
                fontSize="11.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={isSelected ? "600" : "400"}
              >
                {stage.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Node Explanation Readout */}
      <div
        className="mt-3 rounded border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm"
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