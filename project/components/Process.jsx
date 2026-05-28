// HowQFL — exposure strip + Discover → Assess → Prepare → Attest progression.
function HowQFL({ onPrimary, onSecondary }) {
  const steps = [
    {
      stage: 'Discover',
      num: '01',
      desc: 'Map cryptographic dependencies, signing surfaces, retained records, and vendor exposure across the operational estate.',
      tags: ['Inventory', 'Exposure register'],
    },
    {
      stage: 'Assess',
      num: '02',
      desc: 'Classify quantum-vulnerable risk, migration urgency, and regulatory relevance — by surface, not by buzzword.',
      tags: ['Risk matrix', 'Reg mapping'],
    },
    {
      stage: 'Prepare',
      num: '03',
      desc: 'Produce a prioritised migration roadmap, board-ready summary, and procurement-ready outputs.',
      tags: ['Roadmap', 'Exec brief'],
    },
    {
      stage: 'Prepare for attestation',
      num: '04',
      desc: 'Structure records, controls, and migration evidence so a future attestation layer can be added cleanly.',
      tags: ['Evidence-ready'],
      attest: true,
    },
  ];

  return (
    <section id="how" data-screen-label="04 How QFL helps">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">How QFL helps</div>
          <h2>From cryptographic visibility to verifiable evidence.</h2>
        </div>
        <p className="lede">
          QFL starts with structured cryptographic discovery — what is exposed, how critical, what moves first. The next layer is attestation: turning readiness work into evidence auditors, regulators, and counterparties can verify independently.
        </p>
      </div>

      <div className="exposure-strip">
        <span className="lab">The problem · Where exposure lives</span>
        <span className="exposure-chip"><span className="num">01</span> Signing-key surfaces</span>
        <span className="exposure-chip"><span className="num">02</span> Long-term record exposure</span>
        <span className="exposure-chip"><span className="num">03</span> Third-party dependency risk</span>
        <span className="exposure-chip"><span className="num">04</span> Regulatory migration pressure</span>
      </div>

      <div className="progression" style={{ marginTop: 12 }}>
        {steps.map((s, i) => (
          <div key={s.num} className={'step ' + (s.attest ? 'step-attest' : '')}>
            <div className="step-head">
              <span className="stage">{s.stage}</span>
              <span>{s.num}</span>
            </div>
            <h3>{s.stage === 'Prepare for attestation' ? 'Prepare for attestation' : s.stage}</h3>
            <p>{s.desc}</p>
            <div className="step-outputs">
              {s.tags.map(t => <span key={t}>{t}</span>)}
            </div>
            {i < 3 && (
              <div className="step-arrow">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, padding: '32px 16px 0', alignItems: 'center' }}>
        <button className="qf-btn qf-btn-primary" onClick={onPrimary}>Request Discovery scoping</button>
        <button className="qf-btn qf-btn-outline" onClick={onSecondary}>Discuss Attestation use case</button>
        <span className="mono" style={{ marginLeft: 'auto', color: 'rgba(248,248,246,0.4)', fontSize: 12 }}>
          // phase 2 is modular — the layout holds if the final stage simplifies
        </span>
      </div>
    </section>
  );
}

// ---------- METHODOLOGY ----------
function Methodology({ onCta }) {
  const cards = [
    {
      n: '01',
      title: 'Discover',
      blurb: 'Identify cryptographic exposure across operational systems, signing workflows, retained records, certificate estates, and vendor dependencies.',
      outputs: ['Cryptographic inventory', 'Exposure register', 'Dependency visibility report'],
    },
    {
      n: '02',
      title: 'Assess',
      blurb: 'Classify risk by exposure type, regulatory relevance, HNDL sensitivity, operational criticality, and migration complexity.',
      outputs: ['Risk-ranked exposure matrix', 'Regulatory mapping summary', 'Executive assessment briefing'],
    },
    {
      n: '03',
      title: 'Prepare',
      blurb: 'Turn findings into a prioritised migration roadmap with board-ready language and practical next-stage recommendations.',
      outputs: ['NIST-aligned roadmap', 'Executive summary', 'Procurement & vendor guidance'],
    },
  ];

  return (
    <section id="discovery" data-screen-label="05 Methodology">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Discovery service</div>
          <h2>Cryptographic Discovery &amp; Risk Assessment.</h2>
        </div>
        <p className="lede">
          Most organisations do not yet have a complete view of where vulnerable cryptography sits across systems, records, vendors, and operational workflows. Discovery gives regulated teams the visibility needed to prioritise migration — and defend decisions.
        </p>
      </div>

      <div className="method">
        {cards.map(c => (
          <div key={c.n} className="method-card">
            <div className="method-num">{c.n}</div>
            <h3>{c.title}</h3>
            <p>{c.blurb}</p>
            <div className="method-outputs">
              <div className="h">Outputs</div>
              <ul>
                {c.outputs.map(o => <li key={o}>{o}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, padding: '32px 16px 0' }}>
        <button className="qf-btn qf-btn-outline" onClick={onCta}>See the full methodology →</button>
      </div>
    </section>
  );
}

window.HowQFL = HowQFL;
window.Methodology = Methodology;
