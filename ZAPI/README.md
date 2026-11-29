# ZAPI – redizajn v1

Súkromný vývojový náhľad v Codespaces. Nezverejňovať pred schválením.

Z koreňa repozitára:
```bash
cd ZAPI
npm install
npm run dev -- --hostname 0.0.0.0
```
V záložke Ports otvorte port 3000 v prehliadači. Ponechajte viditeľnosť portu Private.

## Prvá verzia
- Responzívna stránka v slovenčine: Meta Ads, automatizácia dopytov, automatizácia faktúr.
- Svetlofialové akcenty, animované logo a SVG čiara viazaná na skutočnú pozíciu scrollu; rešpektuje reduced motion.
- Výber balíka predvyplní formulár; mobilné menu a FAQ.
- Formulár je výslovne iba demo, nevytvára sieťové požiadavky, neodosiela ani neukladá dáta.
- Ceny sú pracovný návrh. Platby, n8n, Meta a fakturácia zatiaľ nie sú prepojené.
- Zákaz indexovania je nastavený v metadata, ale nie je náhradou za súkromný hosting.
- Žiadne prihlasovanie, účty klientov ani databáza.

Pred publikovaním: overiť finálne ceny, firemné údaje a zásady ochrany údajov; zapojiť a otestovať služby; odstrániť demo označenie až po funkčnom napojení; preveriť závislosti a bezpečnostné aktualizácie; upraviť robots podľa rozhodnutia vlastníka.
