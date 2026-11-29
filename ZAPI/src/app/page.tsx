"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, FileText, Megaphone, Menu, MessageSquareText, X, Zap } from "lucide-react";

const services = [
  { no: "01", icon: Megaphone, title: "Meta Ads & marketing", lead: "Oslovte tých správnych ľudí.", description: "Pripravíme reklamné kampane na Facebooku a Instagrame, kreatívy a texty. Výsledky pravidelne vyhodnocujeme a kampane optimalizujeme.", items: ["Stratégia a nastavenie kampaní", "Reklamné videá a vizuály", "Optimalizácia a pravidelné reporty"], visual: "campaign" },
  { no: "02", icon: MessageSquareText, title: "Automatizácia dopytov", lead: "Každý dopyt má svoju hodnotu.", description: "Prepojíme web, reklamy a e-mail, aby sa nové dopyty dostali k správnym ľuďom a zákazníci nemuseli čakať na prvú odpoveď.", items: ["Automatické potvrdenie dopytu", "Notifikácie a evidencia kontaktov", "Pripomienky a rezervácie termínov"], visual: "leads" },
  { no: "03", icon: FileText, title: "Automatizácia faktúr", lead: "Menej administratívy, viac času.", description: "Prepojíme vaše existujúce nástroje a fakturačný systém. Faktúry sa môžu vystaviť a odoslať automaticky po splnení dohodnutých podmienok.", items: ["Vystavenie a odoslanie faktúr", "Kontrola splatnosti a úhrad", "Pripomienky nezaplatených faktúr"], visual: "invoice" },
];

const plans = [
  { name: "Start", price: "299", description: "Pre firmy, ktoré chcú začať s výkonným marketingom.", items: ["Správa Meta Ads", "Nastavenie a optimalizácia kampaní", "Mesačný report"] },
  { name: "Growth", price: "599", description: "Marketing a rýchlejšie spracovanie nových dopytov.", items: ["Všetko z balíka Start", "Reklamné kreatívy", "Automatizácia dopytov", "Automatické odpovede a notifikácie"], featured: true },
  { name: "Scale", price: "999", description: "Marketing a automatizácie v jednom riešení.", items: ["Všetko z balíka Growth", "Automatizácia faktúr", "Rozšírená marketingová podpora", "Prioritná podpora"] },
];

const steps = [
  ["Spoznáme vašu firmu", "Spoločne si prejdeme vaše ciele, aktuálny marketing a procesy."],
  ["Navrhneme riešenie", "Dohodneme rozsah služieb, vhodné nástroje a rozpočet."],
  ["Spustíme a optimalizujeme", "Nastavíme kampane či automatizácie, otestujeme ich a priebežne vylepšujeme."],
];

const faqs = [
  ["Je reklamný rozpočet súčasťou balíka?", "Nie. Reklamný rozpočet platíte samostatne, ideálne priamo zo svojho reklamného účtu. Dohodneme ho podľa vašich cieľov."],
  ["Môžem si objednať iba jednu službu?", "Áno. Ak potrebujete len reklamy, automatizáciu dopytov alebo faktúr, pripravíme individuálnu ponuku."],
  ["Potrebujem meniť svoje súčasné nástroje?", "Nie nevyhnutne. Najskôr zistíme, aké nástroje používate, a overíme dostupné prepojenia."],
  ["Poskytuje ZAPI aj účtovníctvo?", "Nie. Pomáhame automatizovať fakturačné úlohy, nie viesť účtovníctvo ani poskytovať daňové poradenstvo."],
];

function Logo() {
  return <a className="logo" href="#uvod" aria-label="ZAPI – domov"><span className="logo-mark"><Zap size={21} fill="currentColor" strokeWidth={1.4}/></span><span>zapi<span className="logo-dot">.</span></span></a>;
}

