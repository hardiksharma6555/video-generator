// Sections 1–4: Nav, Hero, Trust, Duration showcase

const NAV_ITEMS = [
  { id:'features',   label:'Features' },
  { id:'templates',  label:'Templates' },
  { id:'showcase',   label:'Showcase' },
  { id:'pricing',    label:'Pricing' },
  { id:'docs',       label:'Docs' },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 group">
      <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden"
            style={{background:'linear-gradient(135deg,#FF3D8A,#FFB547)'}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B0612" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="6 4 20 12 6 20 6 4" fill="#0B0612" />
        </svg>
      </span>
      <span className="display text-lg tracking-tight">Reelroom</span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={cx("fixed top-0 left-0 right-0 z-40 transition-all", scrolled ? "py-3" : "py-5")}>
      <div className={cx(
        "mx-auto max-w-7xl px-5 md:px-8",
        scrolled && "drop-shadow-[0_8px_30px_rgba(0,0,0,.4)]"
      )}>
        <nav className={cx(
          "flex items-center gap-3 px-4 md:px-5 h-14 rounded-2xl transition-all",
          scrolled ? "glass" : "bg-transparent border border-transparent"
        )}>
          <Logo />
          <div className="hidden lg:flex items-center gap-1 mx-auto">
            {NAV_ITEMS.map(n => (
              <a key={n.id} href={`#${n.id}`} className="px-3 py-1.5 text-sm text-mute hover:text-ink rounded-lg hover:bg-white/[.03] transition">{n.label}</a>
            ))}
          </div>
          <div className="ml-auto lg:ml-0 flex items-center gap-2">
            <a href="#" className="hidden sm:inline-flex px-3.5 py-2 text-sm text-mute hover:text-ink transition">Sign in</a>
            <a href="#try" className="inline-flex items-center gap-1.5 btn-magenta px-4 py-2 rounded-xl text-sm font-medium">
              Start Creating <span className="opacity-80">— Free</span>
            </a>
            <button className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line text-ink" onClick={() => setOpen(o => !o)} aria-label="Menu">
              {open ? <I.X size={18}/> : <I.Menu size={18}/>}
            </button>
          </div>
        </nav>
        {open && (
          <div className="lg:hidden mt-2 glass rounded-2xl p-3 flex flex-col">
            {NAV_ITEMS.map(n => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="px-3 py-2.5 text-sm text-ink/90 rounded-lg hover:bg-white/[.04]">{n.label}</a>
            ))}
            <a href="#" className="px-3 py-2.5 text-sm text-mute rounded-lg hover:bg-white/[.04]">Sign in</a>
          </div>
        )}
      </div>
    </header>
  );
}

// === Duration arc ===
function DurationArc({ active, hovered, seconds }) {
  const pct = Math.min(1, seconds / 60); // 60s = full
  const r = 8;
  const c = 2 * Math.PI * r;
  const dash = c * pct;
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" className={cx("transition-all", active ? "text-white" : "text-mute")}>
      <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2"/>
      <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeWidth="2"
              strokeDasharray={`${dash} ${c-dash}`} strokeDashoffset={c/4}
              strokeLinecap="round" transform="rotate(-90 10 10)"
              className={cx(hovered && "animate-[spinSlow_3s_linear_infinite]")} />
    </svg>
  );
}

const VOICES = [
  { id:'aria',  name:'Aria',  flag:'🇺🇸', desc:'Bright, energetic' },
  { id:'kenji', name:'Kenji', flag:'🇯🇵', desc:'Calm, narrative' },
  { id:'maya',  name:'Maya',  flag:'🇮🇳', desc:'Warm, conversational' },
  { id:'leo',   name:'Leo',   flag:'🇪🇸', desc:'Bold, expressive' },
  { id:'nova',  name:'Nova',  flag:'🇬🇧', desc:'Crisp, broadcaster' },
  { id:'sol',   name:'Sol',   flag:'🇧🇷', desc:'Playful, upbeat' },
];

