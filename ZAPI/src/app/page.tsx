"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, ChevronDown, CircleCheck, FileText, Mail, Megaphone, Menu, MessageSquareText, Send, X, Zap } from "lucide-react";

const services = [
  {
    title: "Marketing", icon: Megaphone, label: "Získavanie zákazníkov",
    headline: "Oslovte ľudí, ktorí hľadajú vaše služby.",
    description: "Navrhneme a spravujeme reklamné kampane na Facebooku a Instagrame. Pripravíme kreatívy, nastavíme cielenie a na základe dát priebežne hľadáme efektívnejšie riešenia.",
    problem: "Investujete do reklamy, ale neviete, čo vám prináša nové obchodné príležitosti?",
    items: ["Stratégia a správa Meta Ads", "Reklamné videá, grafika a texty", "Testovanie kampaní a prehľadné reporty"],
    benefit: "Lepší prehľad o reklamnom rozpočte, dopytoch a výkonnosti kampaní.",
    scenario: "Stavebná firma",
    example: "Firma chce získať viac zákaziek na rekonštrukcie. Pripravíme reklamu pre relevantné publikum a formulár pre záujemcov o cenovú ponuku.",
    outcome: "Firma môže získavať nové kontakty a sledovať, ktoré reklamy prinášajú dopyty."
  },
  {
    title: "Automatizácia dopytov", icon: MessageSquareText, label: "Rýchlejšia komunikácia",
    headline: "Nenechajte svoje dopyty bez odpovede.",
    description: "Prepojíme formuláre, reklamné kampane a e-mail s vašou evidenciou. Nové dopyty sa automaticky zaznamenajú a váš tím dostane informácie potrebné na ďalšiu komunikáciu.",
    problem: "Správy prichádzajú z rôznych miest a pri množstve práce sa ľahko prehliadnu?",
    items: ["Zber a evidencia nových dopytov", "Automatické potvrdenia a upozornenia", "Pripomienky a prepojenie s kalendárom"],
    benefit: "Rýchlejšie reakcie, menej prehliadnutých správ a prehľadná evidencia kontaktov.",
    scenario: "Montážna firma",
    example: "Zákazník večer odošle dopyt na montáž okien. Systém mu potvrdí prijatie, zapíše kontakt do evidencie a upozorní zodpovednú osobu.",
    outcome: "Ráno má tím všetky informácie pripravené na vybavenie dopytu."
  },
  {
    title: "Automatizácia faktúr", icon: FileText, label: "Menej administratívy",
    headline: "Zjednodušte prácu s faktúrami.",
    description: "Navrhneme prepojenie vašich dokumentov, objednávok a fakturačného nástroja. Automatizujeme opakujúce sa kroky pri evidencii, príprave dokladov a sledovaní splatností.",
    problem: "Prepisujete údaje z dokladov, odosielate faktúry a kontrolujete platby ručne?",
    items: ["Extrakcia údajov a evidencia dokladov", "Príprava a odoslanie faktúr po schválení", "Upozornenia na splatnosť a neuhradené doklady"],
    benefit: "Menej prepisovania, lepšia organizácia dokumentov a priestor na kontrolu správnosti.",
    scenario: "Servisná firma",
    example: "Po dokončení zákazky sa údaje prenesú do fakturačného systému. Zodpovedná osoba skontroluje návrh a po schválení sa faktúra odošle.",
    outcome: "Firma má doklady pripravené na kontrolu a prehľad o splatnostiach."
  },
];

const plans = [
  {name:"Start", price:"299", description:"Pre firmy, ktoré chcú začať s online marketingom.", items:["Stratégia a správa Meta Ads", "Nastavenie a optimalizácia kampaní", "Mesačný report"]},
  {name:"Growth", price:"599", description:"Pre firmy, ktoré chcú prepojiť reklamu a prichádzajúce dopyty.", items:["Všetko z balíka Start", "Reklamné kreatívy", "Automatizácia dopytov", "Potvrdenia a notifikácie"], featured:true},
  {name:"Scale", price:"999", description:"Pre firmy, ktoré chcú riešiť marketing aj administratívu.", items:["Všetko z balíka Growth", "Automatizácia faktúr", "Rozšírená marketingová podpora", "Prioritná podpora"]},
];

