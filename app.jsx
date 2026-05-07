// Main app — wires sections together + Tweaks panel + Floating Try modal

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent":          "magenta",
  "showFab":         true,
  "showOrbs":        true,
  "showTrust":       true,
  "showStats":       true,
  "showTestimonials":true,
  "showPricing":     true,
  "showFaq":         true,
  "showVoiceStrip":  true,
  "showUseCases":    true,
  "headlineMode":    "scene"
}/*EDITMODE-END*/;

const ACCENT_PALETTES = {
  magenta: { primary:'#FF3D8A', secondary:'#FFB547', tertiary:'#FF6B5A' },
  electric:{ primary:'#7A4BFF', secondary:'#3DDC97', tertiary:'#FF3D8A' },
  sunset:  { primary:'#FF6B5A', secondary:'#FFB547', tertiary:'#FF3D8A' },
  cyber:   { primary:'#3DDC97', secondary:'#FF3D8A', tertiary:'#FFB547' },
};

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Floating modal state + sample-prompt handoff to TryItWidget
  const [modalOpen, setModalOpen] = useState(false);
  const [tryPrompt, setTryPrompt] = useState('');

  // Apply accent palette via CSS vars
  useEffect(() => {
    const p = ACCENT_PALETTES[tweaks.accent] || ACCENT_PALETTES.magenta;
    const root = document.documentElement;
    root.style.setProperty('--accent', p.primary);
    root.style.setProperty('--accent2', p.secondary);
    root.style.setProperty('--accent3', p.tertiary);
  }, [tweaks.accent]);

  const handleHeroPrompt = (text) => {
    setTryPrompt(text);
    // Smooth scroll to try widget
    const el = document.getElementById('try');
    if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  };

  // Headline variants
  const HEADLINES = {
    scene:   { kicker:'🎬 NEW · 60-second videos in under 2 minutes', a:'From a sentence', b:'to a scene-stealer.' },
    studio:  { kicker:'⚡ A studio in your pocket',                    a:'Type one line.',     b:'Get a finished short.' },
    posting: { kicker:'📈 Hit your posting cadence',                   a:'Daily videos,',      b:'without the burnout.' },
  };
  const headline = HEADLINES[tweaks.headlineMode] || HEADLINES.scene;

  return (
    <div className="relative">
      <Navbar />

      <Hero headline={headline} showOrbs={tweaks.showOrbs} onTryPrompt={handleHeroPrompt} />

      {tweaks.showTrust && <TrustStrip />}

      <Divider />
      <DurationShowcase />
      <Divider />
      <ComparisonSection />
      <Divider />
      <CapabilitiesGrid />
      <Divider />
      <PipelineSection />
      <Divider />
      <StyleGallery />
      {tweaks.showUseCases && (<><Divider /><UseCasesGrid /></>)}
      {tweaks.showVoiceStrip && (<><Divider /><VoiceStrip /></>)}
      {tweaks.showStats && <StatsStrip />}
      {tweaks.showTestimonials && (<><Divider /><Testimonials /></>)}
      <Divider />
      <TryItWidget initial={tryPrompt} />
      {tweaks.showPricing && (<><Divider /><Pricing /></>)}
      {tweaks.showFaq && (<><Divider /><FaqAccordion /></>)}
      <FinalCTA />
      <Footer />

      {tweaks.showFab && <FloatingTry onClick={() => setModalOpen(true)} />}
      <PromptModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={(text) => { setTryPrompt(text); setTimeout(() => {
          const el = document.getElementById('try');
          if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
        }, 80); }}
      />

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme">
          <TweakColor
            label="Accent palette"
            value={[ACCENT_PALETTES[tweaks.accent].primary, ACCENT_PALETTES[tweaks.accent].secondary, ACCENT_PALETTES[tweaks.accent].tertiary]}
            options={Object.entries(ACCENT_PALETTES).map(([k,v]) => [v.primary, v.secondary, v.tertiary])}
            onChange={(palette) => {
              // Find which palette matches
              const match = Object.entries(ACCENT_PALETTES).find(([k, v]) =>
                v.primary === palette[0] && v.secondary === palette[1] && v.tertiary === palette[2]
              );
              if (match) setTweak('accent', match[0]);
            }}
          />
        </TweakSection>

        <TweakSection label="Hero headline">
          <TweakRadio
            label="Variant"
            value={tweaks.headlineMode}
            options={[
              { value:'scene',   label:'Scene' },
              { value:'studio',  label:'Studio' },
              { value:'posting', label:'Cadence' },
            ]}
            onChange={(v) => setTweak('headlineMode', v)}
          />
        </TweakSection>

        <TweakSection label="Sections">
          <TweakToggle label="Floating button" value={tweaks.showFab}          onChange={(v) => setTweak('showFab', v)} />
          <TweakToggle label="Drifting orbs"   value={tweaks.showOrbs}         onChange={(v) => setTweak('showOrbs', v)} />
          <TweakToggle label="Trust strip"     value={tweaks.showTrust}        onChange={(v) => setTweak('showTrust', v)} />
          <TweakToggle label="Use cases"       value={tweaks.showUseCases}     onChange={(v) => setTweak('showUseCases', v)} />
          <TweakToggle label="Voice strip"     value={tweaks.showVoiceStrip}   onChange={(v) => setTweak('showVoiceStrip', v)} />
          <TweakToggle label="Stats"           value={tweaks.showStats}        onChange={(v) => setTweak('showStats', v)} />
          <TweakToggle label="Testimonials"    value={tweaks.showTestimonials} onChange={(v) => setTweak('showTestimonials', v)} />
          <TweakToggle label="Pricing"         value={tweaks.showPricing}      onChange={(v) => setTweak('showPricing', v)} />
          <TweakToggle label="FAQ"             value={tweaks.showFaq}          onChange={(v) => setTweak('showFaq', v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

// Thin gradient divider
function Divider() {
  return (
    <div className="relative max-w-7xl mx-auto px-5 md:px-8">
      <div className="div-line"></div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
