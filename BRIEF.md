# WebFaqe — Freelance Web Dev Services Page

## What This Is
A single-page Albanian-language freelance web development services site. Targeting small businesses in Albania (restaurants, salons, clinics, hotels, shops) who need affordable, modern websites.

## Owner Info
- Name: Ulger Boja
- WhatsApp: +355 69 XXX XXXX (use placeholder)
- Email: ulger.boja@outlook.com
- Portfolio examples: boras-wood-shop.pages.dev, kafe-openclaw.pages.dev, gentonela-buzo.pages.dev

## Design Requirements
- **Language**: Albanian (primary). No English toggle needed.
- **Mobile-first**: Clients will see this on their phones
- **Color palette**: Deep navy (#0f172a) background, electric blue (#3b82f6) primary accent, white text, subtle gradients
- **Font**: DM Sans from Google Fonts
- **Style**: Modern, clean, professional but approachable. Not corporate. Think freelancer, not agency.
- **Icons**: Lucide React only, no emojis
- **Animations**: Framer Motion scroll-reveal, subtle

## Tech Stack
- React 19 + Vite + Tailwind CSS v4 (@tailwindcss/vite plugin)
- lucide-react for icons
- framer-motion for animations
- Single page, no router needed
- Tailwind v4 setup: in vite.config.js use `import tailwindcss from '@tailwindcss/vite'` and add to plugins. In index.css use `@import "tailwindcss";` then custom theme with `@theme { }` block.

## Sections (in order)

### 1. Hero
- Big headline: "Faqja e internetit që biznesi yt meriton" (The website your business deserves)
- Subtext: "Faqe moderne, të shpejta dhe profesionale — gati brenda 3 ditëve. Nga 150€."
- CTA button: WhatsApp link (green, prominent) — "Na kontaktoni në WhatsApp"
- Secondary CTA: smooth scroll to pricing — "Shiko çmimet"
- Background: subtle gradient or pattern, not an image

### 2. Problem/Pain Section
- Title: "Biznesi yt ka nevojë për faqe interneti"
- 3-4 cards showing problems:
  - "Klientët ju kërkojnë në Google dhe nuk ju gjejnë" (Customers search Google and can't find you)
  - "Konkurrenca ka faqe interneti — ju jo" (Competition has a website — you don't)  
  - "Faqja në Instagram nuk mjafton më" (Instagram page isn't enough anymore)
  - "Klientët e huaj nuk dinë si t'ju kontaktojnë" (Foreign customers don't know how to contact you)

### 3. Portfolio / Case Studies
- Title: "Punë të mëparshme" (Previous work)
- 3 cards with screenshots (use actual screenshots from these live sites):
  - Bora's Wood Shop (boras-wood-shop.pages.dev) — "Dyqan lodërash druri"
  - Kafe OpenClaw (kafe-openclaw.pages.dev) — "Kafe në Tiranë"  
  - Gentonela Buzo (gentonela-buzo.pages.dev) — "Portofol artisti"
- Each card: screenshot image, title, category tag, "Shiko live →" link
- For screenshots, use placeholder div with gradient background and the site name (we'll add real screenshots later)

### 4. Services
- Title: "Çfarë ofrojmë" (What we offer)
- Service cards with Lucide icons:
  - Faqe Landing (Landing Pages) — Globe icon
  - Faqe Biznesi (Business Sites) — Building icon
  - E-Commerce / Dyqan Online — ShoppingCart icon
  - Aplikacione Web (Web Apps) — Code icon
  - SEO & Google Business — Search icon
  - Mirëmbajtje Mujore (Monthly Maintenance) — Wrench icon

### 5. Pricing
- Title: "Çmimet" (Prices)
- 3 tier cards:
  
  **Bazë — 150€**
  - Faqe njëfaqëshe (landing page)
  - Dizajn modern dhe responsive
  - Formular kontakti
  - Harta Google Maps
  - Link WhatsApp
  - Gati brenda 2-3 ditëve
  
  **Profesionale — 300€** (highlighted/recommended)
  - 4-6 faqe (Home, Rreth Nesh, Shërbime, Galeri, Kontakt)
  - Dygjuhësh (Shqip + Anglisht)
  - SEO bazë
  - Integrim me rrjetet sociale
  - Gati brenda 5-7 ditëve
  
  **Premium — 500€+**
  - Aplikacion i plotë web
  - Panel administrimi
  - Databazë dhe backend
  - Sistem rezervimesh ose porosish
  - Funksionalitet i personalizuar
  - Gati brenda 2-4 javëve

  Each tier has a WhatsApp CTA button

### 6. How It Works
- Title: "Si funksionon?" (How does it work?)
- 4 steps with numbers:
  1. "Na kontaktoni" — Tell us about your business
  2. "Dizajni" — We create the design
  3. "Aprovimi" — You review and approve
  4. "Lansimi" — We publish your site

### 7. FAQ
- Title: "Pyetje të shpeshta"
- Expandable accordion items:
  - "Sa kushton hostimi?" → "Hostimi është FALAS. Faqja juaj hostohet në servera Cloudflare pa kosto mujore. Paguani vetëm domainën (~15€/vit)."
  - "Sa kohë duhet?" → "Faqe landing: 2-3 ditë. Faqe biznesi: 5-7 ditë. Aplikacion: 2-4 javë."
  - "A mund ta ndryshoj vetë përmbajtjen?" → "Po, ju mësojmë si ta bëni, ose e bëjmë ne me paketën e mirëmbajtjes (30€/muaj)."
  - "A duhet domain .al?" → "Rekomandojmë domain .al (~15€/vit) por mund të përdorni edhe .com. Ju ndihmojmë me regjistrimin."
  - "Si paguaj?" → "50% paradhënie, 50% pas lansimit. Transfer bankar ose cash."

### 8. Footer / Contact
- WhatsApp button (big, green, prominent)
- Email: ulger.boja@outlook.com
- Simple footer with copyright
- "Bërë me dashuri në Tiranë 🇦🇱" (but use a flag icon not emoji)

## Important Notes
- NO emojis anywhere in the code — use Lucide icons or SVG instead
- All text in Albanian
- WhatsApp link format: https://wa.me/355XXXXXXXXX (use placeholder number)
- Make the WhatsApp button sticky/floating on mobile (bottom right)
- Screenshots for portfolio: use colored gradient placeholder divs for now with site names
- The whole page should feel fast, modern, and trustworthy
- Include smooth scroll behavior
- Add a floating "back to top" button

## File Structure
- src/App.jsx — main single-page component with all sections
- src/index.css — Tailwind v4 imports + custom theme
- vite.config.js — Vite config with Tailwind plugin
- index.html — base HTML with DM Sans font link
