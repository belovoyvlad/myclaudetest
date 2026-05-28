// Attestation — cinematic dark left + capability list right.
function Attestation({ onPrimary, onSecondary }) {
  return (
    <section id="attestation" data-screen-label="06 Attestation Layer">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">The Attestation Layer</div>
          <h2>Post-Quantum Attestation Layer.</h2>
        </div>
        <p className="lede">
          Create verifiable, audit-defensible post-quantum evidence records for long-lived signed assets, documents, transactions, and compliance artefacts.
        </p>
      </div>

      <div className="attest">
        <div className="attest-stage">
          <div className="eyebrow" style={{ color: 'var(--gold)' }}>Evidence pipeline</div>
          <h3>Discovery shows exposure. Attestation creates evidence.</h3>
          <p className="narr">
            The Attestation Layer is designed for organisations that need more than a migration plan — they need a durable, third-party-verifiable record of post-quantum readiness, anchored to operational provenance.
          </p>

          <div className="attest-diagram">
            <div className="attest-node">
              <div className="lbl">Input</div>
              <div className="val">records</div>
              <div className="val" style={{ color: 'rgba(229,228,226,0.55)' }}>docs · tx · sigs</div>
            </div>
            <div className="attest-arrow">
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M0 6h18M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </div>
            <div className="attest-node">
              <div className="lbl">Sign · batch</div>
              <div className="val">post-quantum</div>
              <div className="val" style={{ color: 'rgba(229,228,226,0.55)' }}>ML-DSA · XMSS</div>
            </div>
            <div className="attest-arrow">
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M0 6h18M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </div>
            <div className="attest-node" style={{ borderColor: 'var(--gold)', background: 'rgba(212,175,55,0.08)' }}>
              <div className="lbl">Anchor</div>
              <div className="val">QRL root</div>
              <div className="val" style={{ color: 'rgba(229,228,226,0.55)' }}>0x3b7e…a215</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
            <button className="qf-btn qf-btn-primary qf-btn-sm" onClick={onPrimary}>Discuss Attestation use case</button>
            <button className="qf-btn qf-btn-outline qf-btn-sm" onClick={onSecondary}>Explore Attestation Layer</button>
          </div>
        </div>

        <div className="attest-list">
          {[
            { h: 'No sensitive data on-chain', b: 'Customer records stay private. Only hashes, proofs, and verification artefacts move into the evidence layer.' },
            { h: 'Post-quantum evidence trail', b: 'Evidence is signed, batched, and anchored using post-quantum-aligned cryptographic methods.' },
            { h: 'Independent verification', b: 'Auditors, regulators, or institutional counterparties verify continuity without depending only on internal assertions.' },
            { h: 'Sits alongside existing systems', b: 'Designed as an evidence layer — not a forced replacement for current HSM, KMS, CA, or document infrastructure.' },
            { h: 'QRL-anchored provenance', b: 'Verification records anchor into the QRL ecosystem, connecting commercial evidence to post-quantum infrastructure.' },
          ].map(it => (
            <div key={it.h} className="attest-item">
              <h4>{it.h}</h4>
              <p>{it.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- WHO ----------
function Who({ onCta }) {
  const cards = [
    {
      h: 'Crypto exchanges & custodians',
      d: 'Wallet signatures, withdrawal authorisation, custody workflows, signing-key surfaces, and long-lived transaction records.',
      a: 'Evidence trails for custody, transaction, and operational integrity.',
      cta: 'Explore exchange & custody use case',
    },
    {
      h: 'Regulated financial institutions',
      d: 'Cryptographic inventory, board-level migration planning, DORA / FFIEC / NYDFS / NIST-aligned risk language.',
      a: 'Audit-defensible evidence for supervisors, internal audit, and procurement review.',
      cta: 'Explore regulated finance use case',
    },
    {
      h: 'Enterprise technology vendors',
      d: 'Code-signing exposure, vendor-risk pass-through, SBOM / CBOM extension, infrastructure dependencies.',
      a: 'Verifiable evidence for customers, auditors, and downstream institutional diligence.',
      cta: 'Explore technology vendor use case',
    },
  ];

  return (
    <section data-screen-label="07 Who QFL helps">
      <div className="section-head qf-shell">
        <div>
          <div className="eyebrow">Who QFL helps</div>
          <h2>Built for organisations under long-term trust obligations.</h2>
        </div>
        <p className="lede">
          QFL is designed for institutional environments where cryptographic failure is not only a technical risk, but a regulatory, audit, custody, and continuity problem.
        </p>
      </div>

      <div className="who">
        {cards.map(c => (
          <div key={c.h} className="who-card">
            <h3>{c.h}</h3>
            <div className="who-row">
              <div className="h">Discovery</div>
              <div className="b">{c.d}</div>
            </div>
            <div className="who-row">
              <div className="h">Attestation</div>
              <div className="b">{c.a}</div>
            </div>
            <a className="who-cta" href="#" onClick={(e)=>{e.preventDefault(); onCta && onCta(c.cta);}}>{c.cta}</a>
          </div>
        ))}
      </div>

      <div className="who-foot">
        <div className="t">
          Don't see your sector? QFL can scope Discovery for other regulated or long-life-signing environments.
        </div>
        <button className="qf-btn qf-btn-outline qf-btn-sm" onClick={()=>onCta && onCta('Discuss fit')}>Discuss fit</button>
      </div>
    </section>
  );
}

window.Attestation = Attestation;
window.Who = Who;
