"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, ClipboardCheck, FileText, Megaphone, Menu, MessageSquareText, X, Zap } from "lucide-react";

const services = [
  { no: "01", icon: Megaphone, title: "Meta Ads & marketing", problem: "Investujete do reklamy, no neviete, ktoré kampane vám skutočne prinášajú zákazníkov.", solution: "Na Facebooku a Instagrame nastavíme kampane zamerané na vaše ciele. Testujeme reklamy a publikum, sledujeme cenu za dopyt a podľa výsledkov upravujeme rozpočet.", benefit: "Viete, kam smeruje reklamný rozpočet a ktoré kampane prinášajú dopyty.", items: ["Stratégia, nastavenie a správa kampaní", "Reklamné videá, grafika a texty", "Testovanie kreatív a pravidelné reporty"], visual: "campaign" },
  { no: "02", icon: MessageSquareText, title: "Automatizácia dopytov", problem: "Zákazníci vám píšu cez web, reklamy aj e-mail. Pri množstve správ sa niektoré dopyty strácajú alebo čakajú príliš dlho na odpoveď.", solution: "Prepojíme formuláre, reklamy a e-mail. Nový dopyt dostane okamžité potvrdenie, uloží sa do dohodnutej evidencie a váš tím dostane upozornenie aj potrebné informácie.", benefit: "Rýchlejšia reakcia na zákazníkov a menej prehliadnutých príležitostí.", items: ["Automatické potvrdenie prijatia dopytu", "Evidencia kontaktov a upozornenia", "Pripomienky a rezervácie termínov"], visual: "leads" },
  { no: "03", icon: FileText, title: "Automatizácia faktúr", problem: "Po každej zákazke ručne prepisujete údaje do faktúr a následne kontrolujete, kto vám ešte nezaplatil.", solution: "Prepojíme váš fakturačný nástroj s objednávkami alebo dokončenými službami. Po splnení dohodnutých podmienok sa faktúra vystaví a odošle; pri nezaplatenej faktúre môže systém poslať pripomienku.", benefit: "Menej opakujúcej sa administratívy a lepší prehľad o splatnostiach.", items: ["Vystavenie a odoslanie faktúr", "Kontrola úhrad cez dostupné prepojenia", "Pripomienky nezaplatených faktúr"], visual: "invoice" },
  { no: "04", icon: ClipboardCheck, title: "Automatizácia daňových priznaní", problem: "Blíži sa daňový termín, ale faktúry, výpisy a potvrdenia sú rozhádzané. Účtovník musí dohľadávať údaje a opakovane žiadať chýbajúce podklady.", solution: "Navrhneme automatizáciu zberu dokladov a prípravy podkladov k daňovému priznaniu. Systém ich roztriedi, označí duplicity a nezrovnalosti, pripomenie chýbajúce dokumenty a pripraví kontrolný prehľad pre účtovníka. Prepojenie s účtovným softvérom nastavíme podľa dostupných možností.", benefit: "Usporiadané podklady a menej manuálneho dohľadávania pred uzávierkou. Daňové posúdenie, finálnu kontrolu a podanie zabezpečuje účtovník, daňový poradca alebo oprávnená osoba podľa svojej úlohy.", items: ["Zber faktúr, výpisov a potvrdení", "Kontrola úplnosti a pripomienky termínov", "Prehľady a príprava podkladov pre účtovníka"], visual: "tax" },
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
  ["Môžem si objednať iba jednu službu?", "Áno. Reklamy, dopyty, faktúry aj automatizáciu podkladov k daňovým priznaniam ponúkame samostatne podľa dohodnutého rozsahu."],
  ["Potrebujem meniť svoje súčasné nástroje?", "Nie nevyhnutne. Najskôr zistíme, aké nástroje používate, a overíme dostupné prepojenia."],
  ["Ako funguje automatizácia daňových priznaní?", "Doklady zhromaždíme v dohodnutom zabezpečenom prostredí, vytvoríme prehľad a označíme chýbajúce údaje. Podklady odovzdáme na účtovné spracovanie a kontrolu. ZAPI poskytuje technickú automatizáciu, nie daňové poradenstvo ani automatické podanie."],
  ["Je možné prepojenie s KROS?", "Podľa používaného produktu a licencie overíme možnosti integrácie alebo importu. Najprv otestujeme prenos na fiktívnych údajoch a účtovník skontroluje výsledok."],
  ["Kto zodpovedá za daňové priznanie?", "Správnosť podkladov potvrdí klient a účtovné spracovanie overí účtovník. Odborné daňové poradenstvo patrí oprávnenému daňovému poradcovi. Priznanie podá klient alebo oprávnený zástupca. ZAPI samo daňové priznania nepodáva."],
];