const STYLES = [
  { id:'cinematic',  label:'Cinematic',   sub:'Film-grade B-roll, score-led' },
  { id:'animated',   label:'Animated',    sub:'Motion graphics, kinetic type' },
  { id:'ugc',        label:'UGC',         sub:'Selfie-style, native feel' },
  { id:'whiteboard', label:'Whiteboard',  sub:'Sketch + voiceover' },
  { id:'stockcut',   label:'Stock-cut',   sub:'Fast-cut stock + captions' },
];

function Dropdown({ value, onChange, items, renderTrigger, renderItem, align='left', className='' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);
  return (
    <div ref={ref} className={cx("relative", className)}>
      <button type="button" onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-bg1 border border-line hover:border-line2 text-sm text-ink transition">
        {renderTrigger(value)}
        <I.ChevronDown size={16} className={cx("ml-auto text-mute transition-transform", open && "rotate-180")}/>
      </button>
      {open && (
        <div className={cx("absolute z-30 mt-2 min-w-[240px] glass rounded-xl p-1.5 shadow-2xl", align==='right' ? "right-0" : "left-0")}>
          {items.map(it => (
            <button key={it.id} type="button" onClick={() => { onChange(it); setOpen(false); }}
              className={cx("w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
                value?.id === it.id ? "bg-magenta/15 text-ink" : "text-ink/90 hover:bg-white/[.04]")}>
              {renderItem(it, value?.id === it.id)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// === Hero ===
function Hero({ onTryPrompt, headline, showOrbs = true }) {
  const [duration, setDuration]   = useState(30);
  const [aspect,   setAspect]     = useState('9:16');
  const [style,    setStyle]      = useState(STYLES[0]);
  const [voice,    setVoice]      = useState(VOICES[0]);
  const [hovered,  setHovered]    = useState(null);
  const [prompt,   setPrompt]     = useState('');
  const aspectMap = { '9:16': '9 / 16', '1:1': '1 / 1', '16:9': '16 / 9' };
  const h = headline || { kicker:'🎬 NEW · 60-second videos in under 2 minutes', a:'From a sentence', b:'to a scene-stealer.' };

  const ratios = [
    { id:'9:16', icon: I.Frame916, label:'Vertical' },
    { id:'1:1',  icon: I.Frame11,  label:'Square'   },
    { id:'16:9', icon: I.Frame169, label:'Landscape'},
  ];

  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
      {showOrbs && <OrbField variant="hero" />}
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <Chip glow>
            <I.Sparkles size={14}/> {h.kicker.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\s*/u,'')}
          </Chip>
          <h1 className="display mt-6 text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] leading-[.95]">
            <span className="grad-text">{h.a}</span><br/>
            <span className="text-ink">{h.b}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-mute max-w-2xl mx-auto">
            Type your idea. Pick a length. Get a finished short video — script, visuals, voiceover, music, and captions, all generated.
          </p>
        </div>

        {/* Prompt builder + demo */}
        <div className="mt-12 grid lg:grid-cols-[1.4fr,1fr] gap-6 lg:gap-8 items-start">
          {/* Card */}
          <div className="grad-border rounded-3xl">
            <div className="rounded-3xl glass p-5 md:p-7 relative">
              <div className="flex items-center gap-2 text-xs text-mute mono mb-3">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald"></span>
                AI Studio · Ready
                <span className="ml-auto text-mute/70">⌘ + ↵ to generate</span>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows="3"
                placeholder="e.g. A 30-second explainer on how black holes form, energetic tone, Gen-Z vibe"
                className="w-full bg-transparent text-ink placeholder:text-mute/70 resize-none text-lg md:text-xl leading-snug focus:outline-none"
              />

              {/* Controls */}
              <div className="mt-5 grid md:grid-cols-2 gap-3">
                {/* Duration pills */}
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-mute mb-2">Duration</div>
                  <div className="flex p-1 rounded-xl bg-bg1 border border-line">
                    {[15,30,60].map(s => {
                      const active = duration === s;
                      return (
                        <button key={s}
                          onMouseEnter={() => setHovered(s)}
                          onMouseLeave={() => setHovered(null)}
                          onClick={() => setDuration(s)}
                          className={cx("flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition relative",
                            active
                              ? "bg-gradient-to-br from-magenta to-coral text-white shadow-[0_0_24px_-6px_rgba(255,61,138,.7)]"
                              : "text-mute hover:text-ink")}>
                          <DurationArc active={active} hovered={hovered===s} seconds={s} />
                          {s}s
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Aspect ratio */}
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-mute mb-2">Aspect</div>
                  <div className="flex p-1 rounded-xl bg-bg1 border border-line gap-1">
                    {ratios.map(r => {
                      const active = aspect === r.id;
                      const Icon = r.icon;
                      return (
                        <button key={r.id} onClick={() => setAspect(r.id)}
                          className={cx("flex-1 flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-xs transition",
                            active ? "bg-magenta/15 text-ink ring-1 ring-magenta/40" : "text-mute hover:text-ink")}>
                          <Icon size={18} stroke={1.6} />
                          <span className="mono">{r.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Style dropdown */}
                <Dropdown
                  value={style} onChange={setStyle} items={STYLES}
                  renderTrigger={(v) => (
                    <>
                      <I.Wand size={16} className="text-amber"/>
                      <div className="text-left flex-1">
                        <div className="text-[11px] uppercase tracking-widest text-mute leading-tight">Style</div>
                        <div className="text-sm text-ink leading-tight">{v.label}</div>
                      </div>
                    </>
                  )}
                  renderItem={(it, selected) => (
                    <>
                      <I.Wand size={14} className="text-amber"/>
                      <div className="flex-1">
                        <div className="text-sm text-ink">{it.label}</div>
                        <div className="text-xs text-mute">{it.sub}</div>
                      </div>
                      {selected && <I.Check size={14} className="text-magenta"/>}
                    </>
                  )}
                />

                {/* Voice dropdown */}
                <Dropdown
                  value={voice} onChange={setVoice} items={VOICES}
                  renderTrigger={(v) => (
                    <>
                      <I.Mic size={16} className="text-magenta"/>
                      <div className="text-left flex-1">
                        <div className="text-[11px] uppercase tracking-widest text-mute leading-tight">Voice</div>
                        <div className="text-sm text-ink leading-tight">{v.name} <span className="text-mute">{v.flag}</span></div>
                      </div>
                    </>
                  )}
                  renderItem={(it, selected) => (
                    <>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-bg1 border border-line text-magenta">
                        <I.Play size={10}/>
                      </span>
                      <div className="flex-1">
                        <div className="text-sm text-ink flex items-center gap-2">{it.name} <span className="text-mute">{it.flag}</span></div>
                        <div className="text-xs text-mute">{it.desc}</div>
                      </div>
                      {selected && <I.Check size={14} className="text-magenta"/>}
                    </>
                  )}
                />
              </div>

              {/* Footer row */}
              <div className="mt-5 pt-5 border-t border-line flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-xs text-mute">
                  <I.Bolt size={14} className="text-amber"/>
                  Generates in ~90s
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs text-mute">
                  <I.Lock size={14} className="text-emerald"/>
                  No signup for first 3 generations
                </div>
                <button className="ml-auto btn-magenta px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
                  onClick={() => onTryPrompt && onTryPrompt(prompt || 'A 30-second explainer on how black holes form, energetic tone, Gen-Z vibe')}>
                  Generate Video <I.ArrowRight size={16}/>
                </button>
              </div>
            </div>
          </div>

          {/* Demo phone */}
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-magenta/20 via-amber/10 to-transparent blur-2xl pointer-events-none"></div>
            <div className="relative mx-auto" style={{maxWidth: aspect === '9:16' ? 280 : aspect === '1:1' ? 360 : 460 }}>
              <PhoneVideo
                aspect={aspectMap[aspect]}
                label={`${duration}s`}
                tone="magenta"
                scenes={[
                  { caption:'Black holes are scars in spacetime.', emoji:'🌌'},
                  { caption:'Born when giant stars collapse.',     emoji:'⭐'},
                  { caption:'Even light can\'t escape their pull.', emoji:'🌀'},
                ]}
              />
              <div className="mt-3 flex items-center justify-between text-xs text-mute mono">
                <span>{style.label} · {voice.name} {voice.flag}</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald animate-pulse"></span>
                  Live preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// === Trust strip ===
const PLATFORMS = [
  'YouTube Shorts','Instagram Reels','TikTok','X','Pinterest','Snapchat','LinkedIn','Discord','Threads','Facebook Reels',
];

function TrustStrip() {
  const items = [...PLATFORMS, ...PLATFORMS];
  return (
    <section className="relative py-10 border-y border-line/60 bg-bg1/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mono text-[11px] uppercase tracking-[.25em] text-mute mb-6">Powering creators on</div>
        <div className="overflow-hidden mask-fade">
          <div className="flex gap-10 marquee whitespace-nowrap">
            {items.map((p, i) => (
              <div key={i} className="text-mute/80 text-base md:text-lg flex items-center gap-2 opacity-70 hover:opacity-100 transition">
                <I.Film size={16} className="text-mute/60"/>
                <span className="display tracking-tight">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`.mask-fade { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }`}</style>
    </section>
  );
}

// === Duration showcase ===
const DURATIONS = [
  { sec:15, sub:'Hooks, teasers, transitions, viral moments.', tone:'magenta',
    scenes:[{caption:'Wait for it.', emoji:'⚡'}, {caption:'15 seconds. One hook.', emoji:'🎯'}, {caption:'Stop the scroll.', emoji:'🔥'}] },
  { sec:30, sub:'Explainers, ads, product highlights, recaps.', tone:'amber',
    scenes:[{caption:'New drop. Same crew.', emoji:'🛍️'}, {caption:'Built for the feed.', emoji:'📱'}, {caption:'Tap to shop →', emoji:'✨'}] },
  { sec:60, sub:'Tutorials, stories, deep-dives, social-first narratives.', tone:'coral',
    scenes:[{caption:'Here\'s how it works.', emoji:'🎬'}, {caption:'Three steps. One minute.', emoji:'📚'}, {caption:'Subscribe for more.', emoji:'👋'}] },
];

function DurationShowcase() {
  const [ref, seen] = useReveal(0.1);
  return (
    <section id="lengths" className="relative py-24 md:py-32">
      <OrbField variant="soft"/>
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Pick your length"
          title={<>Pick your length. <span className="grad-text">We handle the rest.</span></>}
          sub="The same prompt, three native formats — 15-second hooks, 30-second explainers, full-minute deep-dives."
        />
        <div ref={ref} className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
          {DURATIONS.map((d, i) => (
            <div key={d.sec}
              className={cx("reveal group relative", seen && "in")}
              style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="rounded-3xl bg-surface/60 border border-line p-5 md:p-6 transition hover:-translate-y-1 hover:border-line2 hover:shadow-[0_30px_80px_-30px_rgba(255,61,138,.4)]">
                <div className="mx-auto" style={{maxWidth:260}}>
                  <PhoneVideo aspect="9 / 16" label={`${d.sec}s`} tone={d.tone} scenes={d.scenes} />
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <div className="display text-7xl grad-text leading-none">{d.sec}<span className="text-3xl align-top ml-1">s</span></div>
                  <div className="text-right">
                    <div className="text-xs mono text-mute">1080p · captions · royalty-free</div>
                  </div>
                </div>
                <p className="mt-3 text-mute">{d.sub}</p>
                <a href="#try" className="mt-5 inline-flex items-center gap-2 text-sm text-magenta hover:text-amber transition">
                  Try this length <I.ArrowRight size={14}/>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Navbar = Navbar;
window.Hero = Hero;
window.TrustStrip = TrustStrip;
window.DurationShowcase = DurationShowcase;
window.VOICES = VOICES;
window.STYLES = STYLES;
