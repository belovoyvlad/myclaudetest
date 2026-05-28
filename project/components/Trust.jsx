// Trust — 6-cell bento with status chips
function Trust({ onCta }) {
  return (
    <section id="trust" data-screen-label="08 Trust & procurement">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Procurement readiness</div>
          <h2>Designed for institutional diligence from the first review.</h2>
        </div>
        <p className="lede">
          QFL's commercial surface gives security, procurement, compliance, and legal reviewers a clear view of methodology, cryptographic posture, governance boundaries, and readiness status — in their current, honest state.
        </p>
      </div>

      <div className="trust">
        <div className="trust-cell">
          <h3>Cryptographic primitive disclosure</h3>
          <p>Named schemes and per-surface mappings instead of vague "quantum-safe" claims.</p>
          <div className="status-row">
            <span className="status-chip status-held">XMSS</span>
            <span className="status-chip status-held">ML-DSA</span>
            <span className="status-chip status-held">ML-KEM</span>
            <span className="status-chip status-held">SLH-DSA</span>
          </div>
        </div>

        <div className="trust-cell">
          <h3>Methodology transparency</h3>
          <p>Discovery phases, deliverables, and NIST IR 8547 alignment published clearly.</p>
          <div className="status-row">
            <span className="status-chip status-held">Published</span>
          </div>
        </div>

        <div className="trust-cell">
          <h3>Audit &amp; review status</h3>
          <p>Commercial audit references, review status, and certification posture — shown in their current honest state.</p>
          <div className="status-row">
            <span className="status-chip status-prog">In review</span>
          </div>
        </div>

        <div className="trust-cell">
          <h3>Certification roadmap</h3>
          <p>SOC 2, ISO 27001, eIDAS-target, or other frameworks displayed only with accurate status.</p>
          <div className="status-row">
            <span className="status-chip status-prog">SOC 2 · In progress</span>
            <span className="status-chip status-targ">ISO 27001 · Targeted</span>
            <span className="status-chip status-targ">eIDAS · Targeted</span>
          </div>
        </div>

        <div className="trust-cell">
          <h3>Insurance &amp; sub-processors</h3>
          <p>Procurement-relevant operating details surfaced clearly as they are confirmed.</p>
          <div className="status-row">
            <span className="status-chip status-prog">Disclosure pack</span>
          </div>
        </div>

        <div className="trust-cell">
          <h3>Governance boundaries</h3>
          <p>QFL's commercial role is separated from the QRL Foundation and the QRL Protocol, with cross-links where appropriate.</p>
          <div className="status-row">
            <span className="status-chip status-held">QFL</span>
            <span className="status-chip status-targ">QRL Foundation</span>
            <span className="status-chip status-targ">QRL Protocol</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, padding: '32px 16px 0', alignItems: 'center' }}>
        <button className="qf-btn qf-btn-outline" onClick={onCta}>View Trust Center →</button>
        <span className="mono" style={{ color: 'rgba(248,248,246,0.4)', fontSize: 12 }}>
          // status legend · <span style={{ color: '#88B271' }}>held</span> · <span style={{ color: 'var(--gold)' }}>in progress</span> · <span style={{ color: 'rgba(229,228,226,0.55)' }}>targeted</span>
        </span>
      </div>
    </section>
  );
}

