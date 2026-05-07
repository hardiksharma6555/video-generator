// Sections 5–9: Comparison, Capabilities, Pipeline, Style Gallery, Use Cases

// === 5. Manual vs Reelroom comparison ===
function ComparisonSection() {
  const [ref, seen] = useReveal(0.25);
  const left = [
    { label:'Script writing',         w:100, color:'#9A8FB8' },
    { label:'Stock footage search',   w:100, color:'#9A8FB8' },
    { label:'Voiceover recording',    w:100, color:'#9A8FB8' },
    { label:'Captioning',             w:100, color:'#9A8FB8' },
    { label:'Music sync',             w:100, color:'#9A8FB8' },
    { label:'Editing',                w:100, color:'#9A8FB8' },
  ];
  const right = [
    { label:'Prompt',                 w:100, color:'#FF3D8A' },
    { label:'Script',                 w:100, color:'#FFB547', auto:true },
    { label:'Visuals',                w:100, color:'#FFB547', auto:true },
    { label:'Voiceover',              w:100, color:'#FFB547', auto:true },
    { label:'Captions',               w:100, color:'#FFB547', auto:true },
    { label:'Music + edit',           w:100, color:'#FFB547', auto:true },
  ];
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Why Reelroom"
          title={<>Manual editing vs. <span className="grad-text">Reelroom</span></>}
          sub="The same finished short. One workflow takes an afternoon. The other takes a sentence."
        />
        <div ref={ref} className="mt-14 grid md:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="rounded-3xl bg-surface/60 border border-line p-6 md:p-8">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs mono uppercase tracking-widest text-mute">Manual workflow</div>
              <div className="text-xs text-mute">Tools, tabs, and exports.</div>
            </div>
            <div className="display text-4xl md:text-5xl text-mute">~6 hours <span className="text-base mono align-middle text-mute/70">per video</span></div>
            <div className="mt-6 space-y-3">
              {left.map((b, i) => (
                <div key={b.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-ink/80">{b.label}</span>
                    <span className="mono text-mute text-xs">100%</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg1 overflow-hidden">
                    <div className="bar-fill h-full rounded-full"
                         style={{ width: seen ? '100%' : '0%', background:'linear-gradient(90deg, #2A1B3D, #9A8FB8)', transitionDelay:`${i*120}ms` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-mute">
              <I.Film size={14}/> Premiere · CapCut · DaVinci · Stock libs · DAW · Whisper
            </div>
          </div>
          {/* RIGHT */}
          <div className="grad-border rounded-3xl">
            <div className={cx("rounded-3xl glass p-6 md:p-8 relative", seen && "pulse-once")}>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs mono uppercase tracking-widest text-magenta">Reelroom AI</div>
                <div className="text-xs text-mute">One prompt, fully finished.</div>
              </div>
              <div className="display text-4xl md:text-5xl">
                <span className="grad-text">~90 seconds</span>
                <span className="text-base mono align-middle text-mute/80 ml-2">per video</span>
              </div>
              <div className="mt-6 space-y-3">
                {right.map((b, i) => (
                  <div key={b.label}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="text-ink/90 inline-flex items-center gap-2">
                        {b.auto && <span className="mono text-[10px] uppercase tracking-widest text-amber/90">auto</span>}
                        {b.label}
                      </span>
                      <span className="mono text-mute text-xs">{b.label === 'Prompt' ? '1 line' : '✓'}</span>
                    </div>
                    <div className="h-2 rounded-full bg-bg1 overflow-hidden">
                      <div className="bar-fill h-full rounded-full"
                           style={{ width: seen ? `${b.w}%` : '0%',
                                    background: i === 0
                                      ? 'linear-gradient(90deg, #FF3D8A, #FF6B5A)'
                                      : 'linear-gradient(90deg, #FFB547, #FF6B5A)',
                                    transitionDelay:`${i*120}ms` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-mute">
                <I.Sparkles size={14} className="text-magenta"/> One prompt → script · visuals · voice · music · captions
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// === 6. Capabilities grid ===
const CAPS = [
  { icon: I.Type,      tint:'#FF3D8A', title:'AI Script Generation',
    bullets:['Hook-first structure','Audience-tuned tone','Multi-language drafting','Instant rewrites'] },
  { icon: I.Image,     tint:'#FFB547', title:'Visual Sourcing & Generation',
    bullets:['16M+ stock clips','AI-generated B-roll','Smart scene matching','Brand-safe filtering'] },
  { icon: I.Mic,       tint:'#FF6B5A', title:'Realistic Voiceovers',
    bullets:['50+ languages','200+ voices','Accent control','Emotion-aware delivery'] },
  { icon: I.Subtitles, tint:'#3DDC97', title:'Auto Captions & Subtitles',
    bullets:['Word-level timing','Kinetic styles','Multi-language burn-in','Brand fonts'] },
  { icon: I.Music,     tint:'#FF3D8A', title:'Music & Sound Design',
    bullets:['Royalty-free library','AI mood-matching','Ducking under voiceover','Beat-synced cuts'] },
  { icon: I.Crop,      tint:'#FFB547', title:'One-Click Resize',
    bullets:['9:16 ↔ 1:1 ↔ 16:9','Smart subject tracking','No re-rendering','Brand-safe crops'] },
];

function CapabilitiesGrid() {
  const [ref, seen] = useReveal(0.1);
  return (
    <section className="relative py-24 md:py-32 border-t border-line/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Capabilities"
          title={<>Everything baked into <span className="grad-text">one prompt.</span></>}
          sub="Six creative engines working in lockstep — so you ship the video, not the workflow."
        />
        <div ref={ref} className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPS.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={c.title}
                className={cx("reveal group rounded-2xl bg-surface/60 border border-line p-6 hover:-translate-y-1 hover:border-line2 transition relative overflow-hidden", seen && "in")}
                style={{ transitionDelay:`${i*70}ms` }}>
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition"
                     style={{background:`radial-gradient(circle, ${c.tint}, transparent 70%)`}}></div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4"
                     style={{background:`${c.tint}1f`, color:c.tint, border:`1px solid ${c.tint}40`}}>
                  <Icon size={22}/>
                </div>
                <h3 className="display text-xl mb-3">{c.title}</h3>
                <ul className="space-y-1.5 text-sm text-mute">
                  {c.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2">
                      <I.Check size={14} className="text-magenta mt-0.5 shrink-0"/> {b}
                    </li>
                  ))}
                </ul>
                <a href="#" className="mt-5 inline-flex items-center gap-1.5 text-sm text-ink/90 hover:text-magenta transition">
                  See it <I.ArrowUpRight size={14}/>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// === 7. Pipeline ===
const STEPS = [
  { n:'01', icon: I.Type,     title:'Prompt',   desc:'Describe your video in plain language.' },
  { n:'02', icon: I.Sparkles, title:'Generate', desc:'AI writes the script, picks visuals, records voiceover, syncs music.' },
  { n:'03', icon: I.Wand,     title:'Refine',   desc:'Edit scenes, swap clips, change voice with text commands.' },
  { n:'04', icon: I.Send,     title:'Publish',  desc:'Export in any aspect ratio or post directly to your social accounts.' },
];

function PipelineSection() {
  const [ref, seen] = useReveal(0.2);
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="How it works"
          title={<>Four steps from <span className="grad-text">idea to upload.</span></>}
        />
        <div ref={ref} className="relative mt-16">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-[8%] right-[8%] top-12 h-px bg-line"></div>
          <div className={cx("hidden md:block absolute left-[8%] right-[8%] top-12 h-px pipe-line", seen && "in")}></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.n} className={cx("reveal", seen && "in")} style={{ transitionDelay:`${i*180}ms` }}>
                  <div className="flex md:block items-center gap-4">
                    <div className="relative shrink-0">
                      <div className="w-24 h-24 rounded-2xl glass flex items-center justify-center relative">
                        <Icon size={28} className="text-magenta"/>
                      </div>
                      <div className="mono absolute -top-2 -left-2 px-2 py-0.5 rounded-md text-[11px] bg-magenta text-white">{s.n}</div>
                    </div>
                    <div className="md:mt-5">
                      <div className="display text-xl mb-1">{s.title}</div>
                      <p className="text-sm text-mute max-w-[24ch]">{s.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// === 8. Style Gallery ===
const TEMPLATES = [
  { id:1,  title:'Cinematic Travel',     dur:'30s', tag:'Reels',     tone:'amber',
    scenes:[{caption:'Tokyo at midnight.', emoji:'🌃'},{caption:'Neon. Steam. Stillness.', emoji:'🍜'},{caption:'Get lost in it.', emoji:'🗼'}] },
  { id:2,  title:'UGC Product Ad',       dur:'15s', tag:'TikTok',    tone:'magenta',
    scenes:[{caption:'I tried the new pair.', emoji:'👟'},{caption:'10/10 comfort.', emoji:'💯'},{caption:'Link in bio.', emoji:'🛒'}] },
  { id:3,  title:'Whiteboard Explainer', dur:'60s', tag:'Shorts',    tone:'coral',
    scenes:[{caption:'How does AI learn?', emoji:'🧠'},{caption:'Step 1: weights wiggle.', emoji:'⚖️'},{caption:'Step 2: voila.', emoji:'✨'}] },
  { id:4,  title:'Listicle',             dur:'60s', tag:'Reels',     tone:'magenta',
    scenes:[{caption:'5 places to eat in Lisbon.', emoji:'🥘'},{caption:'#3 will surprise you.', emoji:'👀'},{caption:'Save for later →', emoji:'🔖'}] },
  { id:5,  title:'Reaction Hook',        dur:'15s', tag:'TikTok',    tone:'amber',
    scenes:[{caption:'Wait — what?', emoji:'😮'},{caption:'Watch this twice.', emoji:'🔁'},{caption:'Follow for more.', emoji:'⤴️'}] },
  { id:6,  title:'Ad Variant A',         dur:'30s', tag:'Ads',       tone:'coral',
    scenes:[{caption:'Tired of slow tools?', emoji:'⏳'},{caption:'Try Reelroom free.', emoji:'⚡'},{caption:'Start in seconds →', emoji:'🚀'}] },
  { id:7,  title:'Recipe Recap',         dur:'30s', tag:'Reels',     tone:'amber',
    scenes:[{caption:'30-second pasta.', emoji:'🍝'},{caption:'Garlic. Butter. Magic.', emoji:'🧄'},{caption:'Save it now.', emoji:'❤️'}] },
  { id:8,  title:'Career Tip',           dur:'60s', tag:'LinkedIn',  tone:'cosmic',
    scenes:[{caption:'3 questions every PM should ask.', emoji:'💼'},{caption:'#1 outcomes, not output.', emoji:'🎯'},{caption:'Save for Monday.', emoji:'📌'}] },
  { id:9,  title:'Tutorial Intro',       dur:'60s', tag:'Shorts',    tone:'magenta',
    scenes:[{caption:'Setup in under a minute.', emoji:'🛠️'},{caption:'Three quick steps.', emoji:'1️⃣'},{caption:'You\'re live.', emoji:'🎉'}] },
  { id:10, title:'News Recap',           dur:'60s', tag:'Reels',     tone:'cosmic',
    scenes:[{caption:'This week in tech.', emoji:'📰'},{caption:'AI · launches · drama.', emoji:'⚙️'},{caption:'Subscribe for more.', emoji:'📡'}] },
];

const TEMPLATE_TABS = ['All','YouTube Shorts','Instagram Reels','TikTok','LinkedIn','Ads'];

function StyleGallery() {
  const [tab, setTab] = useState('All');
  const filtered = useMemo(() => {
    if (tab === 'All') return TEMPLATES;
    if (tab === 'YouTube Shorts') return TEMPLATES.filter(t => t.tag === 'Shorts');
    if (tab === 'Instagram Reels') return TEMPLATES.filter(t => t.tag === 'Reels');
    if (tab === 'TikTok') return TEMPLATES.filter(t => t.tag === 'TikTok');
    if (tab === 'LinkedIn') return TEMPLATES.filter(t => t.tag === 'LinkedIn');
    if (tab === 'Ads') return TEMPLATES.filter(t => t.tag === 'Ads');
    return TEMPLATES;
  }, [tab]);
  return (
    <section id="templates" className="relative py-24 md:py-32 border-t border-line/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHead
            align="left"
            kicker="Style gallery"
            title={<>Templates that <span className="grad-text">already work.</span></>}
            sub="Real outputs, in the styles creators ship every day. Tap a thumb to see it move."
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {TEMPLATE_TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={cx("px-4 py-2 rounded-full text-sm border transition",
                tab === t
                  ? "bg-magenta text-white border-magenta shadow-[0_0_24px_-6px_rgba(255,61,138,.7)]"
                  : "bg-surface/60 border-line text-mute hover:text-ink hover:border-line2")}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-8 -mx-5 md:-mx-8 px-5 md:px-8 overflow-x-auto pb-4">
          <div className="flex gap-5 min-w-max">
            {filtered.map(t => (
              <div key={t.id} className="w-[220px] shrink-0 group">
                <div className="rounded-2xl overflow-hidden border border-line2 transition group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-25px_rgba(255,61,138,.4)]">
                  <PhoneVideo aspect="9 / 16" label={t.dur} tone={t.tone} scenes={t.scenes}/>
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm text-ink leading-tight">{t.title}</div>
                    <div className="text-xs text-mute mono mt-0.5">{t.tag} · {t.dur}</div>
                  </div>
                  <button className="text-mute hover:text-magenta transition mt-0.5"><I.ArrowUpRight size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// === 9. Use cases ===
const USE_CASES = [
  { icon:I.Smile,      title:'Creators',     desc:'Daily Shorts/Reels without burnout.', tint:'#FF3D8A' },
  { icon:I.Megaphone,  title:'Marketers',    desc:'A/B test 20 ad variants in an hour.', tint:'#FFB547' },
  { icon:I.Graduation, title:'Educators',    desc:'Turn lessons into bite-sized explainers.', tint:'#FF6B5A' },
  { icon:I.Store,      title:'E-commerce',   desc:'Product videos for every SKU.', tint:'#3DDC97' },
  { icon:I.Briefcase,  title:'Agencies',     desc:'Scale output across clients.', tint:'#FF3D8A' },
  { icon:I.Newspaper,  title:'News & Media', desc:'Headlines into watchable recaps.', tint:'#FFB547' },
];

function UseCasesGrid() {
  const [ref, seen] = useReveal(0.1);
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHead
          kicker="Built for"
          title={<>Whatever you ship, <span className="grad-text">ship more of it.</span></>}
        />
        <div ref={ref} className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {USE_CASES.map((u, i) => {
            const Icon = u.icon;
            return (
              <div key={u.title}
                className={cx("reveal group rounded-2xl border border-line p-5 bg-surface/40 hover:-translate-y-1 hover:border-line2 transition flex items-start gap-4", seen && "in")}
                style={{ transitionDelay:`${i*60}ms` }}>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0"
                     style={{background:`${u.tint}1f`, color:u.tint, border:`1px solid ${u.tint}40`}}>
                  <Icon size={20}/>
                </div>
                <div>
                  <div className="display text-lg">{u.title}</div>
                  <p className="text-sm text-mute mt-1">{u.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

window.ComparisonSection = ComparisonSection;
window.CapabilitiesGrid = CapabilitiesGrid;
window.PipelineSection = PipelineSection;
window.StyleGallery = StyleGallery;
window.UseCasesGrid = UseCasesGrid;