function Logo() {
  return <a className="logo" href="#uvod" aria-label="ZAPI – domov"><span className="logo-mark"><Zap size={21} fill="currentColor" strokeWidth={1.4}/></span><span>zapi<span className="logo-dot">.</span></span></a>;
}

function ServiceVisual({type}: {type: string}) {
  if (type === "campaign") return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>CAMPAIGN OVERVIEW</span><ArrowUpRight size={15}/></div><div className="mini-chart"><svg viewBox="0 0 260 70" preserveAspectRatio="none"><path d="M0 63 Q20 58 38 47 T78 52 T120 30 T160 35 T205 15 T260 5 V70 H0Z" fill="#bca7ff" opacity=".13"/><path d="M0 63 Q20 58 38 47 T78 52 T120 30 T160 35 T205 15 T260 5" fill="none" stroke="#c5b2ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div><div className="mini-foot"><span>Dosah</span><span>Konverzie</span><span>Výsledky</span></div></div>;
  if (type === "leads") return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>LEAD WORKFLOW</span><span className="tiny-dot"/></div><div className="mini-flow"><span><MessageSquareText size={22}/><small>Dopyt</small></span><i/><span className="flow-zap"><Zap size={22} fill="currentColor"/><small>ZAPI</small></span><i/><span><Check size={22}/><small>Odpoveď</small></span></div></div>;
  if (type === "tax") return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>PODKLADY K DAŇOVÉMU PRIZNANIU</span><span className="tiny-dot"/></div><div className="mini-flow"><span><FileText size={22}/><small>Doklady</small></span><i/><span className="flow-zap"><Zap size={22} fill="currentColor"/><small>Kontrola</small></span><i/><span><ClipboardCheck size={22}/><small>Účtovník</small></span></div></div>;
  return <div className="mini-visual" aria-hidden="true"><div className="mini-head"><span>INVOICE WORKFLOW</span><span className="tiny-dot"/></div><div className="invoice-demo"><span className="invoice-icon"><FileText size={25}/></span><div><strong>Faktúra</strong><small>Pripravená na odoslanie</small></div><CircleCheck size={21} className="mint"/></div><div className="mini-foot"><span>Vytvorenie</span><span>Odoslanie</span><span>Úhrada</span></div></div>;
}

