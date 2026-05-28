// Hero — bento: light-card left + dark cinematic right with floating crypto chips.
// Matches the reference v4 composition.
function HeroNav() {
  return (
    <nav className="qf-nav">
      <div className="qf-nav-links">
        <a href="#how">How QFL helps</a>
        <a href="#discovery">Discovery</a>
        <a href="#attestation">Attestation</a>
        <a href="#trust">Trust</a>
        <a href="#resources">Resources</a>
      </div>
      <button className="qf-btn qf-btn-primary qf-btn-sm">Contact us</button>
    </nav>);

}

function Chip({ style, name, op, val, depth = 1 }) {
  return (
    <div className="chip" data-depth={depth} style={style}>
      <div className="chip-row">
        <span className="dot" />
        <span>{name}</span>
        <span className="chip-sep">·</span>
        <span className="mono" style={{ fontSize: 12, opacity: .85 }}>{op}</span>
      </div>
      <div className="chip-mono">{val}</div>
    </div>);

}

function Hero({ onPrimary, onSecondary }) {
  const rightRef = React.useRef(null);

  React.useEffect(() => {
    const el = rightRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0,targetY = 0;
    let curX = 0,curY = 0;
    let scrollY = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      // -1..1 centered on the card
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {targetX = 0;targetY = 0;};
    const onScroll = () => {scrollY = window.scrollY || 0;};

    const tick = () => {
      // ease toward target
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      const chips = el.querySelectorAll('.chip');
      chips.forEach((c) => {
        const depth = parseFloat(c.dataset.depth || '1');
        const tx = curX * 18 * depth;
        const ty = curY * 14 * depth - scrollY * 0.12 * depth;
        c.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });

      // subtle counter-parallax on the background image
      const img = el.querySelector('.hero-right-img');
      if (img) {
        img.style.transform = `scale(1.08) translate3d(${-curX * 10}px, ${-curY * 8 - scrollY * 0.05}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="hero" data-screen-label="01 Hero">
      <div className="hero-left" style={{ margin: "11px 0px 0px" }}>
        <div className="hero-logo">
          <img src="assets/logo-white.svg"
          alt="Quantum Future"
          style={{ filter: "invert(1) brightness(.05)" }}
          onError={(e) => e.target.style.display = 'none'} />
        </div>

        <div className="hero-mid">
          <h1 className="hero-headline" style={{ margin: "0px" }}>
            Discover exposure.<br />
            Build post-quantum evidence.
          </h1>

          <p className="hero-sub">
            QFL helps regulated organisations identify quantum-vulnerable cryptographic exposure and prepare for the post-quantum transition.
          </p>

          <div className="hero-cta">
            <button className="qf-btn qf-btn-primary" onClick={onPrimary}>
              Request Discovery scoping
            </button>
            <button className="qf-btn qf-btn-outline" style={{ background: '#161616', color: '#F8F8F6', boxShadow: 'none' }} onClick={onSecondary}>
              Explore Attestation Layer
            </button>
            <a className="hero-tertiary" href="#resources">Read the methodology</a>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-foot-cell">
            <span>Since 2018</span>
            <span style={{ opacity: .5 }}>·</span>
            <strong>XMSS operational</strong>
          </div>
          <div className="hero-foot-cell">
            <span>4 NIST primitives</span>
            <span style={{ opacity: .5 }}>·</span>
            <strong>FIPS 203 / 204 / 205</strong>
          </div>
        </div>
      </div>

      <div className="hero-right" ref={rightRef}>
        <video
          className="hero-right-img hero-right-video"
          src="assets/hero-loop.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto" />
        
        <div className="hero-right-vignette" />
        <div className="hero-nav-wrap">
          <HeroNav />
        </div>
        <div className="chip-stack">
          <Chip
            style={{ top: '20%', left: '6%' }}
            name="XMSS" op="sign"
            val="blk #4 291 033"
            depth={1.4} />
          
          <Chip
            style={{ top: '34%', right: '8%' }}
            name="ML-DSA" op="verify"
            val="0x9c4a…f731"
            depth={0.8} />
          
          <Chip
            style={{ top: '56%', left: '10%' }}
            name="ML-KEM" op="encap"
            val="root: 0x3b7e…a215"
            depth={1.8} />
          
          <Chip
            style={{ top: '74%', right: '6%' }}
            name="SLH-DSA" op="hash"
            val="digest: 0xf02c…8844"
            depth={1.1} />
          
        </div>
      </div>
    </section>);

}

window.Hero = Hero;