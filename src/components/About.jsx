export default function About() {
  return (
    <section
      id="about"
      className="bg-editorial-rails border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--surface) 40%, var(--bg))",
      }}
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <span
            className="font-mono-tech text-xs tracking-widest uppercase"
            style={{ color: "var(--muted)" }}
          >
            01 // ABOUT
          </span>
        </div>

        <div className="space-y-4 text-base leading-relaxed md:col-span-6">
          <p>
            I&apos;m pursuing a B.Tech in Electronics Engineering at VJTI,
            Mumbai, though most of my hours go into software systems, making life
            harder for myself by living in both worlds. What started as
            childhood curiosity with code turned into a habit of wanting to
            understand how things actually work under the hood, from
            content-addressed storage and database internals to distributed
            backend services.
          </p>
          <p style={{ color: "var(--muted)" }}>
            Lately, my work sits at the intersection of open-source banking
            infrastructure (contributing bug fixes, validation logic, and
            integration tests to Apache Fineract), systems engineering (
            <span style={{ color: "var(--ink)" }}>AI-Git</span>), and research
            in adaptive vector retrieval at BrainChain. Outside of building, I
            train in competitive programming through VJTI&apos;s CP Club, and
            survive on too much coffee and music on loop.
          </p>
        </div>

        <aside
          className="self-start rounded border p-4 font-mono-tech text-xs md:col-span-3"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div
            className="mb-3 border-b pb-2 tracking-wider uppercase"
            style={{ borderColor: "var(--border)", color: "var(--muted)" }}
          >
            FIELD NOTES
          </div>
          <ul className="space-y-2.5">
            <li>
              <span style={{ color: "var(--muted)" }}>DEGREE:</span> B.Tech
              Electronics (8.66 CGPA)
            </li>
            <li>
              <span style={{ color: "var(--muted)" }}>FOCUS:</span> Backend,
              Storage &amp; Retrieval
            </li>
            <li>
              <span style={{ color: "var(--muted)" }}>FUEL:</span> Black coffee
              &amp; late-night playlists
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}