// AlgorithmStrip — sits under the hero. Compact NIST primitives band.
function AlgorithmStrip() {
  return (
    <div className="algo-strip" data-screen-label="02 Algorithm strip">
      <div className="algo-cell algo-intro">
        <div className="algo-intro-h">Primitives in scope</div>
        <div className="algo-intro-s">NIST-aligned post-quantum schemes</div>
      </div>
      <div className="algo-cell">
        <div className="algo-label">XMSS</div>
        <div className="algo-name">Stateful hash</div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--gold)' }}>SP 800-208</div>
      </div>
      <div className="algo-cell">
        <div className="algo-label">ML-DSA</div>
        <div className="algo-name">Lattice signature</div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--gold)' }}>FIPS 204</div>
      </div>
      <div className="algo-cell">
        <div className="algo-label">ML-KEM</div>
        <div className="algo-name">Key encapsulation</div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--gold)' }}>FIPS 203</div>
      </div>
      <div className="algo-cell">
        <div className="algo-label">SLH-DSA</div>
        <div className="algo-name">Hash-based sig</div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--gold)' }}>FIPS 205</div>
      </div>
      <div className="algo-cell algo-fips">
        <div className="algo-label">Mapped to</div>
        <div className="algo-fips-row">
          <span className="algo-fips-pill">NIST IR 8547</span>
          <span className="algo-fips-pill">FIPS 203/204/205</span>
        </div>
      </div>
    </div>
  );
}

// ---------- FOUNDATIONS ----------
function IconScience() {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h8M16 4v8l-7 14a4 4 0 0 0 3.6 5.6h10.8A4 4 0 0 0 27 26l-7-14V4"/>
      <path d="M11.5 22h13"/>
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 4l12 4v10c0 8-6 13-12 14-6-1-12-6-12-14V8l12-4z"/>
      <path d="M13 18l4 4 7-7"/>
    </svg>
  );
}
function IconBook() {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6h13a5 5 0 0 1 5 5v19"/>
      <path d="M30 6H19a5 5 0 0 0-5 5v19"/>
      <path d="M6 6v22h13M30 6v22H19"/>
    </svg>
  );
}
function IconHex() {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 4l12 7v14l-12 7-12-7V11z"/>
      <path d="M12 14l6 4 6-4M18 18v8"/>
    </svg>
  );
}

