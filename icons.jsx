// Lucide-style stroke SVGs. Inline so we don't need lucide-react UMD.
const Svg = ({ size = 20, stroke = 1.75, className = '', children, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={stroke}
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
    {...rest}
  >{children}</svg>
);

const I = {
  Play:        (p) => <Svg {...p}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" /></Svg>,
  Pause:       (p) => <Svg {...p}><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/></Svg>,
  ArrowRight:  (p) => <Svg {...p}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></Svg>,
  ArrowUpRight:(p) => <Svg {...p}><path d="M7 17 17 7"/><path d="M7 7h10v10"/></Svg>,
  ChevronDown: (p) => <Svg {...p}><path d="m6 9 6 6 6-6"/></Svg>,
  Plus:        (p) => <Svg {...p}><path d="M12 5v14"/><path d="M5 12h14"/></Svg>,
  Minus:       (p) => <Svg {...p}><path d="M5 12h14"/></Svg>,
  Check:       (p) => <Svg {...p}><path d="M20 6 9 17l-5-5"/></Svg>,
  X:           (p) => <Svg {...p}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></Svg>,
  Sparkles:    (p) => <Svg {...p}><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.582a.5.5 0 0 1 0 .962L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></Svg>,
  Wand:        (p) => <Svg {...p}><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/></Svg>,
  Film:        (p) => <Svg {...p}><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></Svg>,
  Clapper:     (p) => <Svg {...p}><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></Svg>,
  Mic:         (p) => <Svg {...p}><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></Svg>,
  Music:       (p) => <Svg {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></Svg>,
  Type:        (p) => <Svg {...p}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></Svg>,
  Subtitles:   (p) => <Svg {...p}><path d="M7 13h2"/><path d="M11 13h6"/><path d="M7 17h10"/><rect width="20" height="14" x="2" y="5" rx="2"/></Svg>,
  Image:       (p) => <Svg {...p}><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></Svg>,
  Aspect:      (p) => <Svg {...p}><rect x="3" y="6" width="18" height="12" rx="2"/></Svg>,
  Frame916:    (p) => <Svg {...p}><rect x="8" y="3" width="8" height="18" rx="1.5"/></Svg>,
  Frame11:     (p) => <Svg {...p}><rect x="4" y="4" width="16" height="16" rx="1.5"/></Svg>,
  Frame169:    (p) => <Svg {...p}><rect x="3" y="7" width="18" height="10" rx="1.5"/></Svg>,
  Globe:       (p) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></Svg>,
  Bolt:        (p) => <Svg {...p}><path d="M13 2 3 14h7l-1 8 10-12h-7z" fill="currentColor" stroke="none"/></Svg>,
  Layers:      (p) => <Svg {...p}><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/><path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/></Svg>,
  Crop:        (p) => <Svg {...p}><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></Svg>,
  Megaphone:   (p) => <Svg {...p}><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></Svg>,
  Store:       (p) => <Svg {...p}><path d="m2 7 1.6-3.2A2 2 0 0 1 5.4 3h13.2a2 2 0 0 1 1.8 1.1L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20"/><path d="M9 22V12h6v10"/></Svg>,
  Newspaper:   (p) => <Svg {...p}><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/></Svg>,
  Briefcase:   (p) => <Svg {...p}><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></Svg>,
  Graduation:  (p) => <Svg {...p}><path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></Svg>,
  Star:        (p) => <Svg {...p}><polygon points="12 2 15 9 22 9.3 17 14 18.5 21 12 17.3 5.5 21 7 14 2 9.3 9 9 12 2" fill="currentColor" stroke="none"/></Svg>,
  Quote:       (p) => <Svg {...p}><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h2.5c0 2.5-.5 5-3.5 5z" fill="currentColor" fillOpacity=".18"/><path d="M14 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h2.5c0 2.5-.5 5-3.5 5z" fill="currentColor" fillOpacity=".18"/></Svg>,
  Menu:        (p) => <Svg {...p}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></Svg>,
  Search:      (p) => <Svg {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></Svg>,
  Gauge:       (p) => <Svg {...p}><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></Svg>,
  Volume:      (p) => <Svg {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></Svg>,
  Send:        (p) => <Svg {...p}><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></Svg>,
  Heart:       (p) => <Svg {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7z"/></Svg>,
  Eye:         (p) => <Svg {...p}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></Svg>,
  Share:       (p) => <Svg {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></Svg>,
  Lock:        (p) => <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></Svg>,
  Headphones:  (p) => <Svg {...p}><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1zM21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2a1 1 0 0 0 1-1zM3 14a9 9 0 0 1 18 0"/></Svg>,
  Code:        (p) => <Svg {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></Svg>,
  Trophy:      (p) => <Svg {...p}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55.47.98.97 1.21C12.15 18.75 13 20.24 13 22"/><path d="M14 14.66V17c0 .55-.47.98-.97 1.21C11.85 18.75 11 20.24 11 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/></Svg>,
  Smile:       (p) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></Svg>,
  Filter:      (p) => <Svg {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></Svg>,
  Zap:         (p) => <Svg {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" stroke="none"/></Svg>,
  Brand: {
    YouTube:   ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 7s-.2-1.6-.9-2.3c-.8-.9-1.7-.9-2.1-1C17.5 3.5 12 3.5 12 3.5s-5.5 0-8.5.2c-.4 0-1.3.1-2.1 1C.7 5.4.5 7 .5 7S.3 9 .3 11v1.6c0 2 .2 3.9.2 3.9s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.2 7.2.2 7.2.2s5.5 0 8.5-.2c.4 0 1.3-.1 2.1-1 .7-.7.9-2.3.9-2.3s.2-2 .2-3.9V11c0-2-.2-4-.2-4zM9.7 15V8.5l5.7 3.2-5.7 3.3z"/></svg>,
    TikTok:    ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.3a5.4 5.4 0 0 1-3.4-1.6V15a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v3.2a3 3 0 1 0 2 2.7V2h3a5.4 5.4 0 0 0 3.5 4.3z"/></svg>,
    Instagram: ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
    X:         ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.5 8.6L23 22h-6.844l-5.36-7.014L4.6 22H1.34l8.04-9.2L1 2h7.014l4.844 6.4zm-1.2 18h1.74L7.04 4H5.18z"/></svg>,
    LinkedIn:  ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 17H5.67V9.67h2.67zM7 8.34a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 8.66h-2.67v-3.83c0-.92-.33-1.5-1.17-1.5-.66 0-1.05.45-1.22.88-.07.16-.08.39-.08.62V17H10.2s.04-7 0-7.33h2.67v1.04c.35-.55.99-1.32 2.4-1.32 1.74 0 3.06 1.14 3.06 3.6z"/></svg>,
    Pinterest: ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12c0 5 3.1 9.4 7.6 11.1-.1-.9-.2-2.4 0-3.5.2-1 1.4-6.2 1.4-6.2s-.4-.7-.4-1.8c0-1.7.97-3 2.2-3 1 0 1.5.78 1.5 1.7 0 1-.66 2.6-1 4-.27 1.2.6 2.1 1.74 2.1 2.1 0 3.7-2.2 3.7-5.4 0-2.83-2.04-4.8-4.95-4.8-3.37 0-5.36 2.5-5.36 5.1 0 1 .4 2.1.88 2.7.1.1.1.2.08.3-.1.36-.3 1.16-.34 1.32-.05.22-.18.27-.4.16-1.5-.7-2.43-2.86-2.43-4.6 0-3.74 2.7-7.18 7.83-7.18 4.1 0 7.3 2.92 7.3 6.84 0 4.1-2.6 7.4-6.16 7.4-1.2 0-2.34-.62-2.73-1.36 0 0-.6 2.27-.74 2.83-.27 1.04-1 2.34-1.5 3.13C9.55 23.83 10.76 24 12 24c6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>,
    Snapchat:  ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.5 2 6 4.7 6 8c0 1.5.1 3 .1 3.6-.5.3-1 .5-1.4.5-.4 0-.8-.2-1-.4-.3.1-.7.4-.7.8 0 .9 1.6 1.5 2.5 1.7-.2.6-1 1.7-2.4 2.3-.4.2-.4.6-.1.9.5.5 1.6.7 2.4.8.1.3.1.6.3 1 .2.2.4.3.7.3.4 0 1-.2 1.7-.2 1 0 1.5.4 2.5 1 .8.5 1.6.9 2.6.9 1 0 1.7-.4 2.6-.9 1-.6 1.5-1 2.5-1 .7 0 1.3.2 1.7.2.3 0 .5-.1.7-.3.2-.4.2-.7.3-1 .8-.1 1.9-.3 2.4-.8.3-.3.3-.7-.1-.9-1.4-.6-2.2-1.7-2.4-2.3.9-.2 2.5-.8 2.5-1.7 0-.4-.4-.7-.7-.8-.2.2-.6.4-1 .4-.4 0-.9-.2-1.4-.5 0-.6.1-2.1.1-3.6 0-3.3-2.5-6-6-6z"/></svg>,
    Discord:   ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19 19 0 0 0 15.6 3l-.2.4a17 17 0 0 0-6.8 0L8.4 3a19 19 0 0 0-4.7 1.4A20 20 0 0 0 .2 17.7a19 19 0 0 0 5.8 3l.5-.7a13 13 0 0 1-2-1c.16-.12.3-.25.46-.4a13.7 13.7 0 0 0 12.1 0l.46.4c-.6.4-1.3.74-2 1l.5.7a19 19 0 0 0 5.8-3 20 20 0 0 0-3.5-13.3zM8 14.7c-1.2 0-2.1-1-2.1-2.4 0-1.2 1-2.3 2.1-2.3s2.2 1 2.1 2.3c0 1.3-.9 2.4-2.1 2.4zm8 0c-1.2 0-2.1-1-2.1-2.4 0-1.2 1-2.3 2.1-2.3s2.2 1 2.1 2.3c0 1.3-.9 2.4-2.1 2.4z"/></svg>,
  },
};

window.I = I;
