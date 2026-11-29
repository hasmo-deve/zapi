import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronRight,
  FileText,
  Menu,
  MessageSquareText,
  Network,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "AI Leads",
    description:
      "Každý dopyt na správnom mieste. AI ho zanalyzuje, roztriedi a pripraví odpoveď, aby váš tím mohol reagovať rýchlejšie.",
    tags: ["Triedenie dopytov", "Návrhy odpovedí"],
    color: "violet",
  },
  {
    number: "02",
    icon: FileText,
    title: "AI Invoice",
    description:
      "Zbavte sa ručného prepisovania faktúr. Údaje z dokumentov sa automaticky vyťažia a pripravia na kontrolu.",
    tags: ["OCR a extrakcia", "Kontrola údajov"],
    color: "blue",
  },
  {
    number: "03",
    icon: Network,
    title: "AI Reports",
    description:
      "Premeňte firemné dáta na zrozumiteľný prehľad. Sledujte aktivity, výsledky a výkonnosť automatizácií.",
    tags: ["Prehľady a štatistiky", "Pravidelné reporty"],
    color: "green",
  },
];

const benefits = [
  ["Menej rutiny", "Opakujúce sa úlohy nechajte na automatizácie."],
  ["Rýchlejšie reakcie", "Dôležité informácie sa dostanú k správnym ľuďom."],
  ["Jasný prehľad", "Majte procesy a výsledky na jednom mieste."],
];

function Logo() {
  return (
    <a href="#" className="logo" aria-label="ZAPI – úvod">
      <span className="logo-mark"><Zap size={19} fill="currentColor" /></span>
      <span>ZAPI<span className="logo-dot">.</span></span>
    </a>
  );
}