function Foundations() {
  return (
    <section data-screen-label="03 Foundations">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Technical &amp; operational foundations</div>
          <h2>Cryptographic specificity, not generic quantum claims.</h2>
        </div>
        <p className="lede">
          Commercial work grounded in named primitives, NIST-aligned methodology, senior cryptographic review, and the operational post-quantum provenance of the QRL ecosystem.
        </p>
      </div>

      <div className="bento">
        {/* CARD 1 — Review */}
        <div className="card b-4 found-tile">
          <div className="found-vis found-vis-review">
            <div className="vis-row">
              <span className="vis-dot" />
              <span className="vis-mono">signature.xmss</span>
              <span className="vis-mono vis-mono-fade">0x9c4a…f731</span>
              <span className="vis-tick">✓</span>
            </div>
            <div className="vis-review-card">
              <div className="vis-review-head">
                <div className="vis-avatar">DR</div>
                <div className="vis-review-meta">
                  <div className="vis-review-name">Dr. R · cryptographer</div>
                  <div className="vis-review-stat">approved · 2 days ago</div>
                </div>
                <span className="vis-pill vis-pill-gold">REVIEW</span>
              </div>
              <div className="vis-review-body">"Primitive mapping &amp; methodology check out."</div>
            </div>
            <div className="vis-row vis-row-faint">
              <span className="vis-dot vis-dot-faint" />
              <span className="vis-mono vis-mono-fade">primitive.mapping</span>
              <span className="vis-tick vis-tick-faint">✓</span>
            </div>
          </div>
          <div className="found-meta">
            <span className="found-kind">Review</span>
            <span className="found-idx">01 / 05</span>
          </div>
          <h3>Senior cryptographic review</h3>
          <p>Technical claims, methodology, and primitive mappings reviewed by post-quantum cryptographic expertise before they reach the market.</p>
        </div>

        {/* CARD 2 — Provenance · highlighted */}
        <div className="card b-4 found-tile found-tile-hl">
          <div className="found-vis found-vis-provenance">
            <div className="vis-prov-rail">
              <div className="vis-prov-line" />
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={'vis-prov-block' + (i === 0 ? ' vis-prov-genesis' : '') + (i === 23 ? ' vis-prov-now' : '')}
                  style={{ left: (i / 23 * 100) + '%' }}
                />
              ))}
            </div>
            <div className="vis-prov-labels">
              <div>
                <div className="vis-mono vis-mono-fade">2018</div>
                <div className="vis-mono">MAINNET · GENESIS</div>
              </div>
              <div className="vis-prov-meter">
                <span className="vis-prov-num">7Y</span>
                <span className="vis-mono vis-mono-fade">operational</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="vis-mono vis-mono-fade">2026</div>
                <div className="vis-mono" style={{ color: 'var(--gold)' }}>NOW</div>
              </div>
            </div>
          </div>
          <div className="found-meta">
            <span className="found-kind">Provenance</span>
            <span className="found-idx">02 / 05</span>
          </div>
          <h3>QRL XMSS provenance since 2018</h3>
          <p>The QRL ecosystem has operated with XMSS post-quantum signature protection since mainnet launch — seven years of operational post-quantum signing.</p>
        </div>

        {/* CARD 3 — Methodology */}
        <div className="card b-4 found-tile">
          <div className="found-vis found-vis-method">
            <div className="vis-doc-head">
              <span className="vis-mono">NIST IR 8547 · migration</span>
              <span className="vis-pill">v 1.0</span>
            </div>
            {[
              ['Inventory cryptographic estate', true],
              ['Classify quantum-vulnerable risk', true],
              ['Map regulatory dependencies', true],
              ['Prioritise migration roadmap', 'prog'],
              ['Prepare attestation surface', false],
            ].map(([t, s], i) => (
              <div key={i} className={'vis-check-row vis-check-' + (s === true ? 'done' : s === 'prog' ? 'prog' : 'next')}>
                <span className="vis-check-box">{s === true ? '✓' : s === 'prog' ? '◐' : ''}</span>
                <span className="vis-check-t">{t}</span>
                <span className="vis-mono vis-mono-fade vis-check-s">
                  {s === true ? 'done' : s === 'prog' ? 'in prog' : 'next'}
                </span>
              </div>
            ))}
          </div>
          <div className="found-meta">
            <span className="found-kind">Methodology</span>
            <span className="found-idx">03 / 05</span>
          </div>
          <h3>NIST-aligned methodology</h3>
          <p>Discovery is structured against NIST IR 8547 migration guidance and the broader post-quantum transition expectations.</p>
        </div>

        {/* CARD 4 — Primitive disclosure · wide */}
        <div className="card b-8 found-tile found-tile-wide">
          <div className="found-vis found-vis-primitives">
            <div className="vis-prim-grid">
              {[
                ['XMSS', 'SP 800-208', 'Stateful hash', 'sign'],
                ['ML-DSA', 'FIPS 204', 'Lattice', 'verify'],
                ['ML-KEM', 'FIPS 203', 'KEM', 'encap'],
                ['SLH-DSA', 'FIPS 205', 'Hash-based', 'hash'],
              ].map(([n, s, k, op]) => (
                <div key={n} className="vis-prim">
                  <div className="vis-prim-head">
                    <span className="vis-prim-name">{n}</span>
                    <span className="vis-mono vis-mono-fade">{op}</span>
                  </div>
                  <div className="vis-prim-kind">{k}</div>
                  <div className="vis-prim-foot">
                    <span className="vis-prim-line" />
                    <span className="vis-mono vis-prim-std">{s}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="found-meta">
            <span className="found-kind">Disclosure</span>
            <span className="found-idx">04 / 05</span>
          </div>
          <h3>Primitive-level disclosure</h3>
          <p style={{ maxWidth: '60ch' }}>
            QFL references specific post-quantum schemes — XMSS, ML-DSA, ML-KEM, and SLH-DSA — alongside their NIST and FIPS standards mappings. Procurement reviewers see exactly what is in scope, not vague "quantum-safe" framing.
          </p>
        </div>

        {/* CARD 5 — Expert */}
        <div className="card b-4 found-tile found-tile-terminal">
          <div className="found-vis found-vis-expert">
            <div className="vis-id-card">
              <div className="vis-id-head">
                <span className="vis-mono">credential · 0xCR</span>
                <span className="vis-pill vis-pill-gold">VERIFIED</span>
              </div>
              <div className="vis-id-body">
                <div className="vis-avatar vis-avatar-lg">DR</div>
                <div>
                  <div className="vis-id-name">Dr. [Reviewer]</div>
                  <div className="vis-mono vis-mono-fade">PhD cryptographer</div>
                </div>
              </div>
              <div className="vis-id-foot">
                <span className="vis-pill">Lattice</span>
                <span className="vis-pill">Hash-based</span>
                <span className="vis-pill">Applied crypto</span>
              </div>
            </div>
          </div>
          <div className="found-meta">
            <span className="found-kind">Optional · Reviewer</span>
            <span className="found-idx">05 / 05</span>
          </div>
          <h3>Reviewed by a named expert</h3>
          <p>Modular tile — appears when the reviewer is confirmed; the section reads correctly without it.</p>
        </div>
      </div>
    </section>
  );
}

window.AlgorithmStrip = AlgorithmStrip;
window.Foundations = Foundations;
