# ZAPI – lokálny štartovací projekt

Toto je prvá prezentačná verzia webovej stránky ZAPI. Zatiaľ neobsahuje databázu, registráciu ani skutočné AI automatizácie. Tie doplníme v ďalších etapách.

## 1. Čo potrebuješ nainštalovať

1. **Node.js (LTS):** https://nodejs.org/
   - Stiahni verziu označenú ako LTS.
   - Spusti inštalátor a ponechaj predvolené nastavenia.
2. **Visual Studio Code:** https://code.visualstudio.com/
   - V ňom budeme otvárať a upravovať súbory projektu.

Po inštalácii zavri a znovu otvor terminál alebo VS Code.

## 2. Otvor projekt

1. Rozbaľ ZIP súbor `ZAPI.zip` do priečinka, napríklad `Dokumenty/ZAPI`.
2. Otvor Visual Studio Code.
3. Vyber **File → Open Folder** a otvor priečinok `ZAPI`.
4. V hornom menu vyber **Terminal → New Terminal**.

## 3. Spusti webovú stránku

Do terminálu vo VS Code vlož tieto príkazy, každý potvrď klávesom Enter:

```bash
npm install
```

Počkaj, kým sa nainštalujú závislosti. Potom zadaj:

```bash
npm run dev
```

V termináli sa zobrazí lokálna adresa, zvyčajne:

```text
http://localhost:3000
```

Podrž Ctrl a klikni na adresu, alebo ju skopíruj do prehliadača.

Webová stránka beží iba na tvojom počítači. Zatiaľ nie je zverejnená na internete.

## 4. Ako web vypnúť

V termináli, v ktorom beží `npm run dev`, stlač:

```text
Ctrl + C
```

Ak chceš web znovu spustiť, otvor terminál v priečinku projektu a zadaj `npm run dev`.

## 5. Kde upravovať obsah

- `src/app/page.tsx` – texty, sekcie a obsah stránky.
- `src/app/globals.css` – farby, veľkosti, rozloženie a dizajn.
- `src/app/layout.tsx` – názov stránky a základné HTML nastavenia.

## 6. Dôležité upozornenie

- Do projektu zatiaľ nevkladaj API kľúče ani heslá.
- Kontakt je zatiaľ ukážkový `mailto` odkaz na `hello@zapi.sk`; pred zverejnením ho zmeníme na skutočný kontakt.
- Grafické ilustrácie automatizácií sú vytvorené pomocou CSS, takže stránka nepotrebuje externé obrázky.
- V prvej fáze nepoužívame Supabase, OpenAI ani n8n. Pridáme ich až vtedy, keď bude pripravená prezentačná časť.