const demoScenarios = [
  {
    title: "Meta Ads", icon: Megaphone, sender: "Majiteľ stavebnej firmy", subject: "Zadanie marketingovej kampane", channel: "Požiadavka pre ZAPI", field: "Čo chcete dosiahnuť?",
    request: "Dobrý deň, robíme rekonštrukcie kúpeľní a chceme viac zákazníkov v okolí Bratislavy. Rozpočet na reklamu máme 300 € mesačne.",
    task: "Príprava marketingového riešenia",
    steps: [["Návrh kampane", "Cieľ: nové dopyty. Lokalita: Bratislava a okolie. Rozpočet: 300 € mesačne."], ["Príprava reklamy", "ZAPI pripraví reklamný vizuál, text a formulár na získanie kontaktov. Kampaň sa spustí až po schválení."]],
    outputTitle: "Návrh reklamy · Facebook / Instagram", outputText: "Plánujete novú kúpeľňu? Nechajte si pripraviť individuálnu cenovú ponuku na rekonštrukciu.", result: "Výsledky kampane budeme merať a optimalizovať podľa skutočných dopytov."
  },
  {
    title: "Dopyty", icon: MessageSquareText, sender: "Záujemca o rekonštrukciu", subject: "Nový dopyt z webu", channel: "Kontaktný formulár firmy", field: "Vaša správa",
    request: "Dobrý deň, potrebujem položiť dlažbu v kuchyni a na chodbe, približne 35 m². Koľko by to stálo a kedy máte voľný termín?",
    task: "n8n · automatické spracovanie dopytu",
    steps: [["Prijatie a spracovanie", "Služba: pokládka dlažby • Rozloha: 35 m². Dopyt sa uloží do dohodnutej evidencie."], ["Notifikácia firme", "Zodpovedná osoba dostane upozornenie s požiadavkou a potrebou pripraviť ponuku."]],
    outputTitle: "Automatická odpoveď zákazníkovi", outputText: "Dobrý deň, ďakujeme za dopyt! Radi vám pripravíme cenovú ponuku. Prosíme ešte o lokalitu, stav podkladu a preferovaný termín. Náš tím sa vám následne ozve.", result: "Zákazník dostal potvrdenie a firma má všetky podklady na ďalší krok. Konečnú cenu schvaľuje firma."
  },
  {
    title: "Faktúry", icon: FileText, sender: "Pracovník stavebnej firmy", subject: "Požiadavka na fakturáciu", channel: "Schválená dokončená zákazka", field: "Údaje o zákazke",
    request: "Pokládka dlažby – zákazka DEMO-001. Práca dokončená a schválená. Dohodnutá suma na úhradu 1 200 €. Fakturačné údaje sú overené.",
    task: "n8n · automatická fakturácia",
    steps: [["Kontrola podkladov", "Systém overí schválenie zákazky, sumu a potrebné fakturačné údaje."], ["Prepojenie s fakturáciou", "Fakturačný systém vystaví doklad podľa nastavených pravidiel, odošle ho a zaeviduje splatnosť."]],
    outputTitle: "Ukážková faktúra", outputText: "DEMO-001 · Pokládka dlažby · Suma na úhradu: 1 200 € · Splatnosť: 14 dní. Doklad je v ukážke označený ako odoslaný.", result: "Pri neuhradenej faktúre môže systém poslať pripomienku. Úhradu sleduje cez dostupné prepojenie."
  },
  {
    title: "Daňové priznania", icon: ClipboardCheck, sender: "Fiktívny živnostník", subject: "Príprava podkladov k priznaniu", channel: "Zadanie pre ZAPI", field: "Aké podklady máte?",
    request: "Potrebujem pripraviť podklady k priznaniu za rok 2026. Evidujem 12 faktúr a výpisy za január až november. Decembrový výpis a potvrdenie o odvodoch ešte doplním.",
    task: "n8n · príprava daňových podkladov",
    steps: [["Evidencia a triedenie", "12 faktúr a 11 výpisov sa zaeviduje. Systém označí možné duplicity a neúplné údaje."], ["Kontrola úplnosti", "Chýbajú decembrový výpis a potvrdenie o odvodoch. Systém pripraví zoznam na doplnenie a pripomienku."]],
    outputTitle: "Stav podkladov · na doplnenie", outputText: "12 faktúr • 11 výpisov • 2 chýbajúce podklady. Po doplnení sa pripraví súhrn na kontrolu účtovníkom a podľa možností na import do účtovného softvéru.", result: "Daň zatiaľ nie je vypočítaná ani podaná. Konečné priznanie musí skontrolovať a podať oprávnená osoba."
  }
];

