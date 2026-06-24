import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Menu, X, MessageCircle, Mail, ChevronDown, ChevronUp, ArrowUp,
  CheckCircle, ExternalLink, ArrowRight, Minus,
} from 'lucide-react';

const WA_LINK = 'https://wa.me/355XXXXXXXXX';
const EMAIL = 'ulger.boja@outlook.com';

function S({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

// ─── Navbar ───
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const scroll = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };
  const links = [
    { id: 'work', label: 'Punët' },
    { id: 'pricing', label: 'Çmimet' },
    { id: 'faq', label: 'Pyetje' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0f1a]/95 backdrop-blur-xl border-b border-white/5' : ''}`}>
      <div className="max-w-5xl mx-auto px-5 flex items-center justify-between h-14">
        <button onClick={() => scroll('top')} className="text-lg font-semibold tracking-tight text-white/90">webfaqe</button>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l.id} onClick={() => scroll(l.id)} className="text-[13px] text-white/40 hover:text-white/80 transition-colors">{l.label}</button>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="text-[13px] text-emerald-400 hover:text-emerald-300 transition-colors">Kontakt</a>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white/60">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0f1a] border-t border-white/5 overflow-hidden">
            {links.map(l => (
              <button key={l.id} onClick={() => scroll(l.id)} className="block w-full text-left px-5 py-3 text-white/50 hover:text-white text-sm">{l.label}</button>
            ))}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="block px-5 py-3 text-emerald-400 text-sm">Kontakt</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ───
function Hero() {
  return (
    <section id="top" className="min-h-[90vh] flex items-end md:items-center pt-14 pb-16 md:pb-0">
      <div className="max-w-5xl mx-auto px-5 w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <p className="text-white/30 text-sm mb-6 tracking-wide">Freelance Web Developer / Tiranë</p>
          <h1 className="text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[1.1] mb-6 max-w-3xl">
            Biznesi yt meriton<br />
            <span className="text-white/20">një faqe interneti</span><br />
            <span className="text-white/20">që </span>funksionon.
          </h1>
          <p className="text-white/40 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Jo template WordPress. Jo faqe e bukur që nuk hapet në telefon.
            Faqe të shpejta, moderne, që sjellin klientë.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium px-5 py-3 rounded-lg transition-all">
              <MessageCircle size={16} /> Shkruaj në WhatsApp
            </a>
            <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm text-white/30 hover:text-white/60 transition-colors flex items-center gap-1">
              Shiko punët <ArrowDown />
            </button>
          </div>
        </motion.div>

        {/* Scrolling stats line — casual, not corporate */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 md:mt-24 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-white/20 border-t border-white/5 pt-6">
          <span>Nga <span className="text-white/50">150€</span></span>
          <span>Dërgesë <span className="text-white/50">2-7 ditë</span></span>
          <span>Hostim <span className="text-white/50">falas</span></span>
          <span><span className="text-white/50">10+</span> faqe të publikuara</span>
        </motion.div>
      </div>
    </section>
  );
}

function ArrowDown() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>;
}

// ─── Work / Portfolio ───
function Work() {
  const projects = [
    {
      title: "Bora's Wood Shop",
      desc: 'Dyqan lodërash druri. Katalog produktesh, video, formular porosie. Gjithçka në shqip.',
      url: 'https://boras-wood-shop.pages.dev',
      type: 'Dyqan',
    },
    {
      title: 'Kafe OpenClaw',
      desc: 'Menu interaktive, galeri, recensione, harta. Dizajn i ngrohtë me ngjyra kafeje.',
      url: 'https://kafe-openclaw.pages.dev',
      type: 'Kafe',
    },
    {
      title: 'Gentonela Buzo',
      desc: 'Portofol piktoreje. Galeri me lightbox, biografi dygjuhëshe, testimoniale.',
      url: 'https://gentonela-buzo.pages.dev',
      type: 'Portofol',
    },
  ];

  return (
    <section id="work" className="py-20 md:py-32">
      <div className="max-w-5xl mx-auto px-5">
        <S>
          <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Punë të mëparshme</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Faqe reale, jo mockup.</h2>
          <p className="text-white/35 max-w-md mb-12">Këto janë faqe live që funksionojnë tani. Klikoni dhe shikoni vetë.</p>
        </S>

        <div className="space-y-4">
          {projects.map((p, i) => (
            <S key={i} delay={i * 0.08}>
              <a href={p.url} target="_blank" rel="noopener noreferrer"
                className="group flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6 p-5 md:p-6 rounded-xl border border-white/[0.04] hover:border-white/10 bg-white/[0.015] hover:bg-white/[0.03] transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="font-semibold text-white/90">{p.title}</h3>
                    <span className="text-[11px] text-white/20 border border-white/10 px-2 py-0.5 rounded-full">{p.type}</span>
                  </div>
                  <p className="text-sm text-white/35 leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/20 group-hover:text-white/50 transition-colors shrink-0">
                  <span className="hidden md:inline text-xs">{p.url.replace('https://', '')}</span>
                  <ExternalLink size={14} />
                </div>
              </a>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why section — conversational, not bullet points ───
function Why() {
  return (
    <section className="py-20 md:py-32 border-t border-white/[0.03]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <S>
            <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Pse një faqe interneti?</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
              Klientët tuaj ju kërkojnë në Google.<br />
              <span className="text-white/25">A ju gjejnë?</span>
            </h2>
            <div className="space-y-4 text-[15px] text-white/40 leading-relaxed">
              <p>Në 2026, faqja në Instagram nuk mjafton. Klientët, sidomos të huajt, duan të shohin menu, çmime, orare, lokacion — në një vend.</p>
              <p>Konkurrenca juaj tashmë ka faqe. Çdo ditë pa faqe interneti është ditë ku klientët shkojnë diku tjetër.</p>
              <p>Unë i bëj faqe biznese të vogla. <span className="text-white/60">Shpejt, lirë, pa komplikime.</span></p>
            </div>
          </S>
          <S delay={0.15}>
            <div className="space-y-5 md:mt-16">
              {[
                ['Hostimi?', 'Falas. Cloudflare, pa kosto mujore.'],
                ['Sa kushton?', 'Faqe landing nga 150€. Faqe e plotë nga 300€.'],
                ['Sa kohë?', 'Landing page: 2-3 ditë. Faqe biznesi: ~1 javë.'],
                ['WordPress?', 'Jo. Kod i pastër, i shpejtë, pa plugin që prishen.'],
              ].map(([q, a], i) => (
                <div key={i} className="border-l-2 border-white/[0.06] pl-4">
                  <p className="text-sm text-white/50 font-medium">{q}</p>
                  <p className="text-sm text-white/25 mt-0.5">{a}</p>
                </div>
              ))}
            </div>
          </S>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing — clean, not boxy ───
function Pricing() {
  const tiers = [
    {
      name: 'Landing Page',
      price: '150',
      time: '2-3 ditë',
      desc: 'Një faqe, gjithçka në ekran.',
      features: ['Dizajn modern, responsive', 'Seksion shërbimesh', 'Formular kontakti + WhatsApp', 'Harta Google Maps', 'Domain .al (ju e blini, ~15€/vit)'],
      note: 'Perfekte për restorante, sallone, klinika',
    },
    {
      name: 'Faqe Biznesi',
      price: '300',
      time: '5-7 ditë',
      desc: 'Shumë faqe, prezencë e plotë.',
      features: ['4-6 faqe të ndara', 'Dygjuhësh (Shqip + Anglisht)', 'Galeri fotografish', 'SEO bazë + Google Business', 'Integrim rrjetesh sociale'],
      note: 'Për biznese që duan faqe serioze',
      popular: true,
    },
    {
      name: 'Aplikacion',
      price: '500+',
      time: '2-4 javë',
      desc: 'Gjithçka custom.',
      features: ['Panel administrimi', 'Databazë + backend', 'Sistem porosish ose rezervimesh', 'Funksionalitet i personalizuar', 'Suport teknik pas lansimit'],
      note: 'Dyqane online, platforma, booking',
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 border-t border-white/[0.03]">
      <div className="max-w-5xl mx-auto px-5">
        <S>
          <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Çmimet</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Çmime të qarta, pa surpriza.</h2>
          <p className="text-white/30 text-sm mb-12">50% paradhënie, 50% pas lansimit. Transfer bankar ose cash.</p>
        </S>

        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((t, i) => (
            <S key={i} delay={i * 0.08}>
              <div className={`relative p-5 md:p-6 rounded-xl border transition-all h-full flex flex-col ${
                t.popular ? 'border-emerald-500/20 bg-emerald-500/[0.03]' : 'border-white/[0.04] bg-white/[0.015]'
              }`}>
                {t.popular && <div className="absolute -top-2.5 right-4 text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-medium">Rekomanduar</div>}
                <div className="mb-4">
                  <h3 className="font-semibold text-white/80 text-sm">{t.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl font-bold text-white/90">{t.price}</span>
                    <span className="text-white/25 text-sm">€</span>
                  </div>
                  <p className="text-xs text-white/20 mt-1">{t.time} &middot; {t.desc}</p>
                </div>

                <ul className="space-y-2 mb-5 flex-1">
                  {t.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-[13px] text-white/35">
                      <Minus size={12} className="text-white/15 mt-1 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-white/15 mb-4 italic">{t.note}</p>

                <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                    t.popular
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-white'
                      : 'bg-white/5 hover:bg-white/10 text-white/60'
                  }`}>
                  <MessageCircle size={14} /> Porosit
                </a>
              </div>
            </S>
          ))}
        </div>

        <S delay={0.3}>
          <p className="text-center text-[13px] text-white/15 mt-8">
            Mirëmbajtje mujore: 30€/muaj (ndryshime, përditësime, suport). Opsionale.
          </p>
        </S>
      </div>
    </section>
  );
}

// ─── Process — minimal horizontal ───
function Process() {
  const steps = [
    { num: '1', title: 'Na shkruani', desc: 'Tregoni çfarë bën biznesi juaj.' },
    { num: '2', title: 'Dizajni', desc: 'Ne krijojmë faqen, ju jepni mendim.' },
    { num: '3', title: 'Ndryshime', desc: 'Rregullojmë derisa t\'ju pëlqejë.' },
    { num: '4', title: 'Live', desc: 'Faqja publikohet. Gati.' },
  ];

  return (
    <section className="py-20 md:py-28 border-t border-white/[0.03]">
      <div className="max-w-5xl mx-auto px-5">
        <S>
          <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Procesi</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Nga mesazhi i parë tek faqja live.</h2>
        </S>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {steps.map((s, i) => (
            <S key={i} delay={i * 0.1}>
              <div>
                <span className="text-3xl md:text-4xl font-bold text-white/[0.04]">{s.num}</span>
                <h3 className="text-sm font-medium text-white/60 mt-1">{s.title}</h3>
                <p className="text-xs text-white/25 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ — simple ───
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const items = [
    ['Sa kushton hostimi?', 'Zero. Falas. Faqja hostohet në Cloudflare pa kosto mujore. Paguani vetëm domainën — rreth 15€ në vit për .al.'],
    ['Sa kohë duhet?', 'Faqe landing: 2-3 ditë. Faqe biznesi: rreth 1 javë. Aplikacion: 2-4 javë. Varet nga kompleksiteti dhe sa shpejt dërgoni materialin.'],
    ['A mund ta ndryshoj vetë?', 'Po, ju mësoj si ta bëni. Ose e bëj unë me mirëmbajtjen mujore (30€/muaj).'],
    ['Po domain-in?', 'Ju ndihmoj ta regjistroni. Domain .al kushton ~15€/vit. Mund të përdorni edhe .com.'],
    ['Si paguaj?', '50% para fillimit, 50% kur faqja të jetë gati. Transfer bankar ose cash.'],
    ['Çfarë ju duhet nga unë?', 'Logo (nëse keni), foto, tekste, dhe ngjyrat që ju pëlqejnë. Nëse s\'keni logo, e bëjmë edhe atë (+50-100€).'],
  ];

  return (
    <section id="faq" className="py-20 md:py-32 border-t border-white/[0.03]">
      <div className="max-w-2xl mx-auto px-5">
        <S>
          <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Pyetje</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Gjëra që pyesin të gjithë.</h2>
        </S>
        <div className="space-y-1">
          {items.map(([q, a], i) => (
            <S key={i} delay={i * 0.03}>
              <div className="border-b border-white/[0.04]">
                <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 text-left group">
                  <span className="text-[14px] text-white/50 group-hover:text-white/70 transition-colors pr-4">{q}</span>
                  <ChevronDown size={15} className={`text-white/15 shrink-0 transition-transform ${openIdx === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                      <p className="pb-4 text-[13px] text-white/25 leading-relaxed">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact / CTA ───
function Contact() {
  return (
    <section className="py-20 md:py-32 border-t border-white/[0.03]">
      <div className="max-w-5xl mx-auto px-5">
        <S>
          <div className="md:flex md:items-end md:justify-between gap-8">
            <div className="mb-8 md:mb-0">
              <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Kontakt</p>
              <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-3">
                Shkruaj, fol,<br />
                <span className="text-white/20">ose thjesht thuaj përshëndetje.</span>
              </h2>
              <p className="text-white/30 text-sm max-w-sm">
                Nuk ka presion. Tregoni për biznesin tuaj dhe unë ju them nëse mund t'ju ndihmoj.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-medium px-6 py-3 rounded-lg transition-all text-sm">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white/70 px-6 py-3 rounded-lg transition-all text-sm">
                <Mail size={16} /> {EMAIL}
              </a>
            </div>
          </div>
        </S>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="py-6 border-t border-white/[0.03]">
      <div className="max-w-5xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-2 text-[12px] text-white/15">
        <span>&copy; {new Date().getFullYear()} webfaqe</span>
        <span>Tiranë, Shqipëri</span>
      </div>
    </footer>
  );
}

// ─── Floating WhatsApp ───
function FloatingWA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a href={WA_LINK} target="_blank" rel="noopener noreferrer"
          initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
          className="fixed bottom-5 right-5 z-40 w-12 h-12 bg-emerald-500 hover:bg-emerald-400 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 transition-colors md:hidden">
          <MessageCircle size={22} className="text-white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── App ───
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Work />
      <Why />
      <Pricing />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWA />
    </>
  );
}
