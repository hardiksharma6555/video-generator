// Reveal hook + a few utilities
const { useEffect, useRef, useState, useMemo, useCallback } = React;

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function useCounter(target, opts = {}) {
  const { duration = 1500, decimals = 0 } = opts;
  const [ref, seen] = useReveal(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    const t0 = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(t0 + (target - t0) * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [seen, target, duration]);
  const display = decimals === 0 ? Math.round(val) : val.toFixed(decimals);
  return [ref, display, seen];
}

// Simple class joiner
function cx(...xs) { return xs.filter(Boolean).join(' '); }

// Drifting orb cluster
function OrbField({ variant = 'hero' }) {
  if (variant === 'hero') return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="orb orb-1" style={{width:'620px', height:'620px', top:'-180px', left:'-120px'}}></div>
      <div className="orb orb-2" style={{width:'520px', height:'520px', top:'120px', right:'-160px'}}></div>
      <div className="orb orb-3" style={{width:'420px', height:'420px', top:'480px', left:'30%'}}></div>
    </div>
  );
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="orb orb-1" style={{width:'420px', height:'420px', top:'-120px', left:'10%', opacity:.3}}></div>
      <div className="orb orb-2" style={{width:'380px', height:'380px', bottom:'-120px', right:'5%', opacity:.3}}></div>
    </div>
  );
}

// Phone-frame mock with a tiny "video" inside (animated)
function PhoneVideo({ aspect = '9 / 16', label = '30s', tone = 'magenta', play = true, scenes }) {
  const palette = {
    magenta:  ['#FF3D8A', '#FF6B5A', '#FFB547'],
    amber:    ['#FFB547', '#FF6B5A', '#FF3D8A'],
    coral:    ['#FF6B5A', '#FF3D8A', '#FFB547'],
    cosmic:   ['#7A4BFF', '#FF3D8A', '#1A1027'],
  }[tone] || ['#FF3D8A','#FFB547','#FF6B5A'];
  const [scene, setScene] = useState(0);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setScene(s => (s+1) % 3), 2400);
    return () => clearInterval(id);
  }, [play]);
  const sc = (scenes && scenes[scene]) || { caption: 'A scene-stealing line', emoji: '🎬' };
  return (
    <div className="relative">
      <div className="frame-morph relative rounded-[28px] overflow-hidden border border-line2 shadow-[0_30px_80px_-30px_rgba(255,61,138,.45)]"
           style={{ aspectRatio: aspect, width: '100%', background: `linear-gradient(160deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)` }}>
        {/* Vignette */}
        <div className="absolute inset-0" style={{background:'radial-gradient(120% 80% at 50% 110%, rgba(0,0,0,.55), transparent 60%)'}}></div>
        {/* Scene content */}
        <div key={scene} className="absolute inset-0 flex flex-col justify-end p-4">
          <div className="text-[44px] sm:text-5xl mb-2" style={{filter:'drop-shadow(0 6px 16px rgba(0,0,0,.35))'}}>{sc.emoji}</div>
          <div className="display text-white text-lg sm:text-xl leading-tight" style={{textShadow:'0 2px 12px rgba(0,0,0,.5)'}}>{sc.caption}</div>
          <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/80 mono">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-magenta animate-pulse"></span>
            <span>REC · {label}</span>
            <span className="ml-auto opacity-80">CC ON</span>
          </div>
        </div>
        {/* progress bar */}
        <div className="absolute top-3 left-3 right-3 flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="h-[3px] flex-1 rounded-full bg-white/30 overflow-hidden">
              <div className="h-full bg-white" style={{width: scene > i ? '100%' : scene === i ? '60%' : '0%', transition:'width 1.2s linear'}}></div>
            </div>
          ))}
        </div>
        {/* play tag */}
        <div className="absolute top-3 right-3 mono text-[10px] bg-black/40 backdrop-blur px-2 py-0.5 rounded-full border border-white/20">{label}</div>
      </div>
    </div>
  );
}

// Tag chip
function Chip({ children, glow=false, className='' }) {
  return (
    <span className={cx(
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border",
      glow
        ? "bg-magenta/10 border-magenta/40 text-magenta shadow-[0_0_24px_-6px_rgba(255,61,138,.5)]"
        : "bg-surface/70 border-line text-mute",
      className
    )}>{children}</span>
  );
}

// Section heading block
function SectionHead({ kicker, title, sub, align='center' }) {
  return (
    <div className={cx("max-w-3xl", align==='center' && "mx-auto text-center")}>
      {kicker && <div className="mono text-[11px] uppercase tracking-[.2em] text-magenta mb-4">{kicker}</div>}
      <h2 className="display text-4xl md:text-5xl lg:text-6xl text-ink">{title}</h2>
      {sub && <p className="mt-5 text-lg text-mute">{sub}</p>}
    </div>
  );
}

window.useReveal = useReveal;
window.useCounter = useCounter;
window.cx = cx;
window.OrbField = OrbField;
window.PhoneVideo = PhoneVideo;
window.Chip = Chip;
window.SectionHead = SectionHead;