function SolutionDemo({ selection, onSelect }: { selection: { index: number; run: number }; onSelect: (index: number) => void }) {
  const scenario = demoScenarios[selection.index];
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState(0);
  const timerRef = useRef<number | null>(null);
  useEffect(() => {
    setTyped("");
    setPhase(0);
    if (!selection.run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(scenario.request);
      setPhase(5);
      return;
    }
    const started = performance.now();
    const typingDuration = Math.max(1500, scenario.request.length * 22);
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - started;
      const count = Math.min(scenario.request.length, Math.floor(elapsed / typingDuration * scenario.request.length));
      setTyped(scenario.request.slice(0, count));
      if (elapsed < typingDuration + 350) setPhase(1);
      else if (elapsed < typingDuration + 1050) setPhase(2);
      else if (elapsed < typingDuration + 1900) setPhase(3);
      else if (elapsed < typingDuration + 2800) setPhase(4);
      else { setPhase(5); window.clearInterval(interval); timerRef.current = null; }
    }, 30);
    timerRef.current = interval;
    return () => { window.clearInterval(interval); timerRef.current = null; };
  }, [selection, scenario]);
  const sent = phase >= 2;
  return <section className="section demo-section" id="ukazky"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">02 / UKÁŽKA RIEŠENIA</span><h2>Pozrite sa, ako<br/><span>to funguje.</span></h2></div><p>Vyberte si službu a sledujte, ako sa požiadavka vyplní, odošle a premení na konkrétne riešenie.</p></div>
    <div className="demo-panel">
      <div className="demo-tabs" role="group" aria-label="Vyberte ukážku">{demoScenarios.map((item,i)=><button type="button" key={item.title} aria-pressed={selection.index===i} className={selection.index===i?"active":""} onClick={()=>onSelect(i)}><item.icon size={19}/>{item.title}</button>)}</div>
      <div className="live-demo-body" key={selection.index}>
        <div className="live-demo-input"><div className="live-demo-bar"><div className="window-dots"><i/><i/><i/></div><span>{scenario.channel}</span></div>
          <div className="live-demo-form"><div className="demo-kicker"><span className="tiny-dot"/> {scenario.subject}</div>
            <div className="demo-field-label">Od</div><div className="demo-readonly-field"><span className="demo-avatar">{scenario.sender.charAt(0)}</span>{scenario.sender}</div>
            <div className="demo-field-label">{scenario.field}</div><div className={"demo-typing-field"+(phase===1?" typing":"")} aria-label={sent?scenario.request:"Ukážkový text požiadavky"}><span>{typed || <span className="typing-placeholder">Sem sa napíše požiadavka…</span>}</span>{phase===1&&<i className="typing-caret" aria-hidden="true"/>}</div>
            <div className={"demo-send"+(sent?" sent":"")}><span>{sent?"Požiadavka odoslaná": "Odoslať požiadavku"}</span>{sent?<Check size={18}/>:<ArrowRight size={18}/>}</div>
            <div className="demo-controls"><button type="button" className="button secondary" onClick={()=>onSelect(selection.index)}>{phase===0?"Spustiť animáciu":"Prehrať znova"} <ArrowRight size={16}/></button>{phase>0&&phase<5&&<button type="button" className="demo-skip" onClick={()=>{if(timerRef.current!==null){window.clearInterval(timerRef.current);timerRef.current=null;}setTyped(scenario.request);setPhase(5);}}>Preskočiť</button>}</div>
          </div>
        </div>
        <div className="live-demo-connector" aria-hidden="true"><div className={"connector-line"+(sent?" active":"")}/><span className={sent?"active":""}><Zap size={22} fill="currentColor"/></span><div className={"connector-line"+(phase>=3?" active":"")}/></div>
        <div className="live-demo-output"><div className="live-demo-bar"><div className="window-dots"><i/><i/><i/></div><span>ZAPI / riešenie</span></div><div className="live-demo-results"><div className="demo-kicker"><span className="tiny-dot"/> {scenario.task}</div>
          <div className="demo-status" role="status">{phase===0?"Čaká na spustenie":phase===1?"Zákazník píše…":phase===2?"Požiadavka prijatá":phase<5?"Spracováva sa…":"Ukážka dokončená"}</div>
          {scenario.steps.map(([title,description],i)=><div className={"demo-step"+(phase>=i+3?" revealed":"")} key={title}><span className="demo-step-icon">{phase>=i+3?<Check size={17}/>:("0"+(i+1))}</span><div><h4>{title}</h4><p>{phase>=i+3?description:"Čaká na spracovanie."}</p></div></div>)}
          <div className={"demo-final"+(phase>=5?" revealed":"")}><div className="demo-final-title"><scenario.icon size={19}/><strong>{scenario.outputTitle}</strong></div>{phase>=5?<><p>{scenario.outputText}</p><div className="demo-final-note"><CircleCheck size={16}/>{scenario.result}</div></>:<p className="typing-placeholder">Výsledok sa zobrazí po spracovaní.</p>}</div>
        </div></div>
      </div><p className="demo-disclaimer live-demo-disclaimer">Animovaná simulácia s fiktívnymi údajmi. Neodosiela správy, reklamy, faktúry ani daňové priznania a nie je napojená na živé služby.</p>
    </div>
  </div></section>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState("Individuálna ponuka");
  const [submitted, setSubmitted] = useState(false);
  const [demoSelection, setDemoSelection] = useState({ index: 0, run: 0 });
  function playDemo(index: number) { setDemoSelection(prev => ({ index, run: prev.run + 1 })); }
  const mainRef = useRef<HTMLElement>(null);
  const boltRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const main = mainRef.current, bolt = boltRef.current, svg = svgRef.current, base = baseRef.current, path = pathRef.current;
    if (!main || !bolt || !svg || !base || !path) return;
    let frame = 0, length = 0;
    let anchors: { scroll: number; distance: number }[] = [];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      if (!path) return;
      const current = window.scrollY;
      let distance = motion.matches ? length : 0;
      if (!motion.matches) {
        for (let i = 1; i < anchors.length; i++) {
          const a = anchors[i - 1], b = anchors[i];
          if (current >= b.scroll) { distance = b.distance; continue; }
          const t = Math.max(0, Math.min(1, (current - a.scroll) / Math.max(1, b.scroll - a.scroll)));
          distance = a.distance + (b.distance - a.distance) * t;
          break;
        }
      }
      path.style.strokeDashoffset = String(Math.max(0, length - distance));
    }
    function measure() {
      if (!main || !bolt || !svg || !base || !path) return;
      const m = main.getBoundingClientRect(), b = bolt.getBoundingClientRect();
      const w = main.clientWidth, h = main.scrollHeight;
      const x = b.left - m.left + b.width / 2, y = b.bottom - m.top;
      const docTop = m.top + window.scrollY, max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const cards = Array.from(main.querySelectorAll<HTMLElement>(".service-card"));
      const form = main.querySelector<HTMLFormElement>(".contact-form");
      const right = w - (w < 760 ? 10 : 20), left = w < 760 ? 10 : 20;
      let d = "M " + x + " " + y, cx = x, cy = y;
      const stops: { y: number; distance: number }[] = [];
      function addLine(nx:number,ny:number) {
        d += " L " + nx + " " + ny; cx=nx; cy=ny;
      }
      function addCurve(qx:number,qy:number,nx:number,ny:number) {
        d += " Q " + qx + " " + qy + " " + nx + " " + ny; cx=nx; cy=ny;
      }
      function stop(at:number) {
        path!.setAttribute("d",d);
        stops.push({y:at,distance:path!.getTotalLength()});
      }
      const first = cards[0]?.getBoundingClientRect();
      const turnY = Math.min(y+95, first ? first.top-m.top-45 : y+95);
      d += " C " + x + " " + (y+32) + " " + (right-45) + " " + turnY + " " + (right-20) + " " + turnY;
      cx=right-20;cy=turnY;
      addCurve(right,turnY,right,turnY+20);
      stop(turnY+20);
      cards.forEach((card,i)=>{
        const r=card.getBoundingClientRect();
        const top=r.top-m.top, bottom=r.bottom-m.top;
        const side=i%2===0?right:left;
        // Swap sides only in the empty gap between service rows.
        if (cx!==side) {
          const cross=top-24, radius=Math.min(12,Math.abs(side-cx)/3), dir=side>cx?1:-1;
          addLine(cx,cross-radius);addCurve(cx,cross,cx+dir*radius,cross);
          addLine(side-dir*radius,cross);addCurve(side,cross,side,cross+radius);
        }
        addLine(side,bottom+17);
        stop(bottom+17);
      });
      // Follow alternating edges of subsequent sections, switching in section padding.
      const sections=Array.from(main.querySelectorAll<HTMLElement>("#ukazky, #proces, #cennik, #faq"));
      sections.forEach((section,i)=>{
        const r=section.getBoundingClientRect(), top=r.top-m.top, bottom=r.bottom-m.top;
        const side=i%2===0?left:right;
        if(cx!==side){
          const cross=top+24,radius=12,dir=side>cx?1:-1;
          addLine(cx,cross-radius);addCurve(cx,cross,cx+dir*radius,cross);
          addLine(side-dir*radius,cross);addCurve(side,cross,side,cross+radius);
        }
        addLine(side,bottom-16);stop(bottom-16);
      });
      if(form){
        const f=form.getBoundingClientRect(), pad=w<760?10:15;
        const fl=f.left-m.left-pad, fr=f.right-m.left+pad, ft=f.top-m.top-pad, fb=f.bottom-m.top+pad;
        const radius=12;
        if(cx!==right){
          const cross=Math.max(cy+24,ft-48),dir=right>cx?1:-1;
          addLine(cx,cross-radius);addCurve(cx,cross,cx+dir*radius,cross);addLine(right-dir*radius,cross);addCurve(right,cross,right,cross+radius);
        }
        // Enter the contact panel from the right, then trace the form's perimeter.
        addLine(right,ft);addLine(fr,ft);
        stop(ft);
        addLine(fl+radius,ft);addCurve(fl,ft,fl,ft+radius);
        addLine(fl,fb-radius);addCurve(fl,fb,fl+radius,fb);
        addLine(fr-radius,fb);addCurve(fr,fb,fr,fb-radius);
        addLine(fr,ft+radius);
        // Finish with a small rounded corner just below the entry point.
        addCurve(fr,ft+2,fr-radius,ft+2);
      } else { addLine(cx,h-25); }
      svg.setAttribute("viewBox","0 0 "+w+" "+h);
      base.setAttribute("d",d);path.setAttribute("d",d);
      length=path.getTotalLength();
      path.style.strokeDasharray=length+" "+length;
      // Tie milestones to viewport position so the line follows actual scroll pixels.
      anchors=[{scroll:0,distance:0}];
      stops.forEach(s=>{
        const last=anchors[anchors.length-1];
        const at=Math.min(max-1,Math.max(last.scroll+1,docTop+s.y-window.innerHeight*.72));
        if(at>last.scroll && at<max)anchors.push({scroll:at,distance:s.distance});
      });
      anchors.push({scroll:max,distance:length});
      draw();
    }
    function scroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; draw(); });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    observer.observe(bolt);
    main.querySelectorAll('.service-card, .contact-form, #ukazky, #proces, #cennik, #faq').forEach(el=>observer.observe(el));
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
            <a onClick={() => setMenu(false)} href="#sluzby">Služby</a><a onClick={() => setMenu(false)} href="#ukazky">Ukážky</a><a onClick={() => setMenu(false)} href="#proces">Ako pracujeme</a><a onClick={() => setMenu(false)} href="#cennik">Cenník</a><a onClick={() => setMenu(false)} href="#faq">FAQ</a>
          </div>
          <a className="button nav-cta" href="#kontakt" onClick={() => setMenu(false)}>Kontakt <ArrowUpRight size={17}/></a>
        </nav>
      </header>
      <main ref={mainRef} id="uvod">
        <svg className="scroll-trace" ref={svgRef} aria-hidden="true" preserveAspectRatio="none"><defs><filter id="trace-glow"><feGaussianBlur stdDeviation="2.8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path ref={baseRef} fill="none" stroke="#a78bfa" strokeOpacity=".10" strokeWidth="1"/><path ref={pathRef} fill="none" stroke="#c4adff" strokeWidth="2" strokeLinecap="round" filter="url(#trace-glow)"/></svg>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy"><span className="eyebrow"><span className="signal"/> MARKETING &amp; AUTOMATIZÁCIE</span><h1>Viac zákazníkov.<br/><span>Menej rutiny.</span></h1><p className="hero-lead">Strácate čas ručnou administratívou alebo reklamou bez jasných výsledkov? ZAPI vám pomôže získavať dopyty a zjednodušiť fakturáciu aj prípravu podkladov k daniam.</p><div className="actions"><a className="button primary" href="#kontakt">Začnime spolu <ArrowUpRight size={19}/></a><a className="button secondary" href="#sluzby">Preskúmať služby <ArrowDown size={17}/></a></div><div className="hero-note"><Check size={16}/> Stratégia, realizácia a optimalizácia na jednom mieste.</div></div>
            <div className="hero-art" aria-label="Ilustrácia prepojenia marketingu a automatizácií"><div className="art-grid"/><div className="art-halo"/><div className="ring ring-one"/><div className="ring ring-two"/><svg className="art-wires" viewBox="0 0 500 440" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#b49afc" strokeOpacity=".5" strokeWidth="1.4"><path d="M84 90 H148 Q173 90 173 115 V160 Q173 185 198 185 H250"/><path d="M400 126 H340 Q320 126 320 150 V220 H250"/><path d="M95 340 H155 Q185 340 185 310 V280 Q185 250 215 250 H250"/><path d="M401 345 H348 Q320 345 320 320 V250 H250"/></g><g fill="#d9c9ff"><circle cx="148" cy="90" r="3"/><circle cx="340" cy="126" r="3"/><circle cx="155" cy="340" r="3"/><circle cx="348" cy="345" r="3"/></g></svg><div className="bolt-core" ref={boltRef}><Zap size={90} strokeWidth={1.35} fill="currentColor"/></div><div className="art-label label-ads"><Megaphone size={19}/><span>Meta Ads<small>MARKETING</small></span></div><div className="art-label label-leads"><MessageSquareText size={19}/><span>Dopyty<small>AUTOMATIZÁCIA</small></span></div><div className="art-label label-invoice"><FileText size={19}/><span>Faktúry<small>AUTOMATIZÁCIA</small></span></div><div className="art-label label-growth"><ClipboardCheck size={19}/><span>Dane<small>PRÍPRAVA PODKLADOV</small></span></div><div className="art-caption"><span className="tiny-dot"/> PREPOJENÉ DO JEDNÉHO RIEŠENIA</div></div>
          </div>
          <div className="container hero-bottom"><span>01 — ZAPI</span><a href="#sluzby">POSUŇTE SA NIŽŠIE <ArrowDown size={13}/></a><span>BUILT FOR GROWTH</span></div>
        </section>
        <section className="section" id="sluzby"><div className="container">
          <div className="section-heading"><div><span className="eyebrow">01 / NAŠE SLUŽBY</span><h2>Vaše problémy.<br/><span>Naše riešenia.</span></h2></div><p>Od získavania zákazníkov až po administratívu. Pozrite sa, ako riešime konkrétne problémy podnikateľov.</p></div>
          <div className="services-grid">{services.map((s,i) => <article className="service-card" key={s.no}><div className="service-info"><div className="card-top"><span className="service-icon"><s.icon size={23}/></span><span>{s.no} / ZAPI</span></div><h3>{s.title}</h3><div className="service-problem"><span>VÁŠ PROBLÉM</span><p>{s.problem}</p></div><div className="service-solution"><span>NAŠE RIEŠENIE</span><p>{s.solution}</p></div><ul>{s.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul><div className="service-actions"><a className="button secondary" href="#ukazky" onClick={()=>playDemo(i)}>Ako to funguje <ArrowRight size={17}/></a><a className="inline-link" href="#kontakt" onClick={() => choosePlan(s.title)}>Mám záujem <ArrowUpRight size={17}/></a></div></div><div className="service-preview"><ServiceVisual type={s.visual}/><div className="service-benefit"><span><Check size={16}/> ČO ZÍSKATE</span><p>{s.benefit}</p></div></div></article>)}</div><p className="illustration-note">Grafiky zobrazujú príklady fungovania služieb, nie reálne výsledky klientov.</p></div></section>
        <SolutionDemo selection={demoSelection} onSelect={playDemo}/>
        <section className="section process-section" id="proces"><div className="container process-grid"><div><span className="eyebrow">03 / SPOLUPRÁCA</span><h2>Od nápadu<br/>k <span>výsledkom.</span></h2><p className="section-copy">Bez zbytočných komplikácií. Najprv pochopíme vaše podnikanie, potom vytvoríme riešenie, ktoré dáva zmysel práve vám.</p><a href="#kontakt" className="inline-link">Poďme sa porozprávať <ArrowRight size={17}/></a></div><div className="steps">{steps.map(([title,desc],i) => <article className="step" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={18}/></article>)}</div></div></section>
        <section className="section" id="cennik"><div className="container"><div className="section-heading"><div><span className="eyebrow">04 / BALÍKY</span><h2>Vyberte si svoj<br/><span>ďalší krok.</span></h2></div><p>Pre menšie firmy aj rastúce podnikanie. Rozsah a konkrétne podmienky potvrdíme pred spoluprácou.</p></div><div className="plans-grid">{plans.map(plan => <article key={plan.name} className={"plan" + (plan.featured ? " featured" : "")}><div className="plan-top"><h3>{plan.name}</h3>{plan.featured && <span>ODPORÚČAME</span>}</div><p>{plan.description}</p><div className="price"><small>od</small> {plan.price}<sup>€</sup><span> / mesiac</span></div><ul>{plan.items.map(item => <li key={item}><Check size={17}/>{item}</li>)}</ul><a className={"button " + (plan.featured ? "primary" : "secondary")} href="#kontakt" onClick={() => choosePlan("ZAPI " + plan.name)}>Vybrať balík <ArrowUpRight size={17}/></a></article>)}</div><p className="pricing-note">Orientačné ceny. Reklamný rozpočet, externé nástroje a prípadné jednorazové implementácie nie sú zahrnuté. Automatizáciu daňových podkladov naceňujeme individuálne. Platba sa nespúšťa automaticky.</p></div></section>
        <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="eyebrow">05 / OTÁZKY</span><h2>Dobré vedieť.</h2><p className="section-copy">O spolupráci so ZAPI, marketingu a automatizáciách.</p></div><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div></div></section>
        <section className="section contact-section" id="kontakt"><div className="container contact-panel"><div className="contact-copy"><span className="eyebrow">06 / KONTAKT</span><h2>Poďme tvoriť<br/><span>niečo lepšie.</span></h2><p>Napíšte nám, ktorý proces vám zaberá najviac času. Spoločne navrhneme riešenie na mieru.</p><div className="contact-symbol" aria-hidden="true"><Zap size={110} fill="currentColor" strokeWidth={1}/></div></div><form className="contact-form" onSubmit={event => {event.preventDefault(); setSubmitted(true);}}><label htmlFor="name">Meno a priezvisko<input id="name" name="name" placeholder="Vaše meno" autoComplete="name" required onChange={() => setSubmitted(false)}/></label><label htmlFor="email">E-mail<input id="email" name="email" type="email" placeholder="vas@email.sk" autoComplete="email" required onChange={() => setSubmitted(false)}/></label><label htmlFor="service">Služba / balík<select id="service" name="service" value={selected} onChange={event => choosePlan(event.target.value)}>{["Individuálna ponuka", ...services.map(s => s.title), ...plans.map(p => "ZAPI " + p.name)].map(item => <option key={item}>{item}</option>)}</select></label><label htmlFor="message">Čo potrebujete?<textarea id="message" name="message" placeholder="Stručne nám opíšte váš projekt…" rows={3} required onChange={() => setSubmitted(false)}/></label><button className="button primary" type="submit">Vyskúšať formulár <ArrowUpRight size={18}/></button><p className="form-note">Testovací formulár. Zatiaľ neodosiela ani neukladá žiadne údaje; používajte iba fiktívne kontakty. Nevkladajte daňové ani osobné doklady.</p>{submitted && <p className="form-result" role="status"><CircleCheck size={19}/> Údaje prešli kontrolou. V tejto ukážke sa dopyt neodoslal.</p>}</form></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><Logo/><span>Marketing &amp; automatizácie pre moderné firmy.</span><span>© ZAPI {new Date().getFullYear()}</span></div></footer>
    </>
  );
}
