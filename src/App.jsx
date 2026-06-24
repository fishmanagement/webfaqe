import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Globe, Building, ShoppingCart, Code, Search, Wrench,
  MessageCircle, Phone, Mail, ChevronDown, ChevronUp, ArrowUp,
  CheckCircle, Palette, FileCheck, Rocket, AlertTriangle, Users,
  TrendingUp, Smartphone, ExternalLink, Star, Clock, Shield,
} from 'lucide-react';

const WA_LINK = 'https://wa.me/355XXXXXXXXX';
const EMAIL = 'ulger.boja@outlook.com';

// ─── Scroll-reveal wrapper ───
function S({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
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

  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const links = [
    { id: 'portfolio', label: 'Punët' },
    { id: 'services', label: 'Shërbimet' },
    { id: 'pricing', label: 'Çmimet' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 backdrop-blur-xl shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <button onClick={() => scroll('hero')} className="text-xl font-bold tracking-tight">
          <span className="text-blue">Web</span>Faqe
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <button key={l.id} onClick={() => scroll(l.id)} className="text-sm text-slate-300 hover:text-white transition-colors">
              {l.label}
            </button>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-wa hover:bg-green-wa-dark text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            <MessageCircle size={16} /> Kontaktoni
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-800/98 backdrop-blur-xl border-t border-white/5 overflow-hidden">
            {links.map(l => (
              <button key={l.id} onClick={() => scroll(l.id)}
                className="block w-full text-left px-5 py-3.5 text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm">
                {l.label}
              </button>
            ))}
            <div className="px-5 py-3">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-wa text-white text-sm font-medium px-4 py-2.5 rounded-xl w-full">
                <MessageCircle size={16} /> Kontaktoni në WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ───
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-800 to-navy" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-5 py-20 md:py-0">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue/10 border border-blue/20 text-blue-light text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <Star size={12} /> Faqe profesionale nga 150€
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
            Faqja e internetit që biznesi yt{' '}
            <span className="text-blue">meriton</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-8 max-w-xl">
            Faqe moderne, të shpejta dhe profesionale — gati brenda 3 ditëve.
            Pa kosto hostimi. Pa komplikime.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-wa hover:bg-green-wa-dark text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-green-wa/20">
              <MessageCircle size={20} /> Na kontaktoni në WhatsApp
            </a>
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3.5 rounded-xl transition-all">
              Shiko çmimet <ChevronDown size={18} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-5 mt-10 text-sm text-slate-500">
            <span className="flex items-center gap-1.5"><Clock size={14} /> 2-3 ditë dërgesë</span>
            <span className="flex items-center gap-1.5"><Shield size={14} /> Hostim falas</span>
            <span className="flex items-center gap-1.5"><Smartphone size={14} /> 100% responsive</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Problems ───
function Problems() {
  const items = [
    { icon: Search, title: 'Nuk ju gjejnë në Google', desc: 'Klientët ju kërkojnë në Google dhe nuk ju gjejnë. Pa faqe interneti, biznesi juaj nuk ekziston online.' },
    { icon: TrendingUp, title: 'Konkurrenca ju kalon', desc: 'Konkurrenca ka faqe interneti profesionale — ju ende jo. Klientët zgjedhin atë që duket më serioz.' },
    { icon: Smartphone, title: 'Instagram nuk mjafton', desc: 'Faqja në Instagram nuk mjafton më. Klientët duan informacion të shpejtë — menu, orare, çmime, lokacion.' },
    { icon: Users, title: 'Klientët e huaj humbasin', desc: 'Turistët dhe klientët e huaj nuk dinë si t\'ju kontaktojnë. Një faqe dygjuhëshe zgjidh këtë problem.' },
  ];

  return (
    <section className="py-20 md:py-28 bg-navy-800/50">
      <div className="max-w-6xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Biznesi yt ka nevojë për faqe interneti</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center max-w-2xl mx-auto mb-12">Në 2026, bizneset pa prezencë online humbasin klientë çdo ditë.</p></S>
        <div className="grid md:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <S key={i} delay={i * 0.1}>
              <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-blue/20 transition-colors">
                <div className="w-10 h-10 bg-blue/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ───
function Portfolio() {
  const projects = [
    {
      title: "Bora's Wood Shop",
      desc: 'Dyqan lodërash druri — faqe landing me katalog produktesh, video dhe formular porosie.',
      tag: 'Dyqan',
      url: 'https://boras-wood-shop.pages.dev',
      gradient: 'from-amber-900/40 to-orange-900/40',
    },
    {
      title: 'Kafe OpenClaw',
      desc: 'Kafe në Tiranë — menu, galeri, recensione dhe harta me lokacion.',
      tag: 'Restorant / Kafe',
      url: 'https://kafe-openclaw.pages.dev',
      gradient: 'from-stone-800/60 to-amber-900/40',
    },
    {
      title: 'Gentonela Buzo',
      desc: 'Portofol artisti — galeri pikturash, biografi, testimoniale dhe kontakt.',
      tag: 'Portofol',
      url: 'https://gentonela-buzo.pages.dev',
      gradient: 'from-yellow-900/30 to-stone-900/50',
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Punë të mëparshme</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center max-w-xl mx-auto mb-12">Faqe reale, të publikuara dhe funksionale — jo thjesht mockup.</p></S>
        <div className="grid md:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <S key={i} delay={i * 0.1}>
              <a href={p.url} target="_blank" rel="noopener noreferrer"
                className="group block bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden hover:border-blue/20 transition-all hover:translate-y-[-2px]">
                <div className={`h-48 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative`}>
                  <span className="text-white/30 text-sm font-medium">{p.url.replace('https://', '')}</span>
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={14} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs text-blue font-medium bg-blue/10 px-2.5 py-1 rounded-full">{p.tag}</span>
                  <h3 className="text-lg font-semibold mt-3 mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </a>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services ───
function Services() {
  const items = [
    { icon: Globe, title: 'Faqe Landing', desc: 'Faqe njëfaqëshe elegante që prezanton biznesin tuaj — perfekte për restorante, sallone dhe klinika.' },
    { icon: Building, title: 'Faqe Biznesi', desc: 'Faqe me shumë seksione — rreth nesh, shërbime, galeri, kontakt. E plotë dhe profesionale.' },
    { icon: ShoppingCart, title: 'Dyqan Online', desc: 'Shisni produktet tuaja online me katalog, shportë dhe sistem porosie.' },
    { icon: Code, title: 'Aplikacione Web', desc: 'Aplikacione të personalizuara me panel administrimi, databazë dhe funksionalitet të avancuar.' },
    { icon: Search, title: 'SEO & Google', desc: 'Optimizim për motorët e kërkimit dhe konfigurim i Google Business për tu gjetur lehtë.' },
    { icon: Wrench, title: 'Mirëmbajtje', desc: 'Ndryshime, përditësime dhe suport teknik çdo muaj. Ju fokusoheni tek biznesi.' },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-navy-800/50">
      <div className="max-w-6xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Çfarë ofrojmë</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center max-w-xl mx-auto mb-12">Gjithçka që biznesi juaj ka nevojë për prezencë online profesionale.</p></S>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <S key={i} delay={i * 0.08}>
              <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-blue/20 transition-colors">
                <div className="w-10 h-10 bg-blue/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-blue" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───
function Pricing() {
  const tiers = [
    {
      name: 'Bazë',
      price: '150',
      desc: 'Perfekte për biznese të vogla që duan prezencë online.',
      features: [
        'Faqe njëfaqëshe (landing page)',
        'Dizajn modern dhe responsive',
        'Formular kontakti',
        'Harta Google Maps',
        'Link WhatsApp',
        'Gati brenda 2-3 ditëve',
      ],
      popular: false,
    },
    {
      name: 'Profesionale',
      price: '300',
      desc: 'Për biznese që duan faqe të plotë dhe profesionale.',
      features: [
        '4-6 faqe të ndara',
        'Dygjuhësh (Shqip + Anglisht)',
        'SEO bazë (meta tags, sitemap)',
        'Integrim me rrjetet sociale',
        'Galeri fotografish',
        'Gati brenda 5-7 ditëve',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '500+',
      desc: 'Aplikacion i plotë me funksionalitet të avancuar.',
      features: [
        'Aplikacion i plotë web',
        'Panel administrimi',
        'Databazë dhe backend',
        'Sistem rezervimesh ose porosish',
        'Funksionalitet i personalizuar',
        'Gati brenda 2-4 javëve',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Çmimet</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center max-w-xl mx-auto mb-12">Çmime transparente, pa surpriza. Hostimi është gjithmonë FALAS.</p></S>
        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <S key={i} delay={i * 0.1}>
              <div className={`relative rounded-2xl p-6 border transition-colors ${
                tier.popular
                  ? 'bg-blue/5 border-blue/30 shadow-lg shadow-blue/5'
                  : 'bg-white/[0.03] border-white/5 hover:border-white/10'
              }`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Më i popullarizuar
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{tier.desc}</p>
                <div className="mb-5">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-slate-400 text-lg ml-1">€</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle size={16} className="text-blue mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-sm transition-all ${
                    tier.popular
                      ? 'bg-blue hover:bg-blue-dark text-white'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white'
                  }`}>
                  <MessageCircle size={16} /> Porosit tani
                </a>
              </div>
            </S>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ───
function Process() {
  const steps = [
    { num: '01', icon: MessageCircle, title: 'Na kontaktoni', desc: 'Na tregoni për biznesin tuaj — çfarë bëni, çfarë doni, çfarë ju pëlqen.' },
    { num: '02', icon: Palette, title: 'Dizajni', desc: 'Ne krijojmë dizajnin e faqes sipas nevojave tuaja. Ju shikoni dhe jepni mendim.' },
    { num: '03', icon: FileCheck, title: 'Aprovimi', desc: 'Bëjmë ndryshimet finale sipas sugjerimeve tuaja derisa të jeni plotësisht të kënaqur.' },
    { num: '04', icon: Rocket, title: 'Lansimi', desc: 'Publikojmë faqen tuaj online. Biznesi juaj tani ka prezencë profesionale në internet.' },
  ];

  return (
    <section className="py-20 md:py-28 bg-navy-800/50">
      <div className="max-w-6xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Si funksionon?</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center max-w-xl mx-auto mb-12">Procesi është i thjeshtë dhe i shpejtë. Nga ideja tek faqja live brenda ditëve.</p></S>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <S key={i} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-5xl font-bold text-white/5 mb-3">{s.num}</div>
                <div className="w-12 h-12 bg-blue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <s.icon size={22} className="text-blue" />
                </div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </S>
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
    { q: 'Sa kushton hostimi?', a: 'Hostimi është FALAS. Faqja juaj hostohet në servera Cloudflare pa kosto mujore. Paguani vetëm domainën (~15€/vit).' },
    { q: 'Sa kohë duhet për të bërë faqen?', a: 'Faqe landing: 2-3 ditë pune. Faqe biznesi me shumë faqe: 5-7 ditë. Aplikacion i plotë web: 2-4 javë.' },
    { q: 'A mund ta ndryshoj vetë përmbajtjen?', a: 'Po, ju mësojmë si ta bëni vetë, ose e bëjmë ne me paketën e mirëmbajtjes (30€/muaj).' },
    { q: 'A duhet domain .al?', a: 'Rekomandojmë domain .al (~15€/vit) por mund të përdorni edhe .com. Ju ndihmojmë me regjistrimin dhe konfigurimin.' },
    { q: 'Si paguaj?', a: '50% paradhënie para fillimit, 50% pas lansimit të faqes. Pranojmë transfer bankar ose cash.' },
    { q: 'A përfshihet logo dhe fotografi?', a: 'Dizajni i logos është shërbim shtesë (+50-100€). Për fotografi, rekomandojmë një fotograf profesional ose përdorim foto tuajat.' },
  ];

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5">
        <S><h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Pyetje të shpeshta</h2></S>
        <S delay={0.1}><p className="text-slate-400 text-center mb-12">Gjithçka që doni të dini para se të filloni.</p></S>
        <div className="space-y-3">
          {items.map((item, i) => (
            <S key={i} delay={i * 0.05}>
              <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-medium text-sm pr-4">{item.q}</span>
                  {openIdx === i ? <ChevronUp size={18} className="text-slate-400 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm text-slate-400 leading-relaxed">{item.a}</p>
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

// ─── CTA ───
function CTA() {
  return (
    <section className="py-20 md:py-28 bg-navy-800/50">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <S>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Gati për të filluar?</h2>
          <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
            Na kontaktoni sot dhe brenda 3 ditëve biznesi juaj do të ketë faqe interneti profesionale.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-wa hover:bg-green-wa-dark text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-green-wa/20 text-lg">
              <MessageCircle size={22} /> WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`}
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-8 py-4 rounded-xl transition-all text-lg">
              <Mail size={22} /> Email
            </a>
          </div>
        </S>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} WebFaqe. Të gjitha të drejtat e rezervuara.
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors flex items-center gap-1.5">
            <Mail size={14} /> {EMAIL}
          </a>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-green-wa transition-colors flex items-center gap-1.5">
            <MessageCircle size={14} /> WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating WhatsApp Button ───
function FloatingWA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-5 right-5 z-40 w-14 h-14 bg-green-wa hover:bg-green-wa-dark rounded-full flex items-center justify-center shadow-lg shadow-green-wa/30 transition-colors"
        >
          <MessageCircle size={26} className="text-white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── Back to Top ───
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const h = () => setVisible(window.scrollY > 800);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-5 left-5 z-40 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ArrowUp size={18} className="text-white" />
        </motion.button>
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
      <Problems />
      <Portfolio />
      <Services />
      <Pricing />
      <Process />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingWA />
      <BackToTop />
    </>
  );
}