const faqs = [
  ["Môžem si objednať iba jednu službu?", "Áno. Marketing, automatizáciu dopytov aj faktúr vieme riešiť samostatne. Rozsah prispôsobíme vašim potrebám."],
  ["Je reklamný rozpočet v cene?", "Nie. Reklamný rozpočet hradíte samostatne, ideálne priamo zo svojho reklamného účtu. Dohodneme ho podľa vašich cieľov."],
  ["Musím meniť svoje súčasné nástroje?", "Nie nevyhnutne. Najprv overíme nástroje, ktoré už používate, a možnosti ich bezpečného prepojenia."],
  ["Garantujete konkrétny počet zákazníkov?", "Nie. Výsledky ovplyvňuje dopyt, ponuka, rozpočet aj obchodný proces. Kampane vyhodnocujeme a optimalizujeme podľa dostupných dát."],
  ["Nahradí automatizácia faktúr účtovníka?", "Nie. Automatizácia pomáha s opakujúcimi sa krokmi a prípravou údajov. Správnosť dokladov a účtovné spracovanie zostávajú v rukách zodpovednej osoby."],
];

function Logo() {
  return <a className="logo" href="#uvod" aria-label="Zapi – domov"><span className="logo-icon"><Zap size={28} fill="currentColor" strokeWidth={1.6}/></span>zapi<span className="logo-period">.</span></a>;
}

function ServiceVisual({index}: {index:number}) {
  if(index === 0) return <div className="preview marketing-preview" aria-label="Ilustračný prehľad kampane">
    <div className="preview-head"><span><BarChart3 size={15}/> Prehľad kampane</span><span className="preview-tag">Ukážka</span></div>
    <div className="chart-area"><div className="chart-grid"/><div className="bars">{[38,53,45,63,56,78,68,91,77,100].map((h,i)=><span key={i} style={{height:h+"%"}}/>)}</div></div>
    <div className="preview-bottom"><span>Dosah</span><span>Dopyty</span><span>Cena za výsledok</span></div>
  </div>;
  if(index === 1) return <div className="preview">
    <div className="preview-head"><span><MessageSquareText size={15}/> Spracovanie dopytu</span><span className="preview-tag">Ukážka</span></div>
    <div className="flow-items"><div><MessageSquareText size={24}/><span>Nový kontakt</span></div><i/><div><Zap size={25} fill="currentColor"/><span>Automatizácia</span></div><i/><div><Mail size={24}/><span>Potvrdenie</span></div></div>
    <div className="preview-status"><CircleCheck size={17}/> Dopyt pripravený na vybavenie</div>
  </div>;
  return <div className="preview">
    <div className="preview-head"><span><FileText size={15}/> Spracovanie dokladu</span><span className="preview-tag">Ukážka</span></div>
    <div className="document-preview"><FileText size={36}/><div><strong>Nová faktúra</strong><span>Údaje pripravené na kontrolu</span></div><span className="document-check"><Check size={20}/></span></div>
    <div className="preview-bottom"><span>Načítanie</span><span>Kontrola</span><span>Evidencia</span></div>
  </div>;
}

