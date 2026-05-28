// Resources, Final CTA, Footer
function Resources({ onCta }) {
  const cards = [
    {
      kind: 'Methodology · PDF',
      title: 'Cryptographic Discovery methodology',
      desc: 'A concise overview of the Discovery process, exposure categories, deliverables, and NIST IR 8547 alignment.',
      cta: 'Read the methodology',
      thumb: [
        ['Phases', '04'],
        ['Exposure surfaces', '12'],
        ['Output artefacts', '09'],
        ['Mapped to', 'NIST IR 8547'],
      ],
    },
    {
      kind: 'Worksheet · XLSX',
      title: 'NIST IR 8547 self-assessment worksheet',
      desc: 'A practical worksheet for teams beginning to evaluate cryptographic exposure and migration readiness.',
      cta: 'Download worksheet',
      thumb: [
        ['Sheets', '06'],
        ['Risk questions', '47'],
        ['Roles addressed', 'CISO · Crypto · Procurement'],
      ],
    },
    {
      kind: 'Brief · PDF',
      title: 'Attestation Layer brief',
      desc: 'A short briefing on how cryptographic readiness can become verifiable post-quantum evidence.',
      cta: 'Request Attestation brief',
      thumb: [
        ['Use cases', 'custody · records · vendor'],
        ['Anchor', 'QRL root'],
        ['Verification', 'third-party'],
      ],
    },
  ];

  return (
    <section id="resources" data-screen-label="10 Resources">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Resources</div>
          <h2>Explore the methodology behind QFL's Discovery framework.</h2>
        </div>
        <p className="lede">
          QFL publishes its Discovery approach so institutional teams can understand the assessment structure before entering a commercial conversation.
        </p>
      </div>

      <div className="resources">
        {cards.map(c => (
          <div key={c.title} className="res-card">
            <div className="kind">{c.kind}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="res-thumb">
              {c.thumb.map(([k, v]) => (
                <div key={k} className="row"><span>{k}</span><span className="v">{v}</span></div>
              ))}
            </div>
            <a className="lnk" href="#" onClick={(e)=>{e.preventDefault(); onCta && onCta(c.cta);}}>{c.cta} →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA({ onScope, onAttest, onMethod }) {
  return (
    <section data-screen-label="11 Final CTA">
      <div className="final" style={{ paddingTop: 64 }}>
        <div className="final-card">
          <div className="final-grid">
            <div>
              <div className="eyebrow">Start here</div>
              <h2>Start with visibility. Build toward evidence.</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'end' }}>
              <p className="lede">
                Most organisations do not yet have a complete view of their cryptographic exposure. QFL helps institutional teams identify vulnerable systems, prioritise operational risk, and prepare evidence that can withstand board, audit, procurement, and regulatory scrutiny.
              </p>
            </div>
          </div>

          <div className="final-routes">
            <a className="final-route final-route-primary" href="#" onClick={(e)=>{e.preventDefault(); onScope && onScope();}}>
              <div>
                <h4>Request Discovery scoping</h4>
                <p>For teams ready to assess cryptographic exposure and define a migration roadmap.</p>
              </div>
              <div className="arrow">→</div>
            </a>
            <a className="final-route" href="#" onClick={(e)=>{e.preventDefault(); onAttest && onAttest();}}>
              <div>
                <h4>Discuss Attestation use case</h4>
                <p>For teams exploring verifiable evidence records for long-lived signed assets, transactions, or compliance artefacts.</p>
              </div>
              <div className="arrow">→</div>
            </a>
            <a className="final-route" href="#" onClick={(e)=>{e.preventDefault(); onMethod && onMethod();}}>
              <div>
                <h4>Read the methodology</h4>
                <p>For teams that want to evaluate QFL's Discovery approach before speaking.</p>
              </div>
              <div className="arrow">→</div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      h: 'Services',
      items: ['Discovery & Risk Assessment', 'Attestation Layer', 'Methodology', 'Use cases'],
    },
    {
      h: 'Sectors',
      items: ['Exchanges & custodians', 'Regulated finance', 'Technology vendors', 'Other regulated'],
    },
    {
      h: 'Trust',
      items: ['Trust Center', 'Audit & review', 'Certifications', 'Governance'],
    },
    {
      h: 'Company',
      items: ['Contact', 'Newsroom', 'QRL Foundation ↗', 'QRL Protocol ↗'],
    },
  ];

  return (
    <footer className="footer" data-screen-label="12 Footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="assets/logo-white.svg" alt="Quantum Future" />
          <p className="footer-tagline">
            Post-quantum cryptographic discovery and migration-readiness for regulated digital infrastructure.
          </p>
          <p className="footer-supp">
            Algorithm-explicit cryptographic discovery and migration-readiness advisory aligned to institutional procurement expectations.
          </p>
        </div>
        {cols.map(col => (
          <div key={col.h} className="footer-col">
            <h5>{col.h}</h5>
            <ul>
              {col.items.map(it => <li key={it}><a href="#">{it}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Quantum Future Limited</span>
        <span>quantum-future.org · v1.0.0-concept</span>
      </div>
    </footer>
  );
}

window.Resources = Resources;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
