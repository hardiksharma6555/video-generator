// Sections 10–17: Voice strip, Stats, Testimonials, Try-it widget, Pricing, FAQ, Final CTA, Footer

// === 10. Voice & Language ===
const SHOWCASE_VOICES = [
  { name:'Aria',   lang:'English (US)',    flag:'🇺🇸', tint:'#FF3D8A' },
  { name:'Nova',   lang:'English (UK)',    flag:'🇬🇧', tint:'#FFB547' },
  { name:'Kenji',  lang:'Japanese',        flag:'🇯🇵', tint:'#FF6B5A' },
  { name:'Maya',   lang:'Hindi',           flag:'🇮🇳', tint:'#3DDC97' },
  { name:'Leo',    lang:'Spanish (ES)',    flag:'🇪🇸', tint:'#FF3D8A' },
  { name:'Sol',    lang:'Portuguese (BR)', flag:'🇧🇷', tint:'#FFB547' },
  { name:'Élise',  lang:'French',          flag:'🇫🇷', tint:'#FF6B5A' },
  { name:'Hans',   lang:'German',          flag:'🇩🇪', tint:'#3DDC97' },
];

function Waveform({ playing, color = '#FF3D8A' }) {
  const bars = 22;
  return (
    <div className="flex items-end gap-[2px] h-7">
      {Array.from({length: bars}).map((_, i) => (
        <span key={i}
          className={cx("wbar w-[3px] rounded-full")}
          style={{
            height: `${20 + ((i*7)%18)}px`,
            background: color,
            animationPlayState: playing ? 'running' : 'paused',
            animationDelay: `${i * 0.06}s`,
            opacity: playing ? 1 : 0.45
          }} />
      ))}
    </div>
  );
}