export default function Home() {
  const [menu,setMenu] = useState(false);
  const [demo,setDemo] = useState(0);
  const [selected,setSelected] = useState("Individuálna ponuka");
  const [submitted,setSubmitted] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const boltRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  useEffect(()=>{
    const main=mainRef.current, bolt=boltRef.current, path=pathRef.current, svg=svgRef.current, base=baseRef.current;
    if(!main||!bolt||!path||!svg||!base)return;
    let length=0, frame=0, start=0, milestones:{scroll:number;distance:number}[]=[];
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw=()=>{
      const y=window.scrollY;
      let distance=motion.matches?length:0;
      if(!motion.matches) for(let i=1;i<milestones.length;i++){
        const a=milestones[i-1], b=milestones[i];
        if(y>=b.scroll){distance=b.distance;continue;}
        distance=a.distance+(b.distance-a.distance)*Math.max(0,Math.min(1,(y-a.scroll)/Math.max(1,b.scroll-a.scroll)));break;
      }
      path.style.strokeDashoffset=String(Math.max(0,length-distance));
    };
    const measure=()=>{
      if(main.clientWidth<900)return;
      const m=main.getBoundingClientRect(), b=bolt.getBoundingClientRect(), w=main.clientWidth, h=main.scrollHeight;
      start=m.top+window.scrollY;
      const max=Math.max(2,document.documentElement.scrollHeight-window.innerHeight);
      const x=b.left-m.left+b.width/2, y=b.bottom-m.top, right=w-24;
      const hero=main.querySelector(".hero")!.getBoundingClientRect();
      const turnY=hero.bottom-m.top-26;
      const elbow=y+42;
      let d="M "+x+" "+y+" L "+x+" "+(elbow-14)+" Q "+x+" "+elbow+" "+(x+14)+" "+elbow+" L "+(right-16)+" "+elbow+" Q "+right+" "+elbow+" "+right+" "+(elbow+16)+" L "+right+" "+turnY;
      milestones=[{scroll:0,distance:0}];
      const stop=(at:number)=>{
        path.setAttribute("d",d);
        const scroll=Math.max(milestones[milestones.length-1].scroll+1,start+at-window.innerHeight*.75);
        if(scroll<max)milestones.push({scroll,distance:path.getTotalLength()});
      };
      stop(turnY);
      main.querySelectorAll<HTMLElement>("#sluzby, #ukazky, #proces, #cennik, #faq").forEach(section=>{
        const bottom=section.getBoundingClientRect().bottom-m.top-12;
        d+=" L "+right+" "+bottom;stop(bottom);
      });
      const f=main.querySelector(".contact-form")!.getBoundingClientRect(), top=f.top-m.top-12, left=f.left-m.left-12, fr=f.right-m.left+12, bottom=f.bottom-m.top+12;
      d+=" L "+right+" "+top+" L "+(fr-10)+" "+top;stop(top);
      d+=" L "+(left+12)+" "+top+" Q "+left+" "+top+" "+left+" "+(top+12)+" L "+left+" "+(bottom-12)+" Q "+left+" "+bottom+" "+(left+12)+" "+bottom+" L "+(fr-12)+" "+bottom+" Q "+fr+" "+bottom+" "+fr+" "+(bottom-12)+" L "+fr+" "+(top+12);
      svg.setAttribute("viewBox","0 0 "+w+" "+h);base.setAttribute("d",d);path.setAttribute("d",d);
      length=path.getTotalLength();path.style.strokeDasharray=length+" "+length;
      milestones.push({scroll:max,distance:length});draw();
    };
    const scroll=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})};
    const ro=new ResizeObserver(measure);ro.observe(main);main.querySelectorAll("section,.contact-form").forEach(el=>ro.observe(el));
    measure();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",measure);motion.addEventListener("change",draw);
    return()=>{ro.disconnect();window.removeEventListener("scroll",scroll);window.removeEventListener("resize",measure);motion.removeEventListener("change",draw);if(frame)cancelAnimationFrame(frame)};
  },[]);
  const choose=(value:string)=>{setSelected(value);setSubmitted(false)};
  const active=services[demo];
  return <>
    <header className="header"><nav className="container nav" aria-label="Hlavná navigácia">
      <Logo/>
      <button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="nav-links" aria-label={menu?"Zatvoriť menu":"Otvoriť menu"} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <div id="nav-links" className={"nav-links"+(menu?" open":"")}>
        <a onClick={()=>setMenu(false)} href="#sluzby">Služby</a><a onClick={()=>setMenu(false)} href="#ukazky">Ukážky</a><a onClick={()=>setMenu(false)} href="#proces">Ako pracujeme</a><a onClick={()=>setMenu(false)} href="#cennik">Cenník</a><a onClick={()=>setMenu(false)} href="#faq">FAQ</a>
      </div>
      <a className="button primary nav-cta" href="#kontakt" onClick={()=>setMenu(false)}>Kontaktujte nás <ArrowUpRight size={17}/></a>
    </nav></header>
    <main id="uvod" ref={mainRef}>
      <svg className="scroll-trace" ref={svgRef} aria-hidden="true" preserveAspectRatio="none"><path ref={baseRef} fill="none" stroke="#246bff" strokeOpacity=".13" strokeWidth="1"/><path ref={pathRef} fill="none" stroke="#2d7aff" strokeWidth="2" strokeLinecap="round"/></svg>
      <section className="hero dark">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker"><span/> Marketing &amp; firemné automatizácie</p>
            <h1>Viac zákazníkov.<br/><em>Menej rutiny.</em></h1>
            <p className="hero-lead">Pomáhame firmám získavať nové obchodné príležitosti, efektívnejšie spracovávať dopyty a zjednodušiť fakturáciu.</p>
            <div className="actions"><a className="button primary" href="#kontakt">Prediskutujme váš projekt <ArrowUpRight size={19}/></a><a className="button ghost" href="#sluzby">Naše služby <ArrowDown size={17}/></a></div>
          </div>
          <div className="hero-art" aria-label="Marketing, dopyty a faktúry prepojené v jednom systéme">
            <div className="hero-art-head"><span>Firemný ekosystém</span><span>Prepojené procesy</span></div>
            <div className="hero-network">
              <div className="network-grid"/>
              <div className="network-card net-marketing"><span className="network-icon"><Megaphone size={22}/></span><div><strong>Marketing</strong><small>Reklamné kampane</small></div></div>
              <div className="network-card net-leads"><span className="network-icon"><MessageSquareText size={22}/></span><div><strong>Dopyty</strong><small>Evidencia kontaktov</small></div></div>
              <div className="network-card net-invoices"><span className="network-icon"><FileText size={22}/></span><div><strong>Faktúry</strong><small>Spracovanie dokladov</small></div></div>
              <div className="connector connector-one"/><div className="connector connector-two"/><div className="connector connector-three"/>
              <div ref={boltRef} className="bolt-core"><Zap size={62} fill="currentColor" strokeWidth={1.4}/></div>
              <div className="network-end"><CircleCheck size={17}/> Zrozumiteľné a prepojené procesy</div>
            </div>
            <div className="hero-art-footer"><span><span className="dot"/> Marketing</span><span><span className="dot"/> Automatizácie</span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>ZAPI — digitálne riešenia pre firmy</span><a href="#sluzby">Objavte naše riešenia <ArrowDown size={16}/></a></div>
      </section>
      <section className="section services-section" id="sluzby">
        <div className="container">
          <div className="section-heading"><div><p className="kicker">Naše služby</p><h2>Rast a efektivita.<br/><em>V jednom partnerstve.</em></h2></div><p>Od prvého kontaktu so zákazníkom až po každodennú administratívu. Riešenia pre konkrétne potreby vašej firmy.</p></div>
          <div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.title}>
            <div className="service-top"><span className="service-icon"><s.icon size={25}/></span><span>{s.label}</span></div>
            <h3>{s.title}</h3><p className="service-headline">{s.headline}</p>
            <ServiceVisual index={i}/>
            <div className="service-detail"><h4>Čo riešime</h4><p>{s.problem}</p><h4>Čo ponúkame</h4><p>{s.description}</p></div>
            <ul className="check-list">{s.items.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul>
            <div className="service-benefit"><strong>Čo získate</strong><p>{s.benefit}</p></div>
            <div className="service-actions"><a href="#ukazky" onClick={()=>setDemo(i)}>Ukážka riešenia <ArrowRight size={17}/></a><a href="#kontakt" onClick={()=>choose(s.title)} aria-label={"Mám záujem o "+s.title} className="small-arrow"><ArrowUpRight size={20}/></a></div>
          </article>)}</div>
        </div>
      </section>
      <section className="section dark demo-section" id="ukazky">
        <div className="container">
          <div className="section-heading"><div><p className="kicker">Praktické ukážky</p><h2>Od problému<br/><em>k riešeniu.</em></h2></div><p>Vyberte si službu a pozrite sa, ako by sme ju využili v každodennom fungovaní firmy.</p></div>
          <div className="demo-panel">
            <div className="demo-tabs" role="group" aria-label="Vybrať ukážku">{services.map((s,i)=><button type="button" key={s.title} aria-pressed={i===demo} className={i===demo?"active":""} onClick={()=>setDemo(i)}><s.icon size={19}/>{s.title}</button>)}</div>
            <div className="demo-content" aria-live="polite" key={demo}><div className="demo-story"><span className="demo-type"><active.icon size={18}/>{active.scenario}</span><div><h3>Situácia</h3><p>{active.problem}</p></div><div><h3>Naše riešenie</h3><p>{active.example}</p></div><div className="demo-outcome"><CircleCheck size={23}/><div><h3>Čo získate</h3><p>{active.outcome}</p></div></div></div><div className="demo-preview"><ServiceVisual index={demo}/><p>Ilustračná ukážka, nie výsledky reálneho klienta.</p></div></div>
          </div>
        </div>
      </section>
      <section className="section process-section" id="proces"><div className="container process-layout"><div><p className="kicker">Ako pracujeme</p><h2>Jasný proces.<br/><em>Spoločný cieľ.</em></h2><p className="section-copy">Vaše potreby sú v centre spolupráce. Najprv si ujasníme cieľ, potom navrhneme, nastavíme a otestujeme vhodné riešenie.</p><a className="text-link" href="#kontakt">Začnime rozhovor <ArrowUpRight size={18}/></a></div><div className="steps">{[
        ["Spoznáme vaše podnikanie","Prejdeme si vaše ciele, aktuálny marketing a procesy, ktoré vám zaberajú čas."],
        ["Navrhneme vhodné riešenie","Dohodneme rozsah, potrebné nástroje, rozpočet aj spôsob merania výsledkov."],
        ["Spustíme a optimalizujeme","Kampane a automatizácie nastavíme, otestujeme a priebežne zlepšujeme."]
      ].map(([title,desc],i)=><article className="step" key={title}><span className="step-number">{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></div></section>
      <section className="section pricing-section" id="cennik"><div className="container"><div className="section-heading"><div><p className="kicker">Cenník</p><h2>Spolupráca podľa<br/><em>vašich potrieb.</em></h2></div><p>Vyberte si orientačný balík alebo si nechajte pripraviť individuálne riešenie.</p></div><div className="plans-grid">{plans.map(plan=><article key={plan.name} className={"plan"+(plan.featured?" featured":"")}><h3>{plan.name}</h3><p>{plan.description}</p><div className="price"><small>od</small> {plan.price} € <span>/ mesiac</span></div><ul className="check-list">{plan.items.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul><a href="#kontakt" className={"button "+(plan.featured?"primary":"outline")} onClick={()=>choose("ZAPI "+plan.name)}>Vybrať balík <ArrowUpRight size={17}/></a></article>)}</div><p className="price-note">Orientačné ceny. Reklamný rozpočet, externé nástroje a jednorazová implementácia nie sú zahrnuté. Presný rozsah a cenu potvrdíme pred spoluprácou.</p></div></section>
      <section className="section faq-section" id="faq"><div className="container faq-layout"><div><p className="kicker">Časté otázky</p><h2>Čo vás<br/><em>môže zaujímať.</em></h2></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div></div></section>
      <section className="section dark contact-section" id="kontakt"><div className="container contact-layout"><div><p className="kicker">Kontakt</p><h2>Posuňme vašu<br/><em>firmu ďalej.</em></h2><p className="section-copy">Povedzte nám, čo chcete zlepšiť. Spolu nájdeme vhodný spôsob, ako získavať dopyty alebo zjednodušiť vaše procesy.</p><div className="contact-mark"><Zap size={90} strokeWidth={1.3} fill="currentColor"/></div></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setSubmitted(true)}}>
        <label htmlFor="name">Meno a priezvisko<input id="name" name="name" autoComplete="name" required placeholder="Vaše meno" onChange={()=>setSubmitted(false)}/></label>
        <label htmlFor="email">E-mail<input id="email" name="email" type="email" autoComplete="email" required placeholder="vas@email.sk" onChange={()=>setSubmitted(false)}/></label>
        <label htmlFor="service">Služba / balík<select id="service" value={selected} onChange={e=>choose(e.target.value)}>{["Individuálna ponuka",...services.map(s=>s.title),...plans.map(p=>"ZAPI "+p.name)].map(item=><option key={item}>{item}</option>)}</select></label>
        <label htmlFor="message">Čo potrebujete?<textarea id="message" rows={4} required placeholder="Opíšte nám váš projekt…" onChange={()=>setSubmitted(false)}/></label>
        <button className="button primary" type="submit">Vyskúšať formulár <Send size={17}/></button><p className="form-note">Ukážkový formulár. Zatiaľ neodosiela ani neukladá údaje. Používajte fiktívne kontakty.</p>
        {submitted&&<p className="form-result" role="status"><CircleCheck size={19}/> Formulár je vyplnený správne. Dopyt sa v tomto náhľade neodoslal.</p>}
      </form></div></section>
    </main>
    <footer className="footer dark"><div className="container footer-inner"><Logo/><span>Marketing a automatizácie pre moderné firmy.</span><span>© ZAPI {new Date().getFullYear()}</span></div></footer>
  </>;
}