// ---------- WHY NOW — timeline corridor ----------
function WhyNow({ onPrimary, onSecondary }) {
  const stages = [
    {
      yr: '1994', t: "Shor's algorithm", k: 'Origin',
      d: 'Quantum computing introduces a future threat to classical public-key cryptography.',
      tag: 'theory', size: 'sm'
    },
    {
      yr: '2016', t: 'NIST PQC standardisation begins', k: 'Process',
      d: 'Post-quantum cryptography moves from academic concern into a formal global standards process.',
      tag: 'standards', size: 'md'
    },
    {
      yr: '2018', t: 'QRL mainnet launches with XMSS', k: 'Provenance',
      d: 'QRL launches with XMSS post-quantum signature protection, establishing operational provenance before the current migration window.',
      tag: 'XMSS · operational', size: 'lg', highlight: true
    },
    {
      yr: '2024', t: 'NIST standards land', k: 'Standards',
      d: 'NIST finalises post-quantum standards and publishes migration planning guidance for the transition.',
      tags: ['FIPS 203', 'FIPS 204', 'FIPS 205'], size: 'md'
    },
    {
      yr: '2025', t: 'DORA enforcement begins', k: 'Regulation',
      d: 'Operational resilience and technology-risk governance become live supervisory issues for EU-regulated financial entities.',
      tag: 'EU · supervisory', size: 'md'
    },
    {
      yr: '2027—35', t: 'Deadlines converge', k: 'Compression',
      d: 'CNSA 2.0 expectations, hyperscaler migration targets, NIST milestones, and federal transition horizons compress into the same planning window.',
      tag: 'window narrowing', size: 'md', urgent: true
    },
    {
      yr: 'Day 0', t: 'When classical trust is no longer enough', k: 'Break point',
      d: 'After the cryptographic break point, the question is not only whether systems were migrated. It is whether the organisation can prove what was protected, when, and how.',
      tag: 'evidence required', size: 'lg', terminal: true
    },
  ];

  const railRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  const update = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  React.useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    // Drag-to-scroll
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    const onDown = (e) => {
      // ignore drags that start on interactive controls
      if (e.target.closest('button, a')) return;
      isDown = true;
      moved = false;
      startX = e.pageX;
      startScroll = el.scrollLeft;
      el.classList.add('is-dragging');
    };
    const onMove = (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startScroll - dx;
      e.preventDefault();
    };
    const onUp = () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('is-dragging');
      // swallow the trailing click if we actually dragged
      if (moved) {
        const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); el.removeEventListener('click', swallow, true); };
        el.addEventListener('click', swallow, true);
      }
    };
    el.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    // Wheel: convert vertical wheel into horizontal scroll when over the rail
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      el.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const scrollBy = (dx) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dx, behavior: 'smooth' });
  };

  return (
    <section data-screen-label="09 Why this matters now">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Why now</div>
          <h2>The migration window is closing.</h2>
        </div>
        <p className="lede">
          The post-quantum transition is no longer a distant research topic. Standards have landed, regulators are moving, infrastructure providers are setting timelines, and procurement teams are beginning to ask what can be proven.
        </p>
      </div>

      <div className="why-wrap">
        <div className="why-bar">
          <div className="why-bar-l">
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--gold)' }}>
              Timeline corridor
            </span>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(248,248,246,0.45)' }}>
              standards → regulation → evidence
            </span>
          </div>
          <div className="why-bar-r">
            <div className="why-progress"><div className="why-progress-fill" style={{ width: (progress*100).toFixed(1) + '%' }} /></div>
            <button className="why-nav" onClick={() => scrollBy(-440)} aria-label="Previous">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="why-nav" onClick={() => scrollBy(440)} aria-label="Next">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div className="why-rail" ref={railRef}>
          {stages.map((s, i) => (
            <div
              key={s.yr}
              className={
                'why-tile why-tile-' + s.size +
                (s.highlight ? ' why-tile-hl' : '') +
                (s.urgent ? ' why-tile-urgent' : '') +
                (s.terminal ? ' why-tile-terminal' : '')
              }
            >
              <div className="why-tile-head">
                <span className="why-tile-kind">{s.k}</span>
                <span className="why-tile-idx">{String(i + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span>
              </div>
              <div className="why-tile-yr">{s.yr}</div>
              <div className="why-tile-ttl">{s.t}</div>
              <p className="why-tile-desc">{s.d}</p>
              <div className="why-tile-foot">
                {s.tags ? (
                  <div className="why-tile-tags">
                    {s.tags.map(t => <span key={t} className="why-tile-tag">{t}</span>)}
                  </div>
                ) : s.tag ? (
                  <span className="why-tile-tag">{s.tag}</span>
                ) : null}
                <span className="why-tile-dot" />
              </div>
            </div>
          ))}
        </div>

        <div className="why-resolve">
          <div>
            <p>Discovery shows what is <span className="em">exposed</span>.</p>
            <p>Attestation turns readiness into <span className="em">verifiable evidence</span>.</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="qf-btn qf-btn-primary" onClick={onPrimary}>Request Discovery scoping</button>
            <button className="qf-btn qf-btn-outline" onClick={onSecondary}>Explore Attestation Layer</button>
          </div>
        </div>
      </div>
    </section>
  );
}

window.Trust = Trust;
window.WhyNow = WhyNow;
