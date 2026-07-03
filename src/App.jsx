import { useState, useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Menu, X, MessageCircle, Mail, ChevronDown, ExternalLink, Minus, ArrowUpRight,
} from 'lucide-react';

const WA_LINK = 'https://wa.me/355XXXXXXXXX';
const EMAIL = 'contact@faqedigitale.com';

// ─── Reveal animation wrapper ───
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

// ─── Stagger text reveal ───
function TextReveal({ text, className = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const words = text.split(' ');
  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span className="inline-block"
            initial={{ y: '110%', rotate: 3 }}
            animate={inView ? { y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.6, delay: delay + i * 0.04, ease: [0.25, 0.1, 0, 1] }}>
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// ─── Marquee ───
function Marquee({ items, speed = 30 }) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div className="inline-flex"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 md:mx-10 text-white/[0.06] text-6xl md:text-8xl font-bold select-none tracking-tight">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Magnetic button ───
function MagButton({ children, href, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
    setPos({ x, y });
  };

  return (
    <motion.a ref={ref} href={href} target="_blank" rel="noopener noreferrer"
      onMouseMove={handleMouse} onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className={className}>
      {children}
    </motion.a>
  );
}

// ─── Navbar ───
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const scroll = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#060a10]/80 backdrop-blur-2xl' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-14 md:h-16">
        <button onClick={() => scroll('top')} className="text-sm font-medium tracking-[0.15em] uppercase text-white/60 hover:text-white transition-colors">
          faqe<span className="text-emerald-400">digitale</span>
        </button>
        <nav className="hidden md:flex items-center gap-8">
          {[['work', 'Punët'], ['pricing', 'Çmimet'], ['faq', 'Pyetje']].map(([id, label]) => (
            <button key={id} onClick={() => scroll(id)} className="text-[12px] tracking-wider uppercase text-white/30 hover:text-white/70 transition-colors">{label}</button>
          ))}
          <MagButton href={`mailto:${EMAIL}`}
            className="text-[12px] tracking-wider uppercase text-emerald-400/80 hover:text-emerald-300 transition-colors flex items-center gap-1">
            Kontakt <ArrowUpRight size={12} />
          </MagButton>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white/50">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed inset-0 top-14 bg-[#060a10]/98 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8">
            {[['work', 'Punët'], ['pricing', 'Çmimet'], ['faq', 'Pyetje']].map(([id, label]) => (
              <button key={id} onClick={() => scroll(id)} className="text-2xl font-light text-white/50 hover:text-white transition-colors">{label}</button>
            ))}
            <a href={`mailto:${EMAIL}`} className="text-lg text-emerald-400">Kontakt</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ───
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient gradients */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[100px]" />

      <motion.div style={{ opacity, y }} className="relative max-w-[1200px] mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0, 1] }}>

          <p className="text-[11px] tracking-[0.3em] uppercase text-white/20 mb-8">Web Development Studio / Tiranë</p>

          <h1 className="text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight mb-8">
            <TextReveal text="Krijojmë faqe" className="block" />
            <TextReveal text="që sjellin" className="block text-white/15" delay={0.2} />
            <TextReveal text="klientë." className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent" delay={0.35} />
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
            className="text-white/25 text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed font-light">
            Faqe interneti moderne për biznese në Shqipëri.
            Jo template. Jo WordPress. Kod i pastër.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap gap-4 justify-center">
            <MagButton href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 bg-white text-[#060a10] text-sm font-medium px-6 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-white/10">
              Filloni projektin
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </MagButton>
            <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-sm text-white/25 hover:text-white/50 transition-colors px-6 py-3.5">
              Shiko punët
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border border-white/10 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-1.5 bg-white/20 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Marquee divider ───
function MarqueeDivider() {
  return (
    <div className="py-8 border-y border-white/[0.03]">
      <Marquee items={['Restorante', 'Hotele', 'Klinika', 'Sallone', 'Dyqane', 'Fitness', 'Kafene', 'Agjenci']} speed={35} />
    </div>
  );
}

// ─── Work / Portfolio ───
function Work() {
  const projects = [
    {
      title: "Bora's Wood Shop",
      desc: 'Dyqan lodërash druri me katalog, video dhe formular porosie.',
      url: 'https://boras-wood-shop.pages.dev',
      tag: 'E-Commerce',
      color: 'from-amber-500/10 to-orange-600/5',
    },
    {
      title: 'Kafe OpenClaw',
      desc: 'Menu interaktive, galeri, recensione dhe lokacion.',
      url: 'https://kafe-openclaw.pages.dev',
      tag: 'Restorant',
      color: 'from-stone-500/10 to-amber-700/5',
    },
    {
      title: 'Gentonela Buzo',
      desc: 'Portofol piktoreje me galeri, biografi dhe testimoniale.',
      url: 'https://gentonela-buzo.pages.dev',
      tag: 'Portofol',
      color: 'from-yellow-500/10 to-stone-600/5',
    },
  ];

  return (
    <section id="work" className="py-24 md:py-40">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-4">Punë të zgjedhura</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">
            Faqe live,<br /><span className="text-white/15">jo premtime.</span>
          </h2>
        </Reveal>

        <div className="space-y-3">
          {projects.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <a href={p.url} target="_blank" rel="noopener noreferrer"
                className="group relative block rounded-2xl border border-white/[0.03] hover:border-white/[0.08] overflow-hidden transition-all duration-500">
                <div className={`absolute inset-0 bg-gradient-to-r ${p.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 md:p-8">
                  <div className="flex-1">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/15 border border-white/[0.06] px-2.5 py-1 rounded-full">{p.tag}</span>
                    <h3 className="text-xl md:text-2xl font-semibold mt-3 mb-1.5 group-hover:text-white transition-colors text-white/80">{p.title}</h3>
                    <p className="text-sm text-white/25 group-hover:text-white/40 transition-colors">{p.desc}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/15 hidden md:block">{p.url.replace('https://', '')}</span>
                    <div className="w-10 h-10 rounded-full border border-white/[0.06] flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                      <ArrowUpRight size={16} className="text-white/30 group-hover:text-[#060a10] transition-colors" />
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About / Why ───
function About() {
  return (
    <section className="py-24 md:py-40 border-t border-white/[0.03]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-4">Rreth nesh</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-8">
                Klientët tuaj ju kërkojnë<br />
                në Google.<br />
                <span className="text-white/15">A ju gjejnë?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="space-y-5 text-[15px] text-white/30 leading-relaxed max-w-lg font-light">
                <p>Në 2026, faqja në Instagram nuk mjafton. Klientët duan menu, çmime, orare, lokacion — në një vend.</p>
                <p>Konkurrenca juaj tashmë ka faqe. Çdo ditë pa faqe interneti është ditë ku klientët shkojnë diku tjetër.</p>
                <p className="text-white/50">Ne i bëjmë faqe biznese të vogla. Shpejt, mirë, pa komplikime.</p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:pt-20">
            <Reveal delay={0.2}>
              <div className="space-y-6">
                {[
                  { num: '10+', label: 'Faqe të publikuara' },
                  { num: '2-3', label: 'Ditë për landing page' },
                  { num: '0€', label: 'Kosto hostimi' },
                ].map((s, i) => (
                  <div key={i} className="border-l border-white/[0.06] pl-5">
                    <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white/60 to-white/20 bg-clip-text text-transparent">{s.num}</span>
                    <p className="text-xs text-white/20 mt-1 tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───
function Pricing() {
  const tiers = [
    {
      name: 'Landing Page',
      price: '150',
      time: '2-3 ditë',
      features: ['Dizajn modern, responsive', 'Seksion shërbimesh', 'Formular kontakti', 'Harta Google Maps', 'Domain .al (~15€/vit)'],
    },
    {
      name: 'Faqe Biznesi',
      price: '300',
      time: '5-7 ditë',
      features: ['4-6 faqe të ndara', 'Dygjuhësh (SQ + EN)', 'Galeri fotografish', 'SEO + Google Business', 'Rrjete sociale'],
      popular: true,
    },
    {
      name: 'Aplikacion',
      price: '500+',
      time: '2-4 javë',
      features: ['Panel administrimi', 'Databazë + backend', 'Sistem porosish', 'Funksionalitet custom', 'Suport pas lansimit'],
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-40 border-t border-white/[0.03]">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-4">Investimi</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Çmime të qarta.
          </h2>
          <p className="text-white/20 text-sm mb-16 max-w-sm">50% paradhënie, 50% pas lansimit. Hostimi gjithmonë falas.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className={`group relative h-full rounded-2xl border p-7 md:p-8 transition-all duration-300 flex flex-col ${
                t.popular
                  ? 'border-emerald-500/15 bg-emerald-500/[0.02] hover:border-emerald-500/30'
                  : 'border-white/[0.04] hover:border-white/[0.08]'
              }`}>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-white/25">{t.name}</span>
                    {t.popular && <span className="text-[9px] tracking-wider uppercase bg-emerald-500/15 text-emerald-400/80 px-2.5 py-1 rounded-full">Popullor</span>}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold tracking-tight">{t.price}</span>
                    <span className="text-white/15 text-lg">€</span>
                  </div>
                  <span className="text-xs text-white/15 mt-1 block">{t.time}</span>
                </div>

                <div className="flex-1 mb-6">
                  {t.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-3 py-2 border-t border-white/[0.03] first:border-0">
                      <span className="w-1 h-1 rounded-full bg-white/10 mt-2 shrink-0" />
                      <span className="text-[13px] text-white/30">{f}</span>
                    </div>
                  ))}
                </div>

                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Interes për ' + t.name)}`}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-full text-[13px] font-medium transition-all duration-300 ${
                    t.popular
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-white'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white/80'
                  }`}>
                  Filloni <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="text-center text-[12px] text-white/10 mt-10">
            Mirëmbajtje opsionale: 30€/muaj
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Process ───
function Process() {
  const steps = [
    { title: 'Bisedë', desc: 'Na tregoni për biznesin tuaj.' },
    { title: 'Dizajn', desc: 'Krijojmë faqen, ju jepni mendim.' },
    { title: 'Rafinim', desc: 'Rregullojmë çdo detaj.' },
    { title: 'Live', desc: 'Faqja publikohet.' },
  ];

  return (
    <section className="py-24 md:py-32 border-t border-white/[0.03]">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-4">Procesi</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Katër hapa. Kaq.</h2>
            </div>
            <p className="text-sm text-white/20 max-w-xs font-light">Nga mesazhi i parë tek faqja live — brenda ditëve, jo javëve.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.03] rounded-2xl overflow-hidden">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="bg-[#060a10] p-6 md:p-8 h-full">
                <span className="text-[11px] text-white/10 font-mono">0{i + 1}</span>
                <h3 className="text-base font-semibold text-white/60 mt-3 mb-1.5">{s.title}</h3>
                <p className="text-xs text-white/20 leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const items = [
    ['Sa kushton hostimi?', 'Zero. Falas. Faqja hostohet në Cloudflare pa kosto mujore. Paguani vetëm domainën — rreth 15€ në vit.'],
    ['Sa kohë duhet?', 'Landing page: 2-3 ditë. Faqe biznesi: rreth 1 javë. Aplikacion: 2-4 javë.'],
    ['A mund ta ndryshoj vetë?', 'Po. Ju mësojmë si ta bëni, ose e bëjmë ne me mirëmbajtjen mujore (30€/muaj).'],
    ['Po domain-in?', 'Ju ndihmojmë ta regjistroni. Domain .al kushton ~15€/vit.'],
    ['Si paguaj?', '50% para fillimit, 50% kur faqja të jetë gati. Transfer bankar ose cash.'],
    ['Po logon?', 'Dizajni i logos është shërbim shtesë (+50-100€). Nëse keni logo, e përdorim atë.'],
  ];

  return (
    <section id="faq" className="py-24 md:py-40 border-t border-white/[0.03]">
      <div className="max-w-[700px] mx-auto px-6">
        <Reveal>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">
            Pyetje<br /><span className="text-white/15">dhe përgjigje.</span>
          </h2>
        </Reveal>

        <div>
          {items.map(([q, a], i) => (
            <Reveal key={i} delay={i * 0.03}>
              <div className="border-b border-white/[0.04]">
                <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left group">
                  <span className="text-[14px] text-white/40 group-hover:text-white/70 transition-colors pr-4 font-light">{q}</span>
                  <motion.div animate={{ rotate: openIdx === i ? 45 : 0 }} transition={{ duration: 0.2 }}
                    className="w-6 h-6 rounded-full border border-white/[0.06] flex items-center justify-center shrink-0">
                    <span className="text-white/20 text-sm leading-none">+</span>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.25, 0.1, 0, 1] }}
                      className="overflow-hidden">
                      <p className="pb-5 text-[13px] text-white/20 leading-relaxed font-light pl-0">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ───
function Contact() {
  return (
    <section className="py-32 md:py-48 border-t border-white/[0.03] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-transparent" />
      <div className="relative max-w-[1200px] mx-auto px-6 text-center">
        <Reveal>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/15 mb-6">Gati?</p>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-6">
            <TextReveal text="Le të krijojmë diçka" />
            <br />
            <TextReveal text="së bashku." className="text-white/15" delay={0.2} />
          </h2>
          <p className="text-white/20 text-sm md:text-base max-w-sm mx-auto mb-10 font-light">
            Shkruani dhe na tregoni për biznesin tuaj. Pa presion, pa detyrim.
          </p>
          <MagButton href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-3 bg-white text-[#060a10] text-base font-medium px-8 py-4 rounded-full hover:shadow-xl hover:shadow-white/5 transition-all">
            <Mail size={18} />
            Na shkruani
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </MagButton>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="py-8 border-t border-white/[0.03]">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-[11px] text-white/10 tracking-wider">&copy; {new Date().getFullYear()} faqedigitale</span>
        <div className="flex gap-6 text-[11px] text-white/10 tracking-wider">
          <a href={`mailto:${EMAIL}`} className="hover:text-white/30 transition-colors">{EMAIL}</a>
          <span>Tiranë, Shqipëri</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating contact (mobile) ───
function FloatingContact() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a href={`mailto:${EMAIL}`}
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-5 right-5 z-40 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg shadow-white/10 md:hidden">
          <Mail size={20} className="text-[#060a10]" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── App ───
export default function App() {
  return (
    <div className="noise">
      <Navbar />
      <Hero />
      <MarqueeDivider />
      <Work />
      <About />
      <Pricing />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingContact />
    </div>
  );
}