function Navbar() {
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Logo />
        <div className="nav-links">
          <a href="#sluzby">Služby</a>
          <a href="#ako-to-funguje">Ako to funguje</a>
          <a href="#vyhody">Výhody</a>
        </div>
        <a className="button button-dark nav-cta" href="#kontakt">
          Porozprávajme sa <ArrowUpRight size={16} />
        </a>
        <a className="mobile-menu" href="#sluzby" aria-label="Prejsť na služby"><Menu /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-pulse" /> AI AUTOMATIZÁCIE PRE FIRMY</div>
        <h1>Pracujte <span>inteligentnejšie.</span><br />Nie tvrdšie.</h1>
        <p className="hero-lead">
          Automatizujeme každodenné firemné procesy, aby ste mali viac času na
          zákazníkov, rozhodnutia a rast vášho podnikania.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#kontakt">Objavte ZAPI <ArrowRight size={17} /></a>
          <a className="text-link" href="#sluzby">Preskúmať služby <ArrowDown size={15} /></a>
        </div>
        <div className="hero-note">
          <div className="avatar-stack"><span>✓</span><span>AI</span><span>+</span></div>
          <span>Viac poriadku v procesoch. Menej manuálnej práce.</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Ilustrácia automatizácie firemných procesov">
        <div className="visual-glow" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit-dot dot-a" />
        <div className="orbit-dot dot-b" />
        <div className="orbit-dot dot-c" />
        <div className="automation-card main-card">
          <div className="main-card-top">
            <span className="mini-label">ZAPI AUTOMATION</span>
            <span className="live-pill"><i /> LIVE</span>
          </div>
          <div className="zap-orb"><Zap size={34} fill="currentColor" /></div>
          <h3>Všetko prepojené.</h3>
          <p>Jeden inteligentný systém<br />pre vaše procesy.</p>
          <div className="card-flow"><span /><span /><span /><span /><span /></div>
        </div>
        <div className="automation-card float-card float-top">
          <div className="float-icon purple"><MessageSquareText size={17} /></div>
          <div><strong>Nový dopyt</strong><small>AI Leads · spracované</small></div>
          <span className="check-icon"><Check size={13} /></span>
        </div>
        <div className="automation-card float-card float-bottom">
          <div className="float-icon blue"><FileText size={17} /></div>
          <div><strong>Faktúra načítaná</strong><small>AI Invoice · pripravená</small></div>
          <span className="check-icon"><Check size={13} /></span>
        </div>
        <div className="visual-caption"><Sparkles size={14} /> Automatizácia, ktorá pracuje za vás</div>
      </div>
      <div className="hero-bottom-line"><span>01 / 03</span><span className="line" /><span>INTELIGENTNÉ RIEŠENIA PRE MODERNÉ FIRMY</span></div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="sluzby">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">ČO DOKÁŽEME</div>
            <h2>Tri oblasti. <span>Jeden cieľ.</span></h2>
          </div>
          <p>Prepájame umelú inteligenciu s procesmi, ktoré vaša firma rieši každý deň.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className={`service-card ${service.color}`} key={service.title}>
                <div className="service-card-top"><span>{service.number} / AUTOMATIZÁCIA</span><Icon size={21} /></div>
                <div className="service-icon"><Icon size={24} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-row">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href="#kontakt" className="service-link">Zistiť viac <ArrowUpRight size={16} /></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process-section" id="ako-to-funguje">
      <div className="container process-layout">
        <div>
          <div className="eyebrow">JEDNODUCHO A PREHĽADNE</div>
          <h2>Od manuálnej práce<br />k <span>automatizácii.</span></h2>
          <p className="section-intro">Technológie majú slúžiť ľuďom. Preto navrhujeme riešenia, ktoré zapadnú do vášho fungovania a pomáhajú tímu každý deň.</p>
          <a href="#kontakt" className="button button-dark">Začať rozhovor <ArrowRight size={16} /></a>
        </div>
        <div className="steps">
          <div className="step"><span className="step-no">01</span><div><h3>Spoznáme vaše procesy</h3><p>Zistíme, čo vám zaberá najviac času a kde má automatizácia najväčší zmysel.</p></div><ChevronRight /></div>
          <div className="step"><span className="step-no">02</span><div><h3>Navrhneme riešenie</h3><p>Pripravíme automatizáciu podľa potrieb a nástrojov vašej firmy.</p></div><ChevronRight /></div>
          <div className="step"><span className="step-no">03</span><div><h3>Spustíme a vylepšujeme</h3><p>Riešenie otestujeme, sledujeme a postupne optimalizujeme.</p></div><ChevronRight /></div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section benefits-section" id="vyhody">
      <div className="container">
        <div className="benefits-head">
          <div className="eyebrow">PREČO ZAPI</div>
          <h2>Viac priestoru na to,<br /><span>čo posúva firmu vpred.</span></h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(([title, description], index) => (
            <div className="benefit" key={title}>
              <span className="benefit-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className="trust-strip"><Bot size={19} /><span>AI ako váš pracovný nástroj.</span><span className="trust-divider" /><span>Človek má vždy posledné slovo pri dôležitých rozhodnutiach.</span></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="kontakt">
      <div className="container contact-inner">
        <div>
          <div className="eyebrow eyebrow-light">VYTVORME NIEČO LEPŠIE</div>
          <h2>Pripravení zjednodušiť<br />svoje <span>procesy?</span></h2>
          <p>Povedzte nám, čo by ste chceli vo svojej firme automatizovať. Spoločne nájdeme správne riešenie.</p>
        </div>
        <a className="button button-white" href="mailto:hello@zapi.sk?subject=Z%C3%A1ujem%20o%20ZAPI">Kontaktovať ZAPI <ArrowUpRight size={17} /></a>
        <div className="contact-decoration"><Workflow size={170} strokeWidth={0.65} /></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <span>Inteligentnejšie procesy. Viac priestoru na rast.</span>
        <span>© {new Date().getFullYear()} ZAPI. Všetky práva vyhradené.</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
