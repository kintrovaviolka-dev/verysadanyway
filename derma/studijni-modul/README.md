# Derma studium

Otevři `index.html` v prohlížeči. Celou složku můžeš přesunout. Instalace ani internet nejsou potřeba.

## Jak studovat

1. **Teorie** obsahuje mechanismus, klinické znaky, vyšetření, princip léčby a častý omyl. U vybraných okruhů jsou srovnávací tabulky.
2. **Active recall** nabízí tři konkrétní otázky na téma. Odpověz si nahlas, odhal odpověď a ohodnoť se.
3. **Případy** jsou dostupné u témat s klinickými scénáři. Zkus nejprve určit diagnózu a zdůvodnit ji.
4. **Shrnutí** slouží k rychlému opakování. Zvládnutá témata označ ručně.
5. **Opakování** vybere až 20 splatných otázek. Podle hodnocení se vracejí ihned, za den nebo za tři dny.

## Obsah

83 témat, 249 konkrétních otázek, srovnávací tabulky, klinické případy a galerie všech 189 snímků. Výchozí seznam ukazuje témata přiřazená ke snímkům. Přepínač zobrazí i další témata. Přiřazení snímků je orientační. Původní fotografie jsou dostupné v galerii, včetně snímků s historickými recepty.

Teorie byla přepracována do studijních bodů. Některé klíčové údaje byly porovnány s DermNet a CDC, odkazy jsou u příslušných témat. Kompletní odborná revize všech témat nebyla provedena. Léčebné údaje slouží k výuce a vyžadují ověření aktuálních doporučení před klinickým použitím.

Pokrok se ukládá do místního úložiště prohlížeče. Některé prohlížeče ukládání u místních souborů omezují.

## Úpravy obsahu

Text lekcí je v `lessons.txt`, přiřazení odpovědí v `answer-map.txt`. Po úpravě lze obnovit `lessons.js` spuštěním `python3 build-lessons.py`. Pro běžné studium tento krok není potřeba. Srovnání a případy jsou v `practice.js`.

## Samostatné nasazení na Cloudflare

Z této složky spusť `node build-cloudflare.cjs` a následně `wrangler deploy`. Konfigurace `wrangler.jsonc` vytváří samostatný Worker s webovými soubory v `.site`. Nasazení vyžaduje přístup ke Cloudflare účtu. Hlavní sestavení repozitáře tento modul vynechává.