function VoiceStrip() {
  const [playing, setPlaying] = useState(null);
  return (
    <section className="relative py-24 md:py-32 border-t border-line/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Voices & languages"
          title={<>Sound like <span className="grad-text">anywhere.</span></>}
          sub="200+ voices across 50+ languages and 30+ accents — emotion-aware and ready to direct."
        />

        <div className="mt-12 -mx-5 md:-mx-8 px-5 md:px-8 overflow-x-auto pb-3">
          <div className="flex gap-4 min-w-max">
            {SHOWCASE_VOICES.map((v, i) => {
              const active = playing === i;
              return (
                <button key={v.name}
                  onClick={() => setPlaying(active ? null : i)}
                  className={cx("text-left w-[230px] shrink-0 rounded-2xl p-5 border transition group",
                    active ? "bg-surface border-line2 shadow-[0_0_30px_-6px_rgba(255,61,138,.5)]" : "bg-surface/50 border-line hover:-translate-y-1 hover:border-line2")}>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full flex items-center justify-center text-xl"
                         style={{background:`linear-gradient(135deg, ${v.tint}, ${v.tint}88)`}}>
                      <span className="display text-lg text-white">{v.name[0]}</span>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-base bg-bg0 border border-line">
                        {v.flag}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-ink leading-tight">{v.name}</div>
                      <div className="text-xs text-mute mono">{v.lang}</div>
                    </div>
                    <div className={cx("w-9 h-9 rounded-full inline-flex items-center justify-center transition",
                      active ? "bg-magenta text-white" : "bg-bg1 border border-line text-mute group-hover:text-magenta")}>
                      {active ? <I.Pause size={12}/> : <I.Play size={12}/>}
                    </div>
                  </div>
                  <div className="mt-4">
                    <Waveform playing={active} color={v.tint}/>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <div className="display text-3xl md:text-4xl">
            <span className="grad-text">200+ voices</span> · <span className="text-ink">50+ languages</span> · <span className="grad-text">30+ accents</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-2xl">
            {['🇺🇸','🇬🇧','🇯🇵','🇮🇳','🇪🇸','🇧🇷','🇫🇷','🇩🇪','🇰🇷','🇮🇹','🇲🇽','🇳🇬','🇸🇦','🇨🇳','🇹🇷','🇵🇱','🇻🇳','🇵🇭'].map((f, i) => (
              <span key={i} className="opacity-80">{f}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// === 11. Stats ===
const STATS = [
  { v: 25, suffix:'M+',   label:'videos generated' },
  { v: 190, suffix:'',    label:'countries' },
  { v: 90,  suffix:'s',   label:'median render time', prefix:'~' },
  { v: 4.8, suffix:'★',   label:'average rating', decimals:1 },
];

function StatNumber({ v, suffix, prefix='', decimals=0 }) {
  const [ref, val] = useCounter(v, { decimals });
  return (
    <div ref={ref} className="text-center">
      <div className="display text-5xl md:text-6xl lg:text-7xl grad-text">
        {prefix}{val}{suffix}
      </div>
    </div>
  );
}

function StatsStrip() {
  return (
    <section className="relative py-20 md:py-24 border-y border-line/40 bg-bg1/50 dotgrid">
      <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <div key={i}>
            <StatNumber {...s}/>
            <div className="text-center mt-2 text-mute text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === 12. Testimonials ===
const TESTIMONIALS = [
  { quote:"Reelroom cut my Shorts production from 5 hours to 6 minutes. I went from 2 posts a week to 2 a day — and my views tripled.",
    name:'Mira Chen', handle:'@mirachen', followers:'1.2M', platform:'YouTube', tint:'#FF3D8A' },
  { quote:"We A/B tested 18 ad creatives in an afternoon. The winning hook came from a prompt we'd have never typed in a brief.",
    name:'Diego Alvarez', handle:'@diegoa', followers:'Growth, Patch', platform:'LinkedIn', tint:'#FFB547' },
  { quote:"The voice cloning is uncanny. My audience can't tell which Reels are me and which are Reelroom — and honestly neither can I.",
    name:'Priya Iyer', handle:'@priyareels', followers:'480K', platform:'Instagram', tint:'#FF6B5A' },
  { quote:"Finally hit a daily posting cadence without losing weekends. The captioning alone saves me an hour a video.",
    name:'Tariq Brown', handle:'@tariqshorts', followers:'2.1M', platform:'TikTok', tint:'#3DDC97' },
  { quote:"We onboarded eight clients in a quarter. Reelroom is the lever — same team, 4x output, no quality compromise.",
    name:'Naomi Park', handle:'Founder, Latch Studio', followers:'Agency', platform:'X', tint:'#FF3D8A' },
  { quote:"The 60-second tutorial format crushes for our docs. Devs actually watch the whole thing now.",
    name:'Sam Levitt', handle:'@samlevitt', followers:'320K', platform:'YouTube', tint:'#FFB547' },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const len = TESTIMONIALS.length;
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i+1) % len), 6500);
    return () => clearInterval(id);
  }, [len]);

  const visible = useMemo(() => {
    const out = [];
    for (let k = 0; k < 3; k++) out.push(TESTIMONIALS[(idx + k) % len]);
    return out;
  }, [idx, len]);

  return (
    <section id="showcase" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHead
            align="left"
            kicker="Loved by creators"
            title={<>Made the cut for <span className="grad-text">millions of feeds.</span></>}
          />
          <div className="flex items-center gap-2">
            <button onClick={() => setIdx((idx-1+len)%len)} className="w-10 h-10 rounded-full bg-surface border border-line text-ink hover:border-line2 hover:bg-bg1 transition inline-flex items-center justify-center">
              <I.ArrowRight size={16} className="rotate-180"/>
            </button>
            <button onClick={() => setIdx((idx+1)%len)} className="w-10 h-10 rounded-full bg-surface border border-line text-ink hover:border-line2 hover:bg-bg1 transition inline-flex items-center justify-center">
              <I.ArrowRight size={16}/>
            </button>
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((t, i) => (
            <figure key={t.name + idx + i}
              className="rounded-3xl bg-surface/60 border border-line p-7 hover:-translate-y-1 hover:border-line2 transition relative overflow-hidden">
              <I.Quote size={64} className="absolute -top-3 -left-2 text-magenta opacity-10"/>
              <blockquote className="text-lg text-ink/90 leading-relaxed display tracking-tight" style={{fontWeight:500}}>
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-line">
                <div className="w-11 h-11 rounded-full flex items-center justify-center display text-white text-lg"
                     style={{background:`linear-gradient(135deg, ${t.tint}, ${t.tint}77)`}}>
                  {t.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <div>
                  <div className="text-sm text-ink">{t.name}</div>
                  <div className="text-xs text-mute mono">{t.handle} · {t.followers} {t.platform}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// === 13. Live try-it widget ===
const SAMPLE_PROMPTS = [
  { text:'Travel vlog about Tokyo', emoji:'🗾', tone:'amber' },
  { text:'How does AI work, 60s',   emoji:'🤖', tone:'magenta' },
  { text:'30s product ad for sneakers', emoji:'👟', tone:'coral' },
  { text:'15s gym motivation hook', emoji:'💪', tone:'cosmic' },
];

function TryItWidget({ initial, onPrompt }) {
  const [prompt, setPrompt] = useState(initial || '');
  const [stage, setStage] = useState('idle'); // idle | generating | ready
  const [picked, setPicked] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (initial) {
      setPrompt(initial);
      setStage('idle');
      setPicked(null);
    }
  }, [initial]);

  const start = (text, sample) => {
    setPrompt(text);
    setPicked(sample);
    setStage('generating');
    setProgress(0);
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 16 + 6;
      if (p >= 100) {
        setProgress(100);
        clearInterval(id);
        setTimeout(() => setStage('ready'), 350);
      } else {
        setProgress(Math.min(98, p));
      }
    }, 220);
  };

  const tone = picked?.tone || 'magenta';
  const scenes = picked
    ? [
        { caption: picked.text, emoji: picked.emoji },
        { caption: 'Captions burned in.', emoji: '💬' },
        { caption: 'Ready to post.', emoji: '🚀' },
      ]
    : [{ caption: 'Type a prompt.', emoji: '✍️' }, { caption: 'We do the rest.', emoji: '✨' }, { caption: 'Ready in ~90s.', emoji: '⚡' }];

  return (
    <section id="try" className="relative py-24 md:py-32 border-t border-line/40">
      <OrbField variant="soft"/>
      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Try it now"
          title={<>One prompt. <span className="grad-text">Ninety seconds.</span></>}
          sub="Pick a starter or write your own. Watch a sample video render right here."
        />
        <div className="mt-12 grid md:grid-cols-[1.2fr,1fr] gap-6 items-center">
          <div className="grad-border rounded-3xl">
            <div className="rounded-3xl glass p-5 md:p-7">
              <div className="flex items-center gap-2 text-xs text-mute mono mb-3">
                <I.Sparkles size={12} className="text-magenta"/> sandbox · no signup
              </div>
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe a video…"
                className="w-full bg-transparent text-ink text-lg placeholder:text-mute/70 focus:outline-none border-b border-line pb-3"/>
              <div className="mt-4 flex flex-wrap gap-2">
                {SAMPLE_PROMPTS.map(s => (
                  <button key={s.text} onClick={() => start(s.text, s)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-surface border border-line text-ink/90 hover:border-magenta/60 hover:text-magenta transition">
                    <span>{s.emoji}</span>{s.text}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="text-xs text-mute mono">
                  {stage === 'idle' && 'Pick a prompt or write your own.'}
                  {stage === 'generating' && `Generating · script · visuals · voice · captions… ${Math.round(progress)}%`}
                  {stage === 'ready' && '✓ Ready — watch the sample on the right.'}
                </div>
                <button
                  onClick={() => start(prompt || 'A 30-second explainer with a punchy hook', SAMPLE_PROMPTS[0])}
                  className="btn-magenta px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2">
                  Generate <I.ArrowRight size={14}/>
                </button>
              </div>
              {stage === 'generating' && (
                <div className="mt-4 h-1.5 rounded-full bg-bg1 overflow-hidden">
                  <div className="h-full rounded-full transition-[width] duration-300"
                       style={{width:`${progress}%`, background:'linear-gradient(90deg,#FF3D8A,#FFB547)'}}/>
                </div>
              )}
            </div>
          </div>

          {/* Output preview */}
          <div className="relative mx-auto" style={{maxWidth: 280}}>
            <div className={cx("transition-opacity", stage === 'generating' && 'opacity-70')}>
              <PhoneVideo aspect="9 / 16" label="30s" tone={tone} scenes={scenes} play={stage !== 'generating'}/>
            </div>
            {stage === 'generating' && (
              <div className="absolute inset-0 grid place-items-center pointer-events-none">
                <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
                  <span className="inline-block w-3 h-3 rounded-full bg-magenta animate-ping"></span>
                  <span className="text-sm">Rendering scene {Math.min(3, Math.ceil(progress/34))} of 3…</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// === 14. Pricing ===
const PLANS = [
  { name:'Free',    price:'$0',   per:'forever', cta:'Start free',
    bullets:['3 videos / month','15s & 30s lengths','720p export · with watermark','Royalty-free music library'],
    highlighted:false },
  { name:'Creator', price:'$24',  per:'per month', cta:'Start 7-day trial',
    bullets:['60 videos / month','15s · 30s · 60s','1080p · no watermark','Brand kit + custom fonts','Direct social publishing'],
    highlighted:true, badge:'Most popular' },
  { name:'Studio',  price:'$96',  per:'per month', cta:'Talk to sales',
    bullets:['Unlimited videos','4K export + voice cloning','Team workspace · 5 seats','Priority render queue','API access'],
    highlighted:false },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Pricing"
          title={<>Generous on the free tier. <span className="grad-text">Loud on the paid one.</span></>}
        />
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {PLANS.map(p => (
            <div key={p.name} className={cx(p.highlighted ? "grad-border rounded-3xl" : "")}>
              <div className={cx(
                "rounded-3xl p-7 h-full transition hover:-translate-y-1",
                p.highlighted ? "glass" : "bg-surface/60 border border-line"
              )}>
                <div className="flex items-center justify-between">
                  <div className="display text-lg">{p.name}</div>
                  {p.badge && <span className="text-[11px] mono uppercase tracking-widest px-2 py-1 rounded-full bg-magenta text-white">{p.badge}</span>}
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <div className={cx("display text-5xl md:text-6xl", p.highlighted ? "grad-text" : "text-ink")}>{p.price}</div>
                  <div className="text-sm text-mute">{p.per}</div>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2 text-ink/85">
                      <I.Check size={15} className="text-magenta mt-0.5 shrink-0"/> {b}
                    </li>
                  ))}
                </ul>
                <button className={cx(
                  "mt-7 w-full px-4 py-3 rounded-xl text-sm font-semibold transition",
                  p.highlighted
                    ? "btn-magenta"
                    : "bg-bg1 border border-line text-ink hover:border-line2 hover:bg-surface"
                )}>{p.cta}</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="#" className="text-sm text-mute hover:text-magenta transition inline-flex items-center gap-1.5">
            See full pricing <I.ArrowRight size={14}/>
          </a>
        </div>
      </div>
    </section>
  );
}

// === 15. FAQ ===
const FAQ = [
  { q:'How long does generation take?',
    a:'Most videos finish in 60–120 seconds. A 60-second cinematic with custom voice and stock B-roll typically lands around 90 seconds. Bigger queues during peak hours; rendering is parallelized so length barely matters.' },
  { q:"Can I edit the AI's output?",
    a:'Yes — every layer is editable. Swap individual clips, retype the script, change the voice mid-scene, or just type "make scene 3 more upbeat" and Reelroom re-renders that scene.' },
  { q:'What aspect ratios are supported?',
    a:'9:16 (vertical), 1:1 (square), and 16:9 (landscape). One-click reframing uses smart subject tracking so you don\'t re-render — the same source pivots to all three.' },
  { q:'Is the music and footage royalty-free?',
    a:'Yes. Stock footage and music are commercially licensed for use in your videos, including paid ads. AI-generated assets are yours to use without attribution.' },
  { q:'Can I clone my own voice?',
    a:'On Studio plans, yes — upload a 30-second clean sample and Reelroom builds a voice you can call by name. Cloning is consent-gated; the original speaker has to verify.' },
  { q:'What happens after 60s — will longer videos be supported?',
    a:'60s is today\'s ceiling because that\'s where short-form lives. Longer formats (3 and 10 minute) are in private beta and roll out to Studio plans this quarter.' },
  { q:'Do I own the videos I create?',
    a:'You own everything you generate, including the script, voice tracks, and final cut. We don\'t use your prompts or outputs to train models.' },
  { q:'Can I post directly to social platforms?',
    a:'Yes — connect YouTube, Instagram, TikTok, and LinkedIn once, then schedule or publish a finished video without leaving Reelroom.' },
];

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <section id="docs" className="relative py-24 md:py-32 border-t border-line/40">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="FAQ"
          title="Asked & answered."
        />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  className="w-full flex items-center gap-4 py-5 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}>
                  <div className={cx("display text-lg flex-1 transition-colors", isOpen ? "text-ink" : "text-ink/90 hover:text-ink")}>{f.q}</div>
                  <span className={cx("w-9 h-9 rounded-full inline-flex items-center justify-center border transition",
                    isOpen ? "bg-magenta border-magenta text-white" : "border-line text-mute")}>
                    {isOpen ? <I.Minus size={14}/> : <I.Plus size={14}/>}
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300"
                     style={{gridTemplateRows: isOpen ? '1fr' : '0fr'}}>
                  <div className="overflow-hidden">
                    <p className="pb-6 text-mute leading-relaxed pr-12">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// === 16. Final CTA ===
function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <div className="absolute inset-0" style={{background:'radial-gradient(60% 80% at 50% 50%, rgba(255,61,138,.2), transparent 70%), radial-gradient(50% 70% at 80% 30%, rgba(255,181,71,.15), transparent 70%)'}}></div>
      </div>
      <div className="relative max-w-5xl mx-auto px-5 md:px-8 text-center">
        <h2 className="display text-5xl md:text-7xl">
          Your next video is <br/><span className="grad-text">one prompt away.</span>
        </h2>
        <p className="mt-6 text-mute max-w-2xl mx-auto text-lg">
          No credit card. No download. Three free generations to see what your idea looks like at full speed.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#try" className="btn-magenta px-6 py-3.5 rounded-xl text-base font-semibold inline-flex items-center gap-2">
            Start Creating — Free <I.ArrowRight size={18}/>
          </a>
          <a href="#" className="px-6 py-3.5 rounded-xl text-base font-medium bg-surface/60 border border-line text-ink hover:border-line2 hover:bg-bg1 transition inline-flex items-center gap-2">
            <I.Play size={14}/> Watch a 60s demo
          </a>
        </div>
      </div>
    </section>
  );
}

// === 17. Footer ===
const FOOTER_COLS = [
  { title:'Product',   links:['Features','Templates','Pricing','Changelog'] },
  { title:'Tools',     links:['AI Script Writer','Voice Generator','Caption Maker','Image-to-Video'] },
  { title:'Resources', links:['Blog','Tutorials','Community','API Docs'] },
  { title:'Company',   links:['About','Careers','Contact','Affiliate'] },
];

function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-line/60 bg-bg1/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-[1.4fr,2.6fr] gap-10">
          <div>
            <Logo/>
            <p className="mt-4 text-mute text-sm max-w-xs">A studio in your pocket. Type the idea — Reelroom handles the production.</p>
            <div className="mt-6 flex items-center gap-3">
              {[I.Brand.YouTube, I.Brand.TikTok, I.Brand.Instagram, I.Brand.X, I.Brand.LinkedIn].map((B, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-surface border border-line text-mute hover:text-magenta hover:border-line2 transition inline-flex items-center justify-center">
                  <B size={16}/>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FOOTER_COLS.map(c => (
              <div key={c.title}>
                <div className="text-xs mono uppercase tracking-widest text-mute mb-3">{c.title}</div>
                <ul className="space-y-2">
                  {c.links.map(l => (
                    <li key={l}><a href="#" className="text-sm text-ink/80 hover:text-magenta transition">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-line flex flex-wrap items-center gap-3 justify-between">
          <div className="text-xs text-mute mono">© 2026 Reelroom Studio, Inc.</div>
          <div className="flex items-center gap-4 text-xs text-mute">
            <a href="#" className="hover:text-ink transition">Privacy</a>
            <a href="#" className="hover:text-ink transition">Terms</a>
            <a href="#" className="hover:text-ink transition">Status</a>
            <a href="#" className="hover:text-ink transition">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// === Floating action button ===
function FloatingTry({ onClick }) {
  return (
    <button onClick={onClick}
      className="fixed bottom-5 right-5 z-30 floaty btn-magenta rounded-full pl-4 pr-5 py-3 text-sm font-medium inline-flex items-center gap-2 shadow-2xl">
      <span>🎬</span> Try a prompt
    </button>
  );
}

// === Modal demo (used by FAB) ===
function PromptModal({ open, onClose, onSubmit }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-lg grad-border rounded-3xl">
        <div className="rounded-3xl glass p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="display text-xl">Try a prompt</div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-surface border border-line text-mute hover:text-ink inline-flex items-center justify-center">
              <I.X size={16}/>
            </button>
          </div>
          <p className="text-sm text-mute mb-4">Pick a starter to jump straight to the live sandbox below.</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS.map(s => (
              <button key={s.text} onClick={() => { onSubmit(s.text); onClose(); }}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs bg-surface/60 border border-line text-ink/90 hover:border-magenta/60 hover:text-magenta transition">
                <span>{s.emoji}</span>{s.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.VoiceStrip = VoiceStrip;
window.StatsStrip = StatsStrip;
window.Testimonials = Testimonials;
window.TryItWidget = TryItWidget;
window.Pricing = Pricing;
window.FaqAccordion = FaqAccordion;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
window.FloatingTry = FloatingTry;
window.PromptModal = PromptModal;