function ServiceVisual({type}: {type: string}) {
  if (type === "campaign") return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>CAMPAIGN OVERVIEW</span><ArrowUpRight size={15}/></div><div className="mini-chart"><svg viewBox="0 0 260 70" preserveAspectRatio="none"><path d="M0 63 Q20 58 38 47 T78 52 T120 30 T160 35 T205 15 T260 5 V70 H0Z" fill="#bca7ff" opacity=".13"/><path d="M0 63 Q20 58 38 47 T78 52 T120 30 T160 35 T205 15 T260 5" fill="none" stroke="#c5b2ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div><div className="mini-foot"><span>Dosah</span><span>Konverzie</span><span>Výsledky</span></div></div>;
  if (type === "leads") return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>LEAD WORKFLOW</span><span className="tiny-dot"/></div><div className="mini-flow"><span><MessageSquareText size={22}/><small>Dopyt</small></span><i/><span className="flow-zap"><Zap size={22} fill="currentColor"/><small>ZAPI</small></span><i/><span><Check size={22}/><small>Odpoveď</small></span></div></div>;
  return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>INVOICE WORKFLOW</span><span className="tiny-dot"/></div><div className="invoice-demo"><span className="invoice-icon"><FileText size={25}/></span><div><strong>Faktúra</strong><small>Pripravená na odoslanie</small></div><CircleCheck size={21} className="mint"/></div><div className="mini-foot"><span>Vytvorenie</span><span>Odoslanie</span><span>Úhrada</span></div></div>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState("Individuálna ponuka");
  const [submitted, setSubmitted] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const boltRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const main = mainRef.current, bolt = boltRef.current, svg = svgRef.current, base = baseRef.current, path = pathRef.current;
    if (!main || !bolt || !svg || !base || !path) return;
    let frame = 0, length = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      if (!path) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, window.scrollY / max));
      path.style.strokeDashoffset = String(length * (1 - progress));
    }
    function measure() {
      if (!main || !bolt || !svg || !base || !path) return;
      const m = main.getBoundingClientRect(), b = bolt.getBoundingClientRect();
      const w = main.clientWidth, h = main.scrollHeight;
      const x = b.left - m.left + b.width / 2, y = b.bottom - m.top;
      const rail = w - Math.max(8, Math.min(27, (w - 1160) / 4));
      const turn = y + 76;
      const d = "M " + x + " " + y + " C " + x + " " + (y + 60) + " " + (rail - 60) + " " + turn + " " + (rail - 28) + " " + turn + " Q " + rail + " " + turn + " " + rail + " " + (turn + 28) + " L " + rail + " " + Math.max(turn + 28, h - 30);
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      base.setAttribute("d", d);
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = length + " " + length;
      draw();
    }
    function scroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; draw(); });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    observer.observe(bolt);
    measure();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", draw);
    return () => { observer.disconnect(); window.removeEventListener("scroll", scroll); window.removeEventListener("resize", measure); motion.removeEventListener("change", draw); if (frame) window.cancelAnimationFrame(frame); };
  }, []);

  function choosePlan(name: string) {
    setSelected(name);
    setSubmitted(false);
  }

  return (
    <>
      <header className="header">
        <nav className="container nav" aria-label="Hlavná navigácia">
          <Logo/>
          <button type="button" className="menu-toggle" aria-expanded={menu} aria-controls="navigation-links" aria-label={menu ? "Zatvoriť menu" : "Otvoriť menu"} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
          <div id="navigation-links" className={"nav-links" + (menu ? " open" : "")}>
            <a onClick={() => setMenu(false)} href="#sluzby">Služby</a><a onClick={() => setMenu(false)} href="#proces">Ako pracujeme</a><a onClick={() => setMenu(false)} href="#cennik">Cenník</a><a onClick={() => setMenu(false)} href="#faq">FAQ</a>
          </div>
          <a className="button nav-cta" href="#kontakt" onClick={() => setMenu(false)}>Kontakt <ArrowUpRight size={17}/></a>
        </nav>
      </header>
      <main ref={mainRef} id="uvod">
        <svg className="scroll-trace" ref={svgRef} aria-hidden="true" preserveAspectRatio="none"><defs><filter id="trace-glow"><feGaussianBlur stdDeviation="2.8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path ref={baseRef} fill="none" stroke="#a78bfa" strokeOpacity=".10" strokeWidth="1"/><path ref={pathRef} fill="none" stroke="#c4adff" strokeWidth="2" strokeLinecap="round" filter="url(#trace-glow)"/></svg>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy"><span className="eyebrow"><span className="signal"/> MARKETING &amp; AUTOMATIZÁCIE</span><h1>Viac zákazníkov.<br/><span>Menej rutiny.</span></h1><p className="hero-lead">Pomáhame firmám rásť prostredníctvom reklám, kvalitného marketingu a automatizácií, ktoré šetria čas. Jednoducho, efektívne a na mieru.</p><div className="actions"><a className="button primary" href="#kontakt">Začnime spolu <ArrowUpRight size={19}/></a><a className="button secondary" href="#sluzby">Preskúmať služby <ArrowDown size={17}/></a></div><div className="hero-note"><Check size={16}/> Stratégia, realizácia a optimalizácia na jednom mieste.</div></div>
            <div className="hero-art" aria-label="Ilustrácia prepojenia marketingu a automatizácií"><div className="art-grid"/><div className="art-halo"/><div className="ring ring-one"/><div className="ring ring-two"/><svg className="art-wires" viewBox="0 0 500 440" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#b49afc" strokeOpacity=".5" strokeWidth="1.4"><path d="M84 90 H148 Q173 90 173 115 V160 Q173 185 198 185 H250"/><path d="M400 126 H340 Q320 126 320 150 V220 H250"/><path d="M95 340 H155 Q185 340 185 310 V280 Q185 250 215 250 H250"/><path d="M401 345 H348 Q320 345 320 320 V250 H250"/></g><g fill="#d9c9ff"><circle cx="148" cy="90" r="3"/><circle cx="340" cy="126" r="3"/><circle cx="155" cy="340" r="3"/><circle cx="348" cy="345" r="3"/></g></svg><div className="bolt-core" ref={boltRef}><Zap size={90} strokeWidth={1.35} fill="currentColor"/></div><div className="art-label label-ads"><Megaphone size={19}/><span>Meta Ads<small>MARKETING</small></span></div><div className="art-label label-leads"><MessageSquareText size={19}/><span>Dopyty<small>AUTOMATIZÁCIA</small></span></div><div className="art-label label-invoice"><FileText size={19}/><span>Faktúry<small>AUTOMATIZÁCIA</small></span></div><div className="art-label label-growth"><ArrowUpRight size={19}/><span>Rast<small>VAŠE PODNIKANIE</small></span></div><div className="art-caption"><span className="tiny-dot"/> PREPOJENÉ DO JEDNÉHO RIEŠENIA</div></div>
          </div>
          <div className="container hero-bottom"><span>01 — ZAPI</span><a href="#sluzby">POSUŇTE SA NIŽŠIE <ArrowDown size={13}/></a><span>BUILT FOR GROWTH</span></div>
        </section>
        <section className="section" id="sluzby"><div className="container"><div className="section-heading"><div><span className="eyebrow">01 / NAŠE SLUŽBY</span><h2>Tri služby.<br/><span>Jeden smer.</span></h2></div><p>Získavajte nových zákazníkov a zjednodušte procesy, ktoré vám každý deň zaberajú čas.</p></div><div className="services-grid">{services.map(s => <article className="service-card" key={s.no}><div className="card-top"><span className="service-icon"><s.icon size={23}/></span><span>{s.no} / ZAPI</span></div><ServiceVisual type={s.visual}/><h3>{s.title}</h3><p className="service-lead">{s.lead}</p><p>{s.description}</p><ul>{s.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul><a className="inline-link" href="#kontakt" onClick={() => choosePlan(s.title)}>Mám záujem <ArrowUpRight size={17}/></a></article>)}</div><p className="illustration-note">Grafiky zobrazujú príklady fungovania služieb, nie reálne výsledky klientov.</p></div></section>
        <section className="section process-section" id="proces"><div className="container process-grid"><div><span className="eyebrow">02 / SPOLUPRÁCA</span><h2>Od nápadu<br/>k <span>výsledkom.</span></h2><p className="section-copy">Bez zbytočných komplikácií. Najprv pochopíme vaše podnikanie, potom vytvoríme riešenie, ktoré dáva zmysel práve vám.</p><a href="#kontakt" className="inline-link">Poďme sa porozprávať <ArrowRight size={17}/></a></div><div className="steps">{steps.map(([title,desc],i) => <article className="step" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={18}/></article>)}</div></div></section>
        <section className="section" id="cennik"><div className="container"><div className="section-heading"><div><span className="eyebrow">03 / BALÍKY</span><h2>Vyberte si svoj<br/><span>ďalší krok.</span></h2></div><p>Pre menšie firmy aj rastúce podnikanie. Rozsah a konkrétne podmienky potvrdíme pred spoluprácou.</p></div><div className="plans-grid">{plans.map(plan => <article key={plan.name} className={"plan" + (plan.featured ? " featured" : "")}><div className="plan-top"><h3>{plan.name}</h3>{plan.featured && <span>ODPORÚČAME</span>}</div><p>{plan.description}</p><div className="price"><small>od</small> {plan.price}<sup>€</sup><span> / mesiac</span></div><ul>{plan.items.map(item => <li key={item}><Check size={17}/>{item}</li>)}</ul><a className={"button " + (plan.featured ? "primary" : "secondary")} href="#kontakt" onClick={() => choosePlan("ZAPI " + plan.name)}>Vybrať balík <ArrowUpRight size={17}/></a></article>)}</div><p className="pricing-note">Orientačné ceny. Reklamný rozpočet, externé nástroje a prípadné jednorazové implementácie nie sú zahrnuté. Platba sa nespúšťa automaticky.</p></div></section>
        <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="eyebrow">04 / OTÁZKY</span><h2>Dobré vedieť.</h2><p className="section-copy">O spolupráci so ZAPI, marketingu a automatizáciách.</p></div><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div></div></section>
        <section className="section contact-section" id="kontakt"><div className="container contact-panel"><div className="contact-copy"><span className="eyebrow">05 / KONTAKT</span><h2>Poďme tvoriť<br/><span>niečo lepšie.</span></h2><p>Napíšte nám, čo chcete dosiahnuť. Spoločne navrhneme vhodný ďalší krok.</p><div className="contact-symbol" aria-hidden="true"><Zap size={110} fill="currentColor" strokeWidth={1}/></div></div><form className="contact-form" onSubmit={event => {event.preventDefault(); setSubmitted(true);}}><label htmlFor="name">Meno a priezvisko<input id="name" name="name" placeholder="Vaše meno" autoComplete="name" required onChange={() => setSubmitted(false)}/></label><label htmlFor="email">E-mail<input id="email" name="email" type="email" placeholder="vas@email.sk" autoComplete="email" required onChange={() => setSubmitted(false)}/></label><label htmlFor="service">Služba / balík<select id="service" name="service" value={selected} onChange={event => choosePlan(event.target.value)}>{["Individuálna ponuka", ...services.map(s => s.title), ...plans.map(p => "ZAPI " + p.name)].map(item => <option key={item}>{item}</option>)}</select></label><label htmlFor="message">Čo potrebujete?<textarea id="message" name="message" placeholder="Stručne nám opíšte váš projekt…" rows={3} required onChange={() => setSubmitted(false)}/></label><button className="button primary" type="submit">Vyskúšať formulár <ArrowUpRight size={18}/></button><p className="form-note">Testovací formulár. Zatiaľ neodosiela ani neukladá žiadne údaje; používajte iba fiktívne kontakty.</p>{submitted && <p className="form-result" role="status"><CircleCheck size={19}/> Údaje prešli kontrolou. V tejto ukážke sa dopyt neodoslal.</p>}</form></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><Logo/><span>Marketing &amp; automatizácie pre moderné firmy.</span><span>© ZAPI {new Date().getFullYear()}</span></div></footer>
    </>
  );
}
