/**
 * Nové zkouškové otázky z neurologie (KNP9NE1L) – 3. dávka (od konce: otázky 12–8)
 * Struktura odpovídá poli `NEUROLOGY_DATA.modules` v souboru `data.js`.
 *
 * Použité odborné zdroje:
 * 1. Bednařík J., Ambler Z., Růžička E. et al. Klinická neurologie – část obecná a část speciální I, II. Praha: Triton.
 * 2. Růžička E. et al. Neurologie. Praha: Triton, 2019. ISBN 978-80-7553-681-5.
 * 3. Ambler Z. Základy neurologie. 7. vyd. Praha: Galén, 2011. ISBN 978-80-7262-707-3.
 * 4. Kadaňka Z., Bednařík J. et al. Vertebrogenní neurologické syndromy / Spondylogenní cervikální myelopatie. Praha: Galén / Maxdorf.
 * 5. Jeřábek J., Čakrt O. et al. Závratě a poruchy rovnováhy – diagnostika a léčba / Doporučené postupy ČNS ČLS JEP.
 * 6. Newman-Toker D. E., Edlow J. A. TiTrATE: A Novel, Evidence-Based Approach to Diagnosing Acute Dizziness and Vertigo. Neurol Clin 2015.
 * 7. Headache Classification Committee of the International Headache Society (IHS). The International Classification of Headache Disorders, 3rd edition (ICHD-3). Cephalalgia 2018.
 * 8. Finnerup N. B. et al. Pharmacotherapy for neuropathic pain in adults: a systematic review and meta-analysis (NeuPSIG / IASP). Lancet Neurol 2015 & aktualizace EAN.
 * 9. Vyhláška č. 277/2004 Sb. o stanovení zdravotní způsobilosti k řízení motorových vozidel.
 */

const NEW_NEUROLOGY_MODULES_8_12 = [
  {
    "id": "k12-vertebrogenni-syndrom-krcni-bederni-pater",
    "number": 12,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q12",
    "title": "Vertebrogenní syndrom – krční a bederní páteř – anamnéza, etiologie, dif. dg. postup",
    "shortDesc": "Funkční anatomie a biomechanika páteře, varovné příznaky (Red Flags), anamnéza a klinické manévry (Spurling, Lasègue, obrácený Lasègue, Schober, Thomayer), rozlišení pseudoradikulárních a radikulárních syndromů (C5–C8, L4–S1), cervikální spondylogenní myelopatie, lumbální stenóza a syndrom cauda equina.",
    "category": "vertebrogenni",
    "badge": "Vertebrogenní syndromy",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q12",
        "title": "Vertebrogenní syndromy krční a bederní páteře",
        "text": "Klinické vyšetření páteře, varovné příznaky závažných sekundárních patologií (Red Flags), etiopatogeneze funkčních blokád a degenerativních diskopatií, přesná topická diagnostika krčních (C5–C8) a bederních (L4–S1) radikulopatií, cervikální myelopatie, syndrom cauda equina a indikace konzervativní vs. neurochirurgické léčby."
      },
      "sections": [
        {
          "title": "1. Anamnéza, Varovné příznaky (Red Flags) a Fyzikální vyšetření páteře",
          "content": "<p><strong>Anatomicko-biomechanický základ:</strong> Nejvíce přetěžovanými úseky páteře jsou dolní krční segmenty (<strong>C5/C6, C6/C7</strong>) a dolní bederní segmenty (<strong>L4/L5, L5/S1</strong>). V krční páteři vystupují kořeny C1–C7 <em>nad</em> stejnojmenným obratlem (kořen C8 mezi C7 a Th1), proto výhřez disku C6/C7 utlačuje kořen <strong>C7</strong>. V bederní páteři vystupují kořeny <em>pod</em> stejnojmenným obratlem, avšak dorzolaterální výhřez disku (např. L4/L5) utlačuje kořen odstupující do nižšího foramenu – tedy kořen <strong>L5</strong> (a výhřez L5/S1 kořen <strong>S1</strong>).</p>\n<ul>\n  <li><strong>Cílená anamnéza:</strong> charakter bolesti (tupá lokální vs. ostrá šlehavá radikulární propagující se do dermatomu), závislost na poloze a pohybu, zhoršení při Valsalvově manévru (kašel, kýchání, tlačení na stolici), parestezie, svalová slabost (zakopávání špičkou, vypadávání předmětů), sfinkterové poruchy, onkologická anamnéza, febrilie, úraz či antikoagulace.</li>\n  <li><strong>Klinické zkoušky a manévry:</strong>\n    <ul>\n      <li><em>Dynamika páteře:</em> Thomayerova vzdálenost (prsty–podlaha při předklonu), Schoberova vzdálenost (rozvíjení bederní páteře o ≥ 4–5 cm), Stiborova vzdálenost, zkouška předklonu hlavy (brada–sternum).</li>\n      <li><em>Krční manévry:</em> <strong>Spurlingův test</strong> (axiální tlak na temeno v mírné extenzi a lateroflexi krku k postižené straně → vyzáření kořenové bolesti do paže), Lhermitteův příznak (elektrický výboj páteří při předklonu hlavy u cervikální myelopatie).</li>\n      <li><em>Bederní napínací manévry:</em> <strong>Lasègueův manévr</strong> (elevace natažené DK vleže na zádech vyvolá kořenovou bolest pod koleno v úhlu <strong>&lt; 60°</strong> – dráždění L5/S1; zkřížený Lasègue při elevaci zdravé nohy je vysoce specifický pro velký sekvestr), <strong>obrácený Lasègue (Wassermannův test)</strong> (hyperextenze v kyčli vleže na břiše → bolest na přední straně stehna při dráždění kořene L3/L4).</li>\n    </ul>\n  </li>\n</ul>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Varovné příznaky („Red Flags“) – Kdy okamžitě pátrat po závažné organické příčině!</h4>\n  <ul>\n    <li><strong>Sfinkterové poruchy a sedlovitá anestezie:</strong> akutní retence moči, inkontinence stolice, perianální necitlivost → <strong>syndrom cauda equina</strong> (urgentní MRI a operace do 24–48 h!).</li>\n    <li><strong>Progredující nebo těžký motorický deficit:</strong> akutní paréza &lt; 3/5 (např. náhlý <em>foot drop</em>) nebo známky míšní komprese (spasticita DK, Babinski+).</li>\n    <li><strong>Klidová a noční bolest neustupující vleže, váhový úbytek, věk &lt; 20 nebo &gt; 55 let, onkologická anamnéza:</strong> suspekce na kostní metastázu, mnohočetný myelom, maligní míšní kompresi (MSCC) nebo intradurální tumor.</li>\n    <li><strong>Febrilie, zimnice, elevace CRP/FW, i.v. narkomanie, imunodeficit:</strong> suspekce na <strong>spondylodiscitidu</strong> nebo spinální epidurální absces.</li>\n    <li><strong>Významné trauma nebo osteoporóza / dlouhodobá kortikoterapie:</strong> suspekce na kompresivní frakturu obratle.</li>\n  </ul>\n</div>"
        },
        {
          "title": "2. Etiologie a Rozlišení Pseudoradikulárních vs. Radikulárních syndromů",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Pseudoradikulární (funkční / spondylogenní) syndromy</h4>\n    <ul>\n      <li><strong>Příčina:</strong> funkční kloubní blokády meziobratlových (facetových) kloubů, svalové dysbalance, myofasciální spoušťové body (<em>trigger points</em>) a degenerativní změny bez útlaku nervového kořene.</li>\n      <li><strong>Klinický obraz:</strong> tupá, hluboká, špatně ohraničená bolest vyzařující do blízkého okolí (<em>cervikokraniální sy</em> do záhlaví, <em>cervikobrachiální sy</em> do ramene a paže, <em>akutní lumbago / ústřel</em>, <em>pseudoradikulární lumboischialgický sy</em> do hýždě a zadní strany stehna – obvykle nepokračuje pod koleno!).</li>\n      <li><strong>Objektivní neurologický nález:</strong> <strong>bez kořenového motorického či senzitivního výpadku</strong>, šlachookosticové reflexy jsou symetricky výbavné, napínací manévry jsou negativní.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Radikulární (kořenové) syndromy a Stenózy kanálu</h4>\n    <ul>\n      <li><strong>Příčina:</strong> přímá mechanická komprese a zánětlivé dráždění míšního kořene – u mladších nejčastěji <strong>herniace meziobratlové ploténky</strong> (protruze, extruze, volný sekvestr), u starších <strong>osteofyty a hypertrofie lig. flavum</strong> při spondylartróze (foraminostenóza).</li>\n      <li><strong>Klinický obraz:</strong> ostrá, pálivá či elektrická bolest vyzařující v <strong>přesném dermatomu</strong> až do akrálních částí končetiny (prsty ruky nebo nohy), parestezie, hypestezie, <strong>chabá paréza klíčového svalu (myotomu)</strong> a <strong>oslabení až vyhasnutí příslušného šlachookosticového reflexu</strong>.</li>\n      <li><strong>Spinální stenózy:</strong> <em>cervikální spondylogenní myelopatie (CSM)</em> (komprese krční míchy) a <em>lumbální spinální stenóza</em> (neurogenní klaudikace).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Přehled hlavních kořenových syndromů krční (C5–C8) a bederní (L4–S1) páteře",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Kořen (typický disk)</th>\n      <th>Dermatom (vyzařování bolesti a hypestezie)</th>\n      <th>Klíčový sval (myotom) a funkční zkouška</th>\n      <th>Šlachookosticový reflex</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>C5</strong> (disk C4/C5)</td>\n      <td>Zevní plocha ramene a proximální paže</td>\n      <td><strong>m. deltoideus</strong> (abdukce paže), m. biceps brachii</td>\n      <td>Oslaben bicipitální reflex (C5)</td>\n    </tr>\n    <tr>\n      <td><strong>C6</strong> (disk C5/C6)</td>\n      <td>Radiální strana předloktí, <strong>palec a ukazovák (1.–2. prst)</strong></td>\n      <td><strong>m. biceps brachii</strong> (flexe předloktí v supinaci), m. brachioradialis</td>\n      <td><strong>Bicipitální (C5/C6)</strong> a <strong>styloradiální reflex (C6)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>C7</strong> (disk C6/C7 – <em>nejčastější na C-páteři</em>)</td>\n      <td>Zadní plocha paže a předloktí, <strong>prostředník (3. prst)</strong></td>\n      <td><strong>m. triceps brachii</strong> (extenze předloktí v lokti), flexory zápěstí</td>\n      <td><strong>Tricipitální reflex (C7)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>C8</strong> (disk C7/Th1)</td>\n      <td>Ulnární strana předloktí a ruky, <strong>prsteník a malík (4.–5. prst)</strong></td>\n      <td><strong>Drobné svaly ruky</strong> (<em>mm. interossei</em>, hypothenar – abdukce a addukce prstů, stisk)</td>\n      <td><strong>Reflex flexorů prstů (C8)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>L4</strong> (disk L3/L4)</td>\n      <td>Přední strana stehna, přes koleno na <strong>vnitřní kotník</strong></td>\n      <td><strong>m. quadriceps femoris</strong> (extenze bérce v koleni, podklesávání kolene)</td>\n      <td><strong>Patelární reflex (L2–L4)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>L5</strong> (disk L4/L5 – <em>nejčastější na L-páteři</em>)</td>\n      <td>Zevní strana stehna a bérce, nárt nohy až do <strong>palce nohy</strong></td>\n      <td><strong>m. extensor hallucis longus</strong>, m. tibialis anterior → <strong>vázne chůze po patách</strong> (<em>foot drop</em>)</td>\n      <td>Bez výpadku hlavních reflexů (ev. reflex <em>m. tibialis posterior</em>)</td>\n    </tr>\n    <tr>\n      <td><strong>S1</strong> (disk L5/S1)</td>\n      <td>Zadní strana stehna a lýtka, pata, <strong>zevní hrana nohy a malík</strong></td>\n      <td><strong>m. triceps surae</strong> (plantární flexe nohy) → <strong>vázne chůze po špičkách</strong></td>\n      <td><strong>Reflex Achillovy šlachy – RŠA (L5–S2)</strong></td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "4. Diferenciální diagnostika, Diagnostický algoritmus a Terapie",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Diferenciální diagnostika (Mimovertebrogenní příčiny!)</h4>\n    <ul>\n      <li><strong>Krční oblast:</strong> Pancoastův tumor plicního hrotu (léze C8–Th1 + Hornerův sy), neuralgická amyotrofie (syndrom Parsonage-Turner), úžinové syndromy (syndrom karpálního a kubitálního tunelu), akutní koronární syndrom (bolest do levého ramene/malíku).</li>\n      <li><strong>Bederní oblast:</strong> koxartróza a sakroiliitida (bolest v třísle a hýždi), diabetická amyotrofie (Brunsův-Garlandův sy), herpes zoster v preeruptivní fázi, <strong>aneuryzma břišní aorty (AAA)</strong>, renální kolika, gynekologické či urologické procesy v malé pánvi, retroperitoneální hematom při antikoagulaci.</li>\n      <li><strong>Cervikální spondylogenní myelopatie (CSM):</strong> kombinace chabé parézy a neobratnosti rukou se spastickou paraparézou DK a pozitivním Babinským (viz otázka 18).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Diagnostický postup a Terapie</h4>\n    <ul>\n      <li><strong>Indikace vyšetření:</strong> U nekomplikované akutní bolesti zad bez Red Flags nejsou zobrazovací metody v prvních 4–6 týdnech nutné! Při přítomnosti Red Flags, těžké paréze nebo selhání léčby je <strong>zlatým standardem MRI páteře</strong> (RTG prokáže kostní změny a instabilitu, EMG odliší radikulopatii od periferní neuropatie či plexopatie).</li>\n      <li><strong>Konzervativní léčba (úspěšná u &gt; 85 % radikulopatií):</strong> edukace (vyhnout se dlouhému upoutání na lůžko, zachovat přiměřený pohyb), NSAID (ibuprofen, diklofenak, etoricoxib), krátkodobě centrální myorelaxancia (tizanidin), gabapentinoidy (pregabalin/gabapentin) u neuropatické složky, cílený <strong>periradikulární obstřik (PRT)</strong> pod CT kontrolou, fyzioterapie (McKenzie, DNS, SM systém).</li>\n      <li><strong>Indikace k operaci:</strong> <em>urgentní (do 24–48 h):</em> syndrom cauda equina, akutně vzniklá těžká paréza (&lt; 3/5); <em>elektivní:</em> konzervativně neztišitelná bolest trvající &gt; 6–8 týdnů při průkazu korelující komprese na MRI (mikrodiskektomie / ACDF).</li>\n      <li><strong>CAVE & Posudková medicína:</strong> Těžký <em>foot drop</em> (paréza L5/n. peroneus) zvyšuje riziko pádů a může omezit způsobilost k řízení motorových vozidel a k práci ve výškách.</li>\n    </ul>\n  </div>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K12-1",
          "title": "Klinická kazuistika – Lumbální radikulopatie vs. Syndrom cauda equina",
          "question": "42letý muž přichází pro 3 dny trvající krutou bolest vystřelující z bederní krajiny po zevní straně pravého stehna a bérce přes nárt až do palce pravé nohy. Při vyšetření je pozitivní Lasègueův manévr vpravo ve 35°, pacient nedokáže stát ani chodit na pravé patě (oslabena dorzální flexe nohy a palce na stupeň 3/5), patelární reflex i reflex Achillovy šlachy jsou výbavné, citlivost perianální krajiny i mikce jsou zcela v normě.\n\nKlinický úkol: Určete přesný kořenový syndrom a nejpravděpodobnější lokalizaci výhřezu ploténky, zhodnoťte přítomnost varovných příznaků a navrhněte další postup.",
          "answer": "• Diagnóza: Akutní kompresivní radikulopatie L5 vpravo způsobená s nejvyšší pravděpodobností dorzolaterální herniací meziobratlové ploténky L4/L5 vpravo.\n• Zdůvodnění topiky: Typická propagace bolesti v dermatomu L5 (zevní strana bérce, nárt, palec), oslabení dorzálních flexorů nohy a palce (m. tibialis anterior, m. extensor hallucis longus – vázne chůze po patách) při zachovaném patelárním reflexu (L4) i reflexu Achillovy šlachy (S1).\n• Zhodnocení Red Flags: Syndrom cauda equina je v tuto chvíli vyloučen (normální perianální citlivost i mikce), avšak vzhledem k přítomnosti středně těžké motorické parézy (3/5) je nutno pacienta pečlivě monitorovat, zda paréza neprogreduje.\n• Diagnostický a terapeutický postup: Indikujeme MRI lumbosakrální páteře (vzhledem k motorickému deficitu), zahajujeme intenzivní analgeticko-protizánětlivou terapii (NSAID, krátkodobě myorelaxans, pregabalin, ev. periradikulární obstřik PRT pod CT) a poučíme pacienta o okamžité kontrole při zhoršení parézy, poruše močení nebo necitlivosti v rozkroku (indikace k urgentní neurochirurgické mikrodiskektomii).",
          "keyPoints": [
            "Diagnóza: Radikulopatie L5 vpravo při dorzolaterálním výhřezu disku L4/L5.",
            "Klíčové rozlišení: Vázne chůze po patách (L5), zatímco patelární reflex (L4) i reflex Achillovy šlachy (S1) zůstávají výbavné.",
            "Postup: MRI bederní páteře pro motorický deficit (3/5), konzervativní léčba (NSAID, PRT) a edukace o varovných příznacích cauda equina."
          ],
          "pearl": "V bederní páteři utlačuje běžný dorzolaterální výhřez disku vždy kořen o číslo vyšší, než je horní obratel segmentu (výhřez L4/L5 → kořen L5; výhřez L5/S1 → kořen S1)!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K12-1",
        "front": "Jak se liší klinický obraz radikulopatie C6, C7 a C8 na horní končetině?",
        "back": "C6: bolest/hypestezie palce a ukazováku, oslabení m. biceps brachii a bicipitálního/styloradiálního reflexu. C7 (nejčastější): bolest/hypestezie 3. prstu (prostředníku), oslabení m. triceps brachii a tricipitálního reflexu. C8: bolest/hypestezie 4.–5. prstu (malíku), oslabení drobných svalů ruky a reflexu flexorů prstů.",
        "hint": "Dermatomy prstů (1–2, 3, 4–5) a příslušné šlachové reflexy."
      },
      {
        "id": "fc-K12-2",
        "front": "Jak rychle u lůžka odlišíte radikulopatii L4, L5 a S1?",
        "back": "L4: bolest přes koleno na vnitřní kotník, slabost m. quadriceps femoris, vyhaslý patelární reflex. L5: bolest po zevní straně bérce na nárt a palec, vázne chůze po patách (foot drop), reflexy L4 i S1 jsou zachovány. S1: bolest po zadní straně lýtka na zevní hranu nohy a malík, vázne chůze po špičkách, vyhaslý reflex Achillovy šlachy.",
        "hint": "Patelární reflex, chůze po patách a chůze po špičkách."
      },
      {
        "id": "fc-K12-3",
        "front": "Jaké příznaky definují syndrom cauda equina a jaké je terapeutické okno pro operaci?",
        "back": "Sedlovitá (perianogenitální) anestezie (S3–S5), sfinkterové poruchy (akutní retence moči s ischuria paradoxa, atonie análního svěrače) a asymetrická či oboustranná chabá paraparéza DK. Jde o absolutní neurochirurgickou urgenci s nutností dekomprese do 24–48 hodin!",
        "hint": "Sedlovitá anestezie, retence moči a časový limit 24–48 h."
      },
      {
        "id": "fc-K12-4",
        "front": "Kdy jsou u bolestí zad indikovány zobrazovací metody (MRI/CT) okamžitě bez vyčkávání?",
        "back": "Při přítomnosti tzv. Red Flags: syndrom cauda equina, těžká nebo progredující motorická paréza (< 3/5), známky míšní komprese, onkologická anamnéza, klidová/noční bolest s úbytkem hmotnosti, febrilie/elevace zánětlivých parametrů (suspektní spondylodiscitida) nebo po významném traumatu.",
        "hint": "Varovné příznaky (Red Flags)."
      },
      {
        "id": "fc-K12-5",
        "front": "Jak se liší pseudoradikulární lumboischialgický syndrom od pravé kořenové radikulopatie?",
        "back": "U pseudoradikulárního syndromu (funkční blokáda facetových kloubů, myofasciální bolest) je bolest tupá, špatně ohraničená, obvykle se nešíří pod koleno, chybí parestezie v konkrétním dermatomu, šlachookosticové reflexy jsou symetricky výbavné a svalová síla je normální.",
        "hint": "Rozsah propagace bolesti a absence objektivního neurologického výpadku."
      }
    ],
    "quiz": [
      {
        "id": "pq-K12-1",
        "question": "Pacient s bolestí krční páteře udává brnění prostředníku pravé ruky a při vyšetření má oslabenou extenzi v pravém lokti a vyhaslý tricipitální reflex. Který kořen a který meziobratlový disk jsou nejčastěji postiženy?",
        "options": [
          "Kořen C5 při výhřezu disku C4/C5",
          "Kořen C6 při výhřezu disku C5/C6",
          "Kořen C7 při výhřezu disku C6/C7",
          "Kořen C8 při výhřezu disku C7/Th1"
        ],
        "correctIndex": 2,
        "explanation": "Kořen C7 inervuje m. triceps brachii (extenze v lokti), zprostředkovává tricipitální reflex a senzitivně zásobuje 3. prst (prostředník). Vystupuje mezi obratli C6 a C7."
      },
      {
        "id": "pq-K12-2",
        "question": "Vyhaslý reflex Achillovy šlachy, neschopnost postavit se na špičku nohy a bolest vystřelující po zadní straně lýtka do malíku jsou charakteristické pro radikulopatii:",
        "options": [
          "Kořene L3",
          "Kořene L4",
          "Kořene L5",
          "Kořene S1"
        ],
        "correctIndex": 3,
        "explanation": "Kořen S1 inervuje m. triceps surae (plantární flexe – stoj na špičce), je centrem reflexu Achillovy šlachy a zásobuje zadní stranu lýtka, patu a zevní okraj chodidla s malíkem."
      },
      {
        "id": "pq-K12-3",
        "question": "Který nález při vyšetření pacienta s chronickou bolestí krční páteře svědčí pro rozvoj cervikální spondylogenní myelopatie (CSM)?",
        "options": [
          "Izolovaná bolest nad trnovým výběžkem C6 bez neurologického deficitu",
          "Kombinace neobratnosti rukou s chabou slabostí HKK a spastické paraparézy DKK s pozitivním Babinským",
          "Úleva bolestí při záklonu hlavy",
          "Izolované brnění palce ruky mizící po protřepání ruky"
        ],
        "correctIndex": 1,
        "explanation": "Cervikální spondylogenní myelopatie kombinuje lézi dolního motoneuronu v úrovni krčního zduření (slabost a neobratnost rukou) s lézí pyramidové dráhy pod úrovní komprese (spastická paraparéza DKK, hyperreflexie, Babinski+)."
      }
    ]
  },
  {
    "id": "k11-zavrat-bppv-manevry",
    "number": 11,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q11",
    "title": "Závrať – anamnéza, klinické příznaky, etiologie, dif. dg. postup. Benigní paroxysmální polohové vertigo – vyšetření a základní terapeutické postupy (Dix-Hallpikův, Sémontův a Epleyho manévr)",
    "shortDesc": "Klasifikace závratí dle časového průběhu a spouštěčů (TiTrATE: AVS, e-EVS, s-EVS, CVS), periferní vs. centrální vestibulární syndrom, protokol HINTS u akutního vestibulárního syndromu (odlišení vestibulární neuronitidy od iktu zadní jámy), hlavní nosologické jednotky (BPPV, vestibulární neuronitida, Menièrova choroba, vestibulární migréna, kmenová iCMP) a detailní provedení Dix-Hallpikova, Sémontova a Epleyho manévru.",
    "category": "vysetreni_systemy",
    "badge": "Vertigo, Vestibulologie & BPPV",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q11",
        "title": "Závrať (vertigo) a Benigní paroxysmální polohové vertigo (BPPV)",
        "text": "Moderní diferenciální diagnostika závratí podle časového průběhu a spouštěčů (TiTrATE), odlišení periferního a centrálního vestibulárního syndromu (protokol HINTS), hlavní příčiny vertiga a přesný diagnosticko-terapeutický postup u BPPV (Dix-Hallpikův test, Sémontův a Epleyho repoziční manévr)."
      },
      "sections": [
        {
          "title": "1. Definice, Anamnéza (TiTrATE) a Periferní vs. Centrální vestibulární syndrom",
          "content": "<p><strong>Základní pojmy:</strong> <strong>Vertigo (rotační závrať)</strong> je iluze pohybu (rotace okolí nebo vlastního těla) způsobená asymetrií tonické aktivity vestibulárního systému. Nutno ji odlišit od <em>presynkopální závrati</em> (ortostatická hypotenze, arytmie), <em>nerovnováhy (disequilibrium)</em> při stoji a chůzi (mozečková či senzorická ataxie) a chronické funkční závrati <strong>PPPD</strong> (<em>Persistent Postural-Perceptual Dizziness</em>).</p>\n<ul>\n  <li><strong>Anamnéza podle přístupu TiTrATE (Timing & Triggers):</strong>\n    <ol>\n      <li><strong>Akutní vestibulární syndrom (AVS):</strong> náhle vzniklé kontinuální vertigo trvající dny až týdny, doprovázené nauzeou, zvracením, nystagmem a intolerancí pohybů hlavy (<em>vestibulární neuronitida</em> vs. <em>iktus mozečku/mozkového kmene</em>).</li>\n      <li><strong>Epizodický vestibulární syndrom spouštěný polohou (e-EVS):</strong> krátké sekundy trvající záchvaty vyvolané změnou polohy hlavy (<em>BPPV</em>, ortostatická hypotenze).</li>\n      <li><strong>Spontánní epizodický vestibulární syndrom (s-EVS):</strong> minuty až hodiny trvající záchvaty bez polohového spouštěče (<em>vestibulární migréna</em>, <em>Menièrova choroba</em>, vertebrobazilární TIA).</li>\n      <li><strong>Chronický vestibulární syndrom (CVS):</strong> měsíce až roky trvající instabilita (bilaterální vestibulopatie, vestibulární schwannom, degenerace mozečku, PPPD).</li>\n    </ol>\n  </li>\n  <li><strong>Doprovodné příznaky:</strong> sluchové příznaky (tinitus, hypakuze, tlak v uchu → labyrint, Menièrova choroba, schwannom n. VIII, infarkt AICA), bolesti hlavy/fotofobie (vestibulární migréna), kmenové příznaky – „5 D“ (<em>diplopie, dysartrie, dysfagie, drop attacks, dysmetrie/ataxie</em> → centrální léze!).</li>\n</ul>\n\n<table class=\"data-table mt-2\">\n  <thead>\n    <tr>\n      <th>Znak</th>\n      <th>Periferní vestibulární syndrom (harmonický)</th>\n      <th>Centrální vestibulární syndrom (disharmonický)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Charakter a intenzita vertiga</strong></td>\n      <td>Prudké rotační vertigo, výrazná nauzea a zvracení</td>\n      <td>Mírnější nebo neurčité vertigo, dominuje těžká ataxie trupu a chůze</td>\n    </tr>\n    <tr>\n      <td><strong>Charakter nystagmu</strong></td>\n      <td><strong>Jednosměrný</strong> horizontálně-torzní (rychlá složka bije <em>od strany léze</em>, zesiluje při pohledu ve směru rychlé složky – Alexanderův zákon)</td>\n      <td><strong>Měnící směr</strong> dle pohledu (<em>gaze-evoked</em>), čistě vertikální (<em>downbeat / upbeat</em>) nebo čistě torzní</td>\n    </tr>\n    <tr>\n      <td><strong>Vliv zrakové fixace</strong></td>\n      <td><strong>Zraková fixace nystagmus výrazně tlumí</strong> (demaskuje se Frenzelovými brýlemi)</td>\n      <td>Zraková fixace nystagmus <strong>netlumí</strong> (nebo jej dokonce zesiluje)</td>\n    </tr>\n    <tr>\n      <td><strong>Směr úchylek (Hautant, Unterberger, pád)</strong></td>\n      <td><strong>Harmonický:</strong> všechny tonické úchylky i pád směřují shodně <em>ke straně léze</em> (ve směru pomalé složky nystagmu)</td>\n      <td><strong>Disharmonický:</strong> úchylky a nystagmus spolu nekorelují, těžká posturální instabilita</td>\n    </tr>\n    <tr>\n      <td><strong>Sluchové / kmenové příznaky</strong></td>\n      <td>Mohou být sluchové příznaky (tinitus, hypakuze), <strong>žádné kmenové/mozečkové příznaky</strong></td>\n      <td>Sluch obvykle normální (výjimka infarkt AICA!), často přítomny <strong>kmenové či mozečkové příznaky</strong></td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "2. Protokol HINTS u akutního vestibulárního syndromu a Hlavní etiologie vertiga",
          "content": "<div class=\"highlight-box\">\n  <h4>Protokol HINTS u Akutního vestibulárního syndromu (AVS) – Vestibulární neuronitida vs. Iktus zadní jámy!</h4>\n  <p>U pacienta s kontinuálním akutním vertigem, nystagmem a zvracením je tříkrokové vyšetření <strong>HINTS</strong> v prvních 24–48 hodinách <strong>citlivější pro odhalení iktu mozečku či mozkového kmene než časná difuzní MRI mozku</strong>! Na centrální (cévní) příčinu upozorňuje <strong>jakýkoli z následujících 3 znaků (INFARCT)</strong>:</p>\n  <ol>\n    <li><strong>HI – Head Impulse Test (Halmagyiho test):</strong> Prudké otočení hlavy o 15–20° ke straně při fixaci pohledu na nos vyšetřujícího. U periferní vestibulární neuronitidy je vestibulookulární reflex (VOR) na postižené straně vyhaslý → oči ujedou s hlavou a následně udělají <em>korekční sakádu</em> zpět (patologický HIT). <strong>NORMÁLNÍ Head Impulse Test (bez korekční sakády) u pacienta s akutním kontinuálním vertigem svědčí pro CENTRÁLNÍ lézi (iktus)!</strong></li>\n    <li><strong>N – Nystagmus:</strong> Nystagmus měnící směr při pohledu vlevo a vpravo (<em>direction-changing gaze-evoked nystagmus</em>) nebo vertikální nystagmus = centrální léze.</li>\n    <li><strong>TS – Test of Skew (zakrývací test):</strong> Vertikální přesmyk (skew deviation) očního bulbu při střídavém zakrývání očí = centrální léze v kmeni či mozečku.</li>\n  </ol>\n</div>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Hlavní periferní příčiny vertiga</h4>\n    <ul>\n      <li><strong>BPPV (nejčastější příčina vertiga vůbec, ~25–30 %):</strong> sekundové polohové závratě bez sluchových příznaků.</li>\n      <li><strong>Vestibulární neuronitida:</strong> akutní jednostranný výpadek vestibulárního nervu (často po viróze); těžké kontinuální rotační vertigo po několik dní, harmonický periferní syndrom, pozitivní HIT, <strong>bez poruchy sluchu</strong>. Léčba: krátkodobě antivertiginóza (thiethylperazin, dimenhydrinát max. 2–3 dny, aby nebrzdila centrální kompenzaci!), krátký pulz kortikoidů (prednison) a časná vestibulární rehabilitace.</li>\n      <li><strong>Menièrova choroba (endolymfatický hydrops):</strong> triáda: 1) spontánní záchvaty rotačního vertiga trvající <strong>20 minut až 12 hodin</strong>, 2) fluktuující percepční nedoslýchavost (nejprve v hlubokých tónech), 3) tinitus a pocit plnosti/tlaku v uchu. Léčba: betahistin, neslaná dieta, diuretika, intratympanální kortikoidy/gentamicin.</li>\n      <li><strong>Labyrintitida</strong> (vertigo + hluchota po otitidě), <strong>vestibulární schwannom</strong> (pomalu progredující jednostranná hypakuze a tinitus, nerotační instabilita).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Hlavní centrální a nevestibulární příčiny</h4>\n    <ul>\n      <li><strong>Ischemická CMP v zadní jámě / vertebrobazilární TIA:</strong> okluze PICA (Wallenbergův syndrom – vertigo, Hornerův sy, dysfagie, zkřížená porucha čití), okluze AICA (iktus + hluchota z ischemie <em>a. labyrinthi</em>!), mozečkový infarkt či krvácení (riziko edému a komprese IV. komory!).</li>\n      <li><strong>Vestibulární migréna:</strong> nejčastější příčina spontánních epizodických závratí u mladších osob; epizody vertiga trvající 5 min až 72 h vázané na migrenózní anamnézu (často i bez současné bolesti hlavy, ale s fotofobií či zrakovou aurou).</li>\n      <li><strong>Roztroušená skleróza:</strong> demyelinizační plak v kmeni či mozečku.</li>\n      <li><strong>Nevestibulární příčiny:</strong> ortostatická hypotenze, srdeční arytmie, hypoglykemie, poléková toxicita (antiepileptika, antihypertenziva, aminoglykosidy), cervikogenní závrať, PPPD.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Benigní paroxysmální polohové vertigo (BPPV) – Vyšetření a Manévry",
          "content": "<p><strong>Patofyziologie:</strong> Uvolnění uhličitanových krystalků (<strong>otokonií / otolitů</strong>) z makuly utrikulu do endolymfy polokruhovitých kanálků – nejčastěji (<strong>85–90 %</strong>) do <strong>zadního (posteriorního) polokruhovitého kanálku</strong> (<em>kanalolitiáza</em>, vzácněji adherují na kupulu – <em>kupulolitiáza</em>; v 10 % je postižen horizontální kanálek). Při změně polohy hlavy v gravitačním poli krystalky rozvíří endolymfu a vyvolají prudkou, ale krátkou (<strong>10–40 sekund</strong>) rotační závrať (při ulehnutí, posazení, otočení na bok v posteli, záklonu hlavy).</p>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Diagnostický test pro zadní kanálek: Dix-Hallpikův manévr</h4>\n  <ol>\n    <li>Pacient sedí na vyšetřovacím lůžku s nataženýma nohama; vyšetřující otočí jeho hlavu o <strong>45° k vyšetřované straně</strong> (např. doprava).</li>\n    <li>Rychle, ale šetrně položí pacienta na záda tak, aby hlava přesahovala přes okraj lůžka v <strong>záklonu (extenzi) o 20–30° pod horizontálu</strong> (stále v rotaci 45° doprava).</li>\n    <li><strong>Pozitivní nález (potvrzuje BPPV zadního kanálku vpravo):</strong> po krátké <strong>latenci (2–5 sekund)</strong> se objeví prudké rotační vertigo a typický <strong>geotropní torzní nystagmus směrem vzhůru (upbeating)</strong> s <em>crescendo-decrescendo</em> průběhem, který odezní do <strong>60 sekund</strong> a při opakování testu slábne (unavitelnost / fatigabilita). (Pro horizontální kanálek se provádí <em>Supine Roll Test</em> – rotace hlavy o 90° vlevo a vpravo vleže na zádech).</li>\n  </ol>\n</div>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Epleyho repoziční manévr (pro zadní kanálek – úspěšnost &gt; 85–90 %)</h4>\n    <p>Pomalými po sobě jdoucími změnami polohy hlavy (každou polohu držíme <strong>30–60 sekund</strong> po odeznění závrati a nystagmu) přesuneme otokonie zadním kanálkem zpět do utrikulu:</p>\n    <ol>\n      <li><strong>Poloha 1:</strong> Pacient sedí, hlava otočena o <strong>45° k postižené straně</strong> (např. doprava) → položení na záda se záklonem hlavy o 20–30° (shodné s Dix-Hallpikovou polohou).</li>\n      <li><strong>Poloha 2:</strong> Plynulé otočení hlavy (stále v záklonu) o <strong>90° na zdravou stranu</strong> (45° doleva).</li>\n      <li><strong>Poloha 3:</strong> Pacient se přetočí na zdravý bok (levý) a hlavu otočí o dalších 90° tak, aby <strong>nos směřoval šikmo dolů k podlaze</strong> (45° pod horizontálu).</li>\n      <li><strong>Poloha 4:</strong> Pomalé posazení pacienta na okraj lůžka se skloněnou bradou k hrudníku na 1–2 minuty.</li>\n    </ol>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Sémontův uvolňovací manévr & Domácí cvičení</h4>\n    <p>Vhodný zejména při omezené pohyblivosti krční páteře nebo při kupulolitiáze:</p>\n    <ol>\n      <li><strong>Poloha 1:</strong> Pacient sedí na okraji lůžka, hlava je otočena o <strong>45° ke ZDRAVÉ straně</strong> (např. doleva při BPPV vpravo).</li>\n      <li><strong>Poloha 2:</strong> Rychlé položení pacienta na <strong>POSTIŽENÝ bok (pravý)</strong> tak, aby záhlaví spočívalo na lůžku a nos směřoval šikmo vzhůru (výdrž 1–2 minuty).</li>\n      <li><strong>Poloha 3:</strong> Prudký, plynulý přesun pacienta přes sed o <strong>180° na opačný (ZDRAVÝ, levý) bok</strong> bez změny postavení hlavy vůči trupu – nos nyní směřuje šikmo <strong>dolů k podložce</strong> (výdrž 1–2 minuty).</li>\n      <li><strong>Poloha 4:</strong> Pomalý návrat do sedu.</li>\n    </ol>\n    <p class=\"mt-2\"><em>Domácí cvičení:</em> Brandtova-Daroffova cvičení; pro horizontální kanálek se užívá Lempertův (<em>barbecue roll</em>) nebo Gufoniho manévr. <strong>Posudkové CAVE:</strong> Akutní vertigo a nekompenzovaná Menièrova choroba (zejména s Tumarkinovými otolitickými krizemi) vylučují řízení motorových vozidel (vyhláška č. 277/2004 Sb.).</p>\n  </div>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K11-1",
          "title": "Klinická kazuistika – Polohová závrať při ulehnutí do postele",
          "question": "54letá žena přichází pro 3 dny trvající záchvaty prudkého točení hlavy s nevolností, které trvají vždy asi 20–30 sekund a objevují se výhradně ráno při vstávání z postele, při ulehnutí a při otočení na pravý bok. Sluch má zcela normální, nebolí ji hlava a nemá žádné brnění ani dvojité vidění. Při Dix-Hallpikově manévru s hlavou otočenou vpravo se po 3sekundové latenci objeví prudké vertigo a geotropní torzní nystagmus směrem vzhůru, který za 25 sekund odezní.\n\nKlinický úkol: Stanovte diagnózu včetně postiženého kanálku, odůvodněte proč nepotřebuje CT mozku a popište kauzální léčbu.",
          "answer": "• Diagnóza: Benigní paroxysmální polohové vertigo (BPPV) pravého zadního (posteriorního) polokruhovitého kanálku (kanalolitiáza).\n• Zdůvodnění diagnostiky: Typická anamnéza krátkých sekundových závratí spouštěných změnou polohy hlavy bez sluchových či kmenových příznaků, potvrzená typickým obrazem při Dix-Hallpikově testu vpravo (latence 3 s, crescendo-decrescendo geotropní torzní-upbeating nystagmus odeznívající do 60 s). Při takto učebnicovém nálezu BPPV není indikováno CT ani MRI mozku ani antivertiginóza.\n• Kauzální terapie: Provedení Epleyho repozičního manévru (začínáme hlavou otočenou o 45° doprava v záklonu, poté otočení o 90° doleva, přetočení na levý bok s nosem šikmo k podlaze a posazení; v každé poloze setrváme 30–60 s) nebo Sémontova uvolňovacího manévru. Otokonie se přesunou zpět do utrikulu a potíže u > 85 % pacientů okamžitě ustoupí.",
          "keyPoints": [
            "Diagnóza: BPPV pravého zadního polokruhovitého kanálku.",
            "Potvrzení: Dix-Hallpikův manévr (latence, geotropní torzní-upbeating nystagmus < 60 s).",
            "Kauzální léčba: Epleyho repoziční manévr nebo Sémontův manévr (bez nutnosti léků či CT mozku)."
          ],
          "pearl": "U pacienta s akutním kontinuálním vertigem (AVS) platí zlaté pravidlo protokolu HINTS: NORMÁLNÍ Head Impulse Test (bez korekční sakády) znamená centrální cévní příhodu (iktus v zadní jámě), nikoliv benigní vestibulární neuronitidu!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K11-1",
        "front": "Co znamená protokol HINTS u akutního vestibulárního syndromu a který nález při Head Impulse Testu svědčí pro centrální iktus?",
        "back": "HINTS = Head Impulse Test, Nystagmus, Test of Skew. U periferní vestibulární neuronitidy je Head Impulse Test patologický (přítomna korekční sakáda). NORMÁLNÍ Head Impulse Test (bez korekční sakády) u pacienta s kontinuálním akutním vertigem svědčí pro CENTRÁLNÍ lézi (iktus mozečku nebo mozkového kmene)!",
        "hint": "Protokol HINTS a paradox normálního HIT u iktu."
      },
      {
        "id": "fc-K11-2",
        "front": "Jak se liší nystagmus u periferního a centrálního vestibulárního syndromu?",
        "back": "Periferní nystagmus je jednosměrný horizontálně-torzní (rychlá složka bije od strany léze), tlumí se zrakovou fixací a řídí se Alexanderovým zákonem. Centrální nystagmus mění směr podle směru pohledu (gaze-evoked), nebo je čistě vertikální či čistě torzní a zraková fixace jej netlumí.",
        "hint": "Směr nystagmu a vliv zrakové fixace."
      },
      {
        "id": "fc-K11-3",
        "front": "Jaká klinická triáda charakterizuje Menièrovu chorobu (endolymfatický hydrops)?",
        "back": "1) Spontánní ataky rotačního vertiga trvající 20 minut až 12 hodin, 2) fluktuující percepční nedoslýchavost (typicky v nízkých frekvencích), 3) tinitus a pocit plnosti či tlaku v postiženém uchu.",
        "hint": "Vestibulární i kochleární příznaky v záchvatech."
      },
      {
        "id": "fc-K11-4",
        "front": "Jak provedete Dix-Hallpikův test a jaký nález potvrzuje BPPV zadního polokruhovitého kanálku?",
        "back": "Pacienta v sedě s hlavou otočenou o 45° k vyšetřované straně rychle položíme na záda se záklonem hlavy o 20–30° pod horizontálu. Pozitivní nález: po latenci 2–5 s nastupuje prudké vertigo a geotropní torzně-vertikální (upbeating) nystagmus trvající < 60 s s unavitelností při opakování.",
        "hint": "Rotace hlavy 45°, záklon 20–30° a charakter nystagmu."
      },
      {
        "id": "fc-K11-5",
        "front": "Jaký je rozdíl mezi Epleyho a Sémontovým manévrem v léčbě BPPV zadního kanálku?",
        "back": "Epleyho manévr je postupný repoziční manévr (ze záklonu hlavy na postižené straně postupné otočení hlavy na zdravou stranu, přetočení na zdravý bok s nosem k zemi a posazení po 30–60 s v každé pozici). Sémontův manévr je rychlý uvolňovací manévr (z lehu na postiženém boku s nosem vzhůru prudký přesun o 180° na zdravý bok s nosem k podlaze).",
        "hint": "Postupná repozice vs. rychlý přesun z boku na bok."
      }
    ],
    "quiz": [
      {
        "id": "pq-K11-1",
        "question": "68letý hypertonik je přivezen pro 4 hodiny trvající prudké kontinuální vertigo, zvracení a neschopnost stát bez opory. Při vyšetření má horizontální nystagmus měnící směr při pohledu vlevo a vpravo a Head Impulse Test je normální. Jaký je nejpravděpodobnější závěr?",
        "options": [
          "Benigní paroxysmální polohové vertigo (BPPV)",
          "Centrální vestibulární syndrom – suspektní cévní mozková příhoda v zadní jámě lební (mozeček/kmen)",
          "Vestibulární neuronitida",
          "Menièrova choroba"
        ],
        "correctIndex": 1,
        "explanation": "Nystagmus měnící směr podle směru pohledu (gaze-evoked) a normální Head Impulse Test u pacienta s akutním kontinuálním vertigem jsou dle protokolu HINTS jasnými známkami centrální léze (iktu v zadní jámě)."
      },
      {
        "id": "pq-K11-2",
        "question": "Který polokruhovitý kanálek je nejčastěji postižen u benigního paroxysmálního polohového vertiga (BPPV)?",
        "options": [
          "Přední (superiorní) polokruhovitý kanálek",
          "Zadní (posteriorní) polokruhovitý kanálek (85–90 % případů)",
          "Horizontální polokruhovitý kanálek (95 % případů)",
          "BPPV nepostihuje polokruhovité kanálky, ale kochleu"
        ],
        "correctIndex": 1,
        "explanation": "Z anatomických důvodů (nejníže uložená poloha při ležení) se uvolněné otokonie v 85–90 % případů zachytí v zadním (posteriorním) polokruhovitém kanálku."
      },
      {
        "id": "pq-K11-3",
        "question": "Proč se u akutní vestibulární neuronitidy podávají tlumivá antivertiginóza (např. thiethylperazin, dimenhydrinát) pouze krátkodobě v prvních 2–3 dnech?",
        "options": [
          "Protože způsobují trvalou hluchotu",
          "Protože jejich dlouhodobé užívání tlumí a zpomaluje centrální vestibulární kompenzaci v CNS",
          "Protože vyvolávají rupturu bubínku",
          "Protože vedou k akutnímu hydrocefalu"
        ],
        "correctIndex": 1,
        "explanation": "Vestibulární supresiva tlumí aferentní signalizaci a při podávání delším než 2–3 dny brání mozkovému kmeni a mozečku v rozvoji centrální vestibulární kompenzace."
      }
    ]
  },
  {
    "id": "k10-bolesti-hlavy-a-obliceje",
    "number": 10,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q10",
    "title": "Bolesti hlavy a obličeje – akutní, subakutní, chronické – anamnéza, dif. dg. postup",
    "shortDesc": "Mezinárodní klasifikace ICHD-3 (primární, sekundární bolesti hlavy a obličejové neuralgie), strukturovaná anamnéza a časové dělení (akutní, subakutní, chronické), varovné příznaky SNOOP4, diagnostický algoritmus u urgentních stavů (SAB, temporální arteriitida, trombóza splavů, nitrolební hyper-/hypotenze) a přehled primárních cefalalgií (migréna, TTH, TACs, MOH) a obličejových bolestí.",
    "category": "bolesti_hlavy",
    "badge": "Bolesti hlavy & Obličeje",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q10",
        "title": "Bolesti hlavy a obličeje – diagnostický algoritmus a diferenciální diagnóza",
        "text": "Klasifikace bolestí hlavy dle ICHD-3, cílená anamnéza podle časového průběhu (akutní, subakutní a chronické cefalalgie a obličejové bolesti), varovné příznaky sekundárních cefalalgií (SNOOP4), diagnostický postup u urgentních stavů a diferenciální diagnóza primárních syndromů."
      },
      "sections": [
        {
          "title": "1. Klasifikace ICHD-3, Anamnéza a Časové rozdělení (Akutní, Subakutní, Chronické)",
          "content": "<p><strong>Klasifikace ICHD-3 (International Classification of Headache Disorders, 3rd ed.):</strong> dělí bolesti hlavy do 3 částí: 1) <strong>Primární bolesti hlavy</strong> (~90 % – samotná nemoc bez strukturální příčiny: migréna, tenzní bolest hlavy, trigemino-autonomní cefalalgie – TACs), 2) <strong>Sekundární bolesti hlavy</strong> (~10 % – symptom jiného onemocnění CNS či celkového stavu, často ohrožujícího život nebo zrak!), 3) <strong>Bolestivé kraniální neuropatie a obličejové bolesti</strong> (neuralgie trigeminu, glossopharyngeu, postherpetická neuralgie).</p>\n<ul>\n  <li><strong>Anamnéza bolesti hlavy a obličeje:</strong> rychlost nástupu (bleskový během sekundy vs. pozvolný), frekvence a délka trvání záchvatů, lokalizace (jednostranná hemikranie, orbitální, temporální, okcipitální, difuzní, obličejová V1–V3), charakter a intenzita (pulzující, tlaková/svíravá, šlehavá), provokační a úlevové faktory (poloha vleže/vestoje, Valsalvův manévr, fyzická aktivita, žvýkání, dotek trigger zóny), doprovodné příznaky (nauzea, fotofobie/fonofobie, kranioautonomní projevy – slzení, zarudnutí oka, kongesce nosu; aura, horečka, porucha zraku), podrobná <strong>léková anamnéza</strong> (četnost užívání analgetik a triptanů za měsíc!).</li>\n</ul>\n\n<table class=\"data-table mt-2\">\n  <thead>\n    <tr>\n      <th>Časový profil</th>\n      <th>Hlavní sekundární příčiny (vždy vyloučit jako první!)</th>\n      <th>Hlavní primární a obličejové syndromy</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Akutní bolest</strong><br><em>(sekundy až hodiny/dny)</em></td>\n      <td><strong>Subarachnoidální krvácení (SAB)</strong> (<em>thunderclap headache</em>), intracerebrální krvácení, disekce karotidy/vertebrální tepny, RCVS, apoplexie hypofýzy, akutní bakteriální/virová meningitida, akutní glaukomový záchvat, akutní sinusitida</td>\n      <td>Akutní ataka migrény (4–72 h), akutní záchvat cluster headache (15–180 min), primární námahová/koitální/kašlová bolest hlavy, akutní odontalgie</td>\n    </tr>\n    <tr>\n      <td><strong>Subakutní bolest</strong><br><em>(dny až týdny)</em></td>\n      <td><strong>Obrovskobuněčná (temporální) arteriitida (Horton)</strong> (&gt; 50 let!), trombóza mozkových žilních splavů (CVST), nitrolební tumor či absces, chronický subdurální hematom (cSDH), idiopatická intrakraniální hypertenze (IIH), spontánní intrakraniální hypotenze (SIH)</td>\n      <td>Subakutní kumulace záchvatů migrény či cluster periody, herpes zoster ophthalmicus</td>\n    </tr>\n    <tr>\n      <td><strong>Chronická bolest</strong><br><em>(měsíce až roky, ≥ 15 dní/měsíc)</em></td>\n      <td><strong>Bolest hlavy z nadužívání medikace (MOH)</strong>, chronická posttraumatická cefalea, cervikogenní bolest hlavy, chronická sinusitida</td>\n      <td>Chronická migréna, chronická tenzní bolest hlavy (TTH), hemicrania continua, neuralgie trigeminu, temporomandibulární dysfunkce (TMJ), perzistující idiopatická obličejová bolest</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "2. Varovné příznaky (SNOOP4) a Diagnostický postup u sekundárních cefalalgií",
          "content": "<div class=\"highlight-box\">\n  <h4>Varovné příznaky sekundárních bolestí hlavy – Mnemotechnika SNOOP4</h4>\n  <ul>\n    <li><strong>S – Systemic symptoms / disease:</strong> horečka, noční pocení, váhový úbytek, onkologické onemocnění, imunosuprese/HIV → meningitida, absces, metastázy, temporální arteriitida.</li>\n    <li><strong>N – Neurologic symptoms / signs:</strong> fokální deficit (paréza, afázie, Hornerův sy), edém papily n. II, meningeální syndrom, porucha vědomí, záchvat → CMP, tumor, hematom, neuroinfekce.</li>\n    <li><strong>O – Onset sudden (Thunderclap headache):</strong> bolest dosahující maxima během <strong>sekund až 1 minuty</strong> → <strong>SAB</strong>, disekce krční tepny, RCVS, CVST.</li>\n    <li><strong>O – Older age (&gt; 50 let):</strong> nově vzniklá bolest hlavy po 50. roce věku → <strong>temporální arteriitida</strong>, nitrolební tumor, cSDH.</li>\n    <li><strong>P – Pattern change / Progressive:</strong> změna charakteru dosavadních bolestí nebo denní progrese bez úlevy → tumor, cSDH, MOH.</li>\n    <li><strong>P – Postural dependency:</strong> zhoršení ve stoji/sedě s úlevou vleže (intrakraniální hypotenze – SIH) nebo zhoršení vleže ráno po probuzení (intrakraniální hypertenze).</li>\n    <li><strong>P – Precipitated by Valsalva / exertion:</strong> provokace kašlem, kýcháním, zvedáním břemen či koitem → aneuryzma, expanze zadní jámy, Chiariho malformace I.</li>\n  </ul>\n</div>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Diagnostický postup u akutních a subakutních stavů</h4>\n    <ul>\n      <li><strong>1. Fyzikální a neurologické vyšetření:</strong> TK, teplota, meningeální jevy, palpace <em>a. temporalis superficialis</em>, vyšetření hlavových nervů, <strong>oční pozadí</strong> (městnavá papila!), palpace výstupů n. V a TMJ kloubu.</li>\n      <li><strong>2. Blesková cefalea (suspektní SAB):</strong> statimové <strong>nativní CT mozku + CTA</strong> (v prvních 6 h senzitivita CT ~100 %). Při negativním CT a trvajícím podezření je <strong>obligátní lumbální punkce s odstupem 6–12 hodin</strong> ke spektrofotometrickému průkazu xantochromie (bilirubinu)!</li>\n      <li><strong>3. Pacient &gt; 50 let s bolestí spánku a čelistní klaudikací:</strong> statim <strong>FW, CRP, KO</strong> + duplexní UZ temporálních tepen (<em>halo sign</em>). Při podezření na temporální (Hortonovu) arteriitidu <strong>okamžitě podat vysokodávkovaný methylprednisolon i.v.</strong> ještě před biopsií tepny k prevenci ireverzibilní slepoty (AION)!</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Další zobrazovací a laboratorní indikace</h4>\n    <ul>\n      <li><strong>MRI mozku s kontrastem + MR venografie (MRV):</strong> metoda volby u subakutních a chronických bolestí hlavy s Red Flags, k vyloučení trombózy splavů (CVST – u mladých žen na HAK, léčba plnou antikoagulací LMWH i při venózním hemoragickém infarktu!), spontánní intrakraniální hypotenze (pachymeningeální sycení, <em>brain sag</em>), tumorů a Chiariho malformace.</li>\n      <li><strong>Oftalmologické a ORL/stomatologické konzilium:</strong> měření nitroočního tlaku (akutní glaukom s uzavřeným úhlem – tvrdý bulbus, mydriáza, zarudnutí oka), vyšetření paranazálních dutin, zubů a temporomandibulárního skloubení.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Přehled hlavních primárních cefalalgií a obličejových bolestí",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Jednotka</th>\n      <th>Lokalizace a charakter bolesti</th>\n      <th>Trvání a doprovodné příznaky</th>\n      <th>Akutní a profylaktická terapie</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Migréna (bez aury / s aurou)</strong></td>\n      <td>Jednostranná (60–70 %), pulzující, střední až silná intenzita, <strong>zhoršuje se běžnou fyzickou aktivitou</strong></td>\n      <td><strong>4–72 hodin</strong>; nauzea/zvracení, fotofobie a fonofobie; u 25–30 % aura (5–60 min, nejčastěji zrakový scintilační skotom)</td>\n      <td><em>Akutně:</em> NSAID (ibuprofen, ASA) + prokinetikum (metoklopramid), <strong>triptany</strong> (sumatriptan – kontraindikovány u ICHS/CMP!), <strong>gepanty</strong> (rimegepant – bez vazokonstrikce!). <em>Profylaxe:</em> metoprolol, topiramát, valproát (zákaz u žen fertilního věku!), kandesartan, <strong>anti-CGRP mAbs</strong> (erenumab, fremanezumab)</td>\n    </tr>\n    <tr>\n      <td><strong>Tenzní bolest hlavy (TTH)</strong></td>\n      <td>Oboustranná, tupá, tlaková/svíravá („obruč kolem hlavy“), mírná až střední, <strong>nezhoršuje se pohybem</strong></td>\n      <td>30 min až 7 dní; <strong>chybí nauzea a zvracení</strong>, max. mírná fotofobie nebo fonofobie (ne obojí)</td>\n      <td><em>Akutně:</em> jednoduchá analgetika (ibuprofen, paracetamol – omezit kvůli MOH!). <em>Profylaxe chronické TTH:</em> <strong>amitriptylin</strong>, fyzioterapie</td>\n    </tr>\n    <tr>\n      <td><strong>Cluster headache (TAC)</strong></td>\n      <td>Přísně jednostranná orbitální/temporální, krutá vrtavá bolest (muži 3–4:1), <strong>motorický neklid</strong></td>\n      <td><strong>15–180 minut</strong> (1–8× denně v periodách/clusterech, často v noci); <strong>ipsilaterální autonomní příznaky</strong> (slzení, zarudnutí oka, mióza/ptóza, kongesce nosu)</td>\n      <td><em>Akutně:</em> <strong>inhalace 100% O₂ (12–15 l/min)</strong> + <strong>sumatriptan 6 mg s.c.</strong> <em>Profylaxe:</em> <strong>verapamil</strong> (s kontrolou EKG), překlenutí prednisonem</td>\n    </tr>\n    <tr>\n      <td><strong>Bolest z nadužívání medikace (MOH)</strong></td>\n      <td>Difuzní denní bolest hlavy (≥ 15 dní/měsíc po dobu &gt; 3 měsíců)</td>\n      <td>Užívání triptanů/opioidů/kombinovaných analgetik <strong>≥ 10 dní/měsíc</strong> nebo jednoduchých analgetik <strong>≥ 15 dní/měsíc</strong></td>\n      <td>Okamžité vysazení (detoxikace) nadužívaného léku, edukace, nasazení adekvátní profylaxe</td>\n    </tr>\n    <tr>\n      <td><strong>Neuralgie n. trigeminus (a obličejové bolesti)</strong></td>\n      <td>Jednostranná šlehavá, elektrická bolest ve větvích <strong>V2 a V3</strong>, spouštěná lehkým dotykem (<em>trigger zóny</em>)</td>\n      <td><strong>Zlomky sekund až 2 minuty</strong>; mezi atakami bez bolesti; u klasické formy normální citlivost obličeje (neurovaskulární konflikt)</td>\n      <td>1. volba: <strong>karbamazepin</strong> nebo <strong>oxkarbazepin</strong>; při selhání mikrovaskulární dekomprese dle Jannetty nebo Leksellův gama nůž</td>\n    </tr>\n  </tbody>\n</table>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K10-1",
          "title": "Klinická kazuistika – Subakutní bolest hlavy a čelisti u seniora",
          "question": "73letá žena přichází pro 2 týdny nově vzniklou tupou bolest pravého spánku a citlivost pokožky hlavy při česání vlasů. Udává také únavu a bolest žvýkacích svalů při kousání rohlíku, která po přestání žvýkat ustoupí, a včera měla přechodné 2minutové zatmění před pravým okem. Sedimentace erytrocytů (FW) je 88 mm/h, CRP 64 mg/l.\n\nKlinický úkol: Stanovte suspektní diagnózu, popište mechanismus obličejové bolesti při jídle, uveďte nejzávažnější hrozící komplikaci a okamžitý léčebný krok.",
          "answer": "• Diagnóza: Obrovskobuněčná (temporální / Hortonova) arteriitida s rozvíjející se ischemií v povodí větví zevní i vnitřní karotidy.\n• Mechanismus bolesti při jídle: Čelistní klaudikace (jaw claudication) způsobená ischemií žvýkacích svalů při zánětlivém zúžení arteria maxillaris – jde o vysoce specifický příznak Hortonovy arteriitidy.\n• Nejzávažnější hrozící komplikace: Trvalá, ireverzibilní slepota v důsledku přední ischemické neuropatie optiku (AION) při okluzi zadních ciliárních arterií (přechodné zatmění před pravým okem je varovnou prodromální známkou – amaurosis fugax!).\n• Okamžitý léčebný krok: NEODKLADNÉ podání vysokodávkovaných kortikosteroidů – methylprednisolon 500–1000 mg i.v. denně po dobu 3 dnů s následným přechodem na perorální prednison (1 mg/kg/den). Léčbu zahajujeme IHNED bez čekání na ultrazvuk temporálních tepen (halo sign) nebo biopsii a. temporalis superficialis (biopsie zůstává pozitivní ještě 1–2 týdny po zahájení kortikoidů)!",
          "keyPoints": [
            "Diagnóza: Obrovskobuněčná (temporální / Hortonova) arteriitida s čelistní klaudikací.",
            "Riziko: Ireverzibilní oslepnutí z přední ischemické neuropatie optiku (AION).",
            "Urgentní léčba: Okamžitá aplikace vysokých dávek kortikoidů (methylprednisolon i.v.) BEZ čekání na biopsii tepny!"
          ],
          "pearl": "U každého pacienta nad 50 let s nově vzniklou bolestí hlavy nebo spánku vždy vyšetřete FW a CRP – včasné podání kortikoidů u temporální arteriitidy zachrání zrak!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K10-1",
        "front": "Jak se liší migréna od tenzní bolesti hlavy (TTH) v klinickém obraze?",
        "back": "Migréna je obvykle jednostranná, pulzující, střední až těžké intenzity, zhoršuje se rutinní fyzickou aktivitou a je provázena nauzeou/zvracením a současně fotofobií i fonofobií. TTH je oboustranná, tupá/svíravá ('obruč kolem hlavy'), mírná až střední, běžnou aktivitou se nezhoršuje a chybí nauzea i zvracení.",
        "hint": "Charakter bolesti, vliv pohybu a vegetativní doprovod."
      },
      {
        "id": "fc-K10-2",
        "front": "Jaká jsou kritéria diagnózy bolesti hlavy z nadužívání medikace (MOH)?",
        "back": "Cefalalgie přítomná ≥ 15 dní v měsíci po dobu > 3 měsíců u pacienta s preexistující primární bolestí hlavy, vzniklá v důsledku pravidelného užívání triptanů, opioidů či kombinovaných analgetik ≥ 10 dní/měsíc nebo jednoduchých analgetik ≥ 15 dní/měsíc.",
        "hint": "Pravidlo 15 dní bolesti a 10 vs. 15 dní léků po dobu > 3 měsíců."
      },
      {
        "id": "fc-K10-3",
        "front": "Jak se léčí akutní záchvat Cluster headache a jaký lék je lékem 1. volby v jeho profylaxi?",
        "back": "Akutní ataka: inhalace 100% kyslíku obličejovou maskou s rezervoárem (12–15 l/min po 15–20 min) a/nebo sumatriptan 6 mg s.c. Profylaxe periody: verapamil ve vyšších dávkách (240–960 mg/den s kontrolou EKG) s krátkodobým překlenutím prednisonem.",
        "hint": "100% kyslík, s.c. triptan a verapamil."
      },
      {
        "id": "fc-K10-4",
        "front": "Jaký je postup při podezření na trombózu mozkových žilních splavů (CVST), pokud je na CT přítomen venózní hemoragický infarkt?",
        "back": "Diagnózu potvrdí MR venografie (MRV) nebo CT venografie (CTV). Lékem volby je okamžitá plná terapeutická antikoagulace (LMWH nebo nefrakcionovaný heparin) – přítomnost sekundárního venózního hemoragického infarktu NENÍ kontraindikací antikoagulace!",
        "hint": "Antikoagulace i při venózním hemoragickém infarktu."
      },
      {
        "id": "fc-K10-5",
        "front": "Proč u pacientů s ischemickou chorobou srdeční nebo po CMP nesmíme podat triptany a jakou moderní alternativu volíme?",
        "back": "Triptany (agonisté 5-HT1B/1D) způsobují vazokonstrikci nejen meningeálních, ale i koronárních a mozkových tepen. Bezpečnou moderní alternativou jsou gepanty (rimegepant – antagonista CGRP receptoru) nebo ditany (lasmiditan – agonista 5-HT1F), které nemají vazokonstrikční účinek.",
        "hint": "Vazokonstrikční efekt 5-HT1B receptorů a gepanty/ditany."
      }
    ],
    "quiz": [
      {
        "id": "pq-K10-1",
        "question": "Který příznak patří mezi varovné 'Red Flags' (SNOOP4) u bolesti hlavy a vyžaduje okamžité vyloučení subarachnoidálního krvácení?",
        "options": [
          "Mírná tupá bolest v týle po celodenní práci u počítače",
          "Bleskově vzniklá krutá bolest hlavy (thunderclap headache) dosahující maxima do 1 minuty",
          "Pulzující hemikranie se zrakovou aurou opakující se 1× měsíčně od puberty",
          "Tlaková bolest v obou spáncích ustupující po jedné tabletě ibuprofenu"
        ],
        "correctIndex": 1,
        "explanation": "Thunderclap headache (blesková bolest hlavy dosahující maximální intenzity během sekund až 1 minuty) je klíčovým varovným signálem ruptury intrakraniálního aneuryzmatu (SAB), cervikální disekce nebo RCVS."
      },
      {
        "id": "pq-K10-2",
        "question": "33letá žena s migrénou užívá poslední půlrok zolmitriptan a kombinovaná analgetika s kodeinem 14 dní v měsíci a stěžuje si, že ji hlava bolí již téměř denně (22 dní v měsíci). Co je zásadním prvním krokem léčby?",
        "options": [
          "Navýšit dávku kombinovaných analgetik s kodeinem na každodenní užívání",
          "Vysazení (detoxikace) nadužívaných akutních léků, edukace o MOH a nasazení preventivní profylaxe migrény",
          "Indikovat neurochirurgickou mikrovaskulární dekompresi",
          "Podat intravenózní trombolýzu"
        ],
        "correctIndex": 1,
        "explanation": "Pacientka rozvinula bolest hlavy z nadužívání medikace (MOH). Kauzální léčbou je úplné vysazení nadužívané akutní medikace a zavedení profylaktické léčby migrény."
      },
      {
        "id": "pq-K10-3",
        "question": "Který lék je nejúčinnější specifickou akutní léčbou záchvatu Cluster headache kromě subkutánního sumatriptanu?",
        "options": [
          "Inhalace 100% kyslíku obličejovou maskou s rezervoárem průtokem 12–15 l/min po dobu 15–20 minut",
          "Perorální paracetamol 500 mg",
          "Karbamazepin 200 mg p.o.",
          "Betahistin 24 mg p.o."
        ],
        "correctIndex": 0,
        "explanation": "Inhalace 100% kyslíku s vysokým průtokem (12–15 l/min) maskou s rezervoárem přeruší akutní záchvat cluster headache během 15 minut u více než 70 % pacientů."
      }
    ]
  },
  {
    "id": "k09-neuralgicka-bolest-akutni-chronicka",
    "number": 9,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q09",
    "title": "Neuralgická bolest – akutní a chronická, anamnéza, klinické příznaky, škála, etiologie, dif. dg. postup",
    "shortDesc": "Definice neuropatické a neuralgické bolesti (IASP/NeuPSIG), patofyziologie (ektopické výboje, periferní a centrální senzitizace), klinický obraz (alodynie, hyperalgezie, trigger zóny vs. pálivá bolest), diagnostické škály (DN4, painDETECT, LANSS, VAS/NRS), akutní a chronické jednotky (neuralgie trigeminu, glosofaryngeu, herpes zoster a postherpetická neuralgie, diabetická neuropatie, KRBS, talamická bolest) a farmakoterapie.",
    "category": "bolesti_hlavy",
    "badge": "Neuralgická & Neuropatická bolest",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q09",
        "title": "Neuralgická a neuropatická bolest – diagnostika a terapie",
        "text": "Patofyziologie neuralgické a neuropatické bolesti, klinické pozitivní a negativní senzitivní fenomény, validované diagnostické dotazníky a škály (DN4, painDETECT, LANSS, VAS/NRS), diferenciální diagnostika akutních a chronických syndromů (neuralgie n. V a n. IX, postherpetická neuralgie, bolestivá polyneuropatie, KRBS, centrální bolest) a algoritmus farmakoterapie."
      },
      "sections": [
        {
          "title": "1. Definice, Patofyziologie a Klinický obraz (Akutní vs. Chronická)",
          "content": "<p><strong>Definice (IASP / NeuPSIG):</strong> <strong>Neuropatická bolest</strong> je bolest vznikající jako přímý důsledek léze nebo onemocnění somatosenzorického nervového systému (periferního nebo centrálního). <strong>Neuralgie</strong> označuje bolest v inervační oblasti konkrétního periferního či hlavového nervu nebo míšního kořene (typicky záchvatovitou, šlehavou). Nutno ji odlišit od bolesti <em>nociceptivní</em> (fyziologická aktivace nociceptorů při poškození tkáně) a <em>nociplastické</em> (alterace nocicepce bez prokazatelného tkáňového či nervového poškození, např. fibromyalgie). Hranicí mezi <strong>akutní</strong> a <strong>chronickou</strong> bolestí je doba trvání <strong>3 měsíce</strong>.</p>\n<ul>\n  <li><strong>Patofyziologie:</strong> na periferii vznikají v demyelinizovaných či poškozených axonech <strong>ektopické výboje</strong> (up-regulace napěťově řízených Na⁺ kanálů) a <strong>efaptický přenos</strong> (přeskok vzruchů mezi sousedními vlákny). Následuje <strong>periferní senzitizace</strong> (snížení prahu dráždivosti nociceptorů) a <strong>centrální senzitizace</strong> v zadním rohu míšním (aktivace NMDA receptorů, fenomén <em>wind-up</em>, oslabení descendentní inhibiční kontroly bolesti z mozkového kmene).</li>\n  <li><strong>Anamnéza a charakteristické klinické příznaky:</strong>\n    <ul>\n      <li><em>Pozitivní senzitivní symptomy:</em> paroxysmální šlehavá/elektrizující bolest (neuralgie trigeminu), trvalá pálivá/palčivá bolest (kauzalgie, postherpetická neuralgie, <em>burning feet</em>), <strong>alodynie</strong> (bolest vyvolaná běžným nebolestivým podnětem – např. dotekem oděvu, přikrývky či závanem větru), <strong>hyperalgezie</strong> (nepřiměřeně silná bolestivá odpověď na mírně bolestivý podnět), <strong>hyperpatie</strong> (opožděná, explozivní a přetrvávající bolestivá reakce na opakované podněty), dysestezie a parestezie.</li>\n      <li><em>Negativní senzitivní symptomy:</em> hypestezie, anestezie, termoanestezie nebo pallhypestezie v anatomicky odpovídající distribuci nervu, kořene či dráhy CNS!</li>\n      <li><em>Spoušťové zóny (trigger zones):</em> okrsky kůže či sliznice, jejichž lehký mechanický dotek vyvolá bleskový záchvat bolesti (typické pro neuralgii n. V).</li>\n    </ul>\n  </li>\n</ul>"
        },
        {
          "title": "2. Diagnostické škály a Algoritmus vyšetření (NeuPSIG)",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Validované dotazníky a Škály bolesti</h4>\n    <ul>\n      <li><strong>DN4 (Douleur Neuropathique 4):</strong> nejpoužívanější 10položkový screeningový dotazník (7 anamnestických příznaků: pálení, bolestivý chlad, elektrické výboje, mravenčení, píchání, necitlivost, svědění + 3 položky z fyzikálního vyšetření: hypestezie na dotek, hypestezie na vpich, mechanická alodynie). Skóre <strong>≥ 4 z 10 bodů</strong> s vysokou senzitivitou a specificitou potvrzuje neuropatickou složku bolesti.</li>\n      <li><strong>painDETECT:</strong> pacientský dotazník (0–38 bodů; skóre ≥ 19 svědčí pro pravděpodobnou neuropatickou bolest, ≤ 12 ji vylučuje).</li>\n      <li><strong>LANSS</strong> (<em>Leeds Assessment of Neuropathic Symptoms and Signs</em>).</li>\n      <li><strong>Kvantifikace intenzity bolesti:</strong> <strong>VAS</strong> (vizuální analogová škála 0–100 mm) nebo <strong>NRS</strong> (numerická škála 0–10) – slouží ke sledování efektu terapie.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Diagnostický postup (Stupně jistoty dle NeuPSIG)</h4>\n    <ol>\n      <li><strong>Klinické vyšetření citlivosti (senzitivní mapování):</strong> vyšetření lehkého dotyku (štětička/vata – dynamická mechanická alodynie), bolesti (špendlík – <em>pinprick</em>), tepla a chladu (zkumavky / Tip-Therm) a vibrace (kalibrovaná ladička 128 Hz).</li>\n      <li><strong>Elektrofyziologie a QST:</strong> <strong>EMG / kondukční studie (ENG)</strong> prokáží lézi silných myelinizovaných vláken (u izolované neuropatie tenkých vláken – <em>small-fiber neuropathy</em> – je však EMG normální!); kvantitativní testování citlivosti (<strong>QST</strong>) nebo <strong>kožní biopsie</strong> s hodnocením hustoty intraepidermálních nervových vláken (IENFD).</li>\n      <li><strong>Zobrazovací a laboratorní metody:</strong> <strong>MRI mozku a kmene</strong> (vyloučení neurovaskulárního konfliktu, RS či tumoru u kraniálních neuralgií), MRI páteře (radikulopatie), laboratoř (glykemie/HbA1c, vitamin B₁₂, TSH, elektroforéza bílkovin).</li>\n    </ol>\n  </div>\n</div>"
        },
        {
          "title": "3. Hlavní nosologické jednotky (Akutní a Chronické neuralgie / neuropatické syndromy)",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Jednotka</th>\n      <th>Etiologie a patogeneze</th>\n      <th>Klinický obraz a diferenciální diagnóza</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Neuralgie n. trigeminus (Tic douloureux)</strong></td>\n      <td><em>Klasická (primární):</em> neurovaskulární konflikt (komprese kořene n. V kličkou <em>a. cerebelli superior</em> v REZ). <em>Sekundární:</em> plak RS (mladí pacienti!), tumor mostomozečkového koutu</td>\n      <td>Paroxysmy šlehavé, elektrické bolesti ve větvích <strong>V2 a V3</strong> trvající <strong>sekundy až 2 min</strong>, spouštěné dotykem tváře, žvýkáním či čištěním zubů. U klasické formy chybí senzitivní deficit!</td>\n    </tr>\n    <tr>\n      <td><strong>Neuralgie n. glossopharyngeus (n. IX)</strong></td>\n      <td>Neurovaskulární komprese n. IX/X, tumory krku/tonsily, elongovaný <em>processus styloideus</em> (Eagleův sy)</td>\n      <td>Krutá šlehavá bolest v kořeni jazyka, tonsile, hltanu a hluboko v uchu, vyvolaná polykáním, kašlem či zíváním. <strong>CAVE: Může vyvolat vagovou bradykardii až synkopu!</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Akutní herpes zoster a Postherpetická neuralgie (PHN)</strong></td>\n      <td>Reaktivace <em>Varicella-Zoster viru (VZV)</em> v dorzálním spinálním gangliu nebo <em>ganglion trigeminale</em> (V1 – <em>herpes zoster ophthalmicus</em>)</td>\n      <td><em>Akutní fáze:</em> bolest v dermatomu následovaná za 2–4 dny výsevem puchýřků (léčba aciclovir/valaciclovir do 72 h!). <strong>PHN:</strong> pálivá a šlehavá bolest přetrvávající <strong>&gt; 3 měsíce po zhojení exantému</strong> s těžkou mechanickou alodynií (nesnese dotek košile).</td>\n    </tr>\n    <tr>\n      <td><strong>Bolestivá diabetická polyneuropatie (DSPN)</strong></td>\n      <td>Mikroangiopatie <em>vasa nervorum</em> a metabolické poškození tenkých C a Aδ vláken u DM 1. i 2. typu</td>\n      <td>Symetrické pálivé bolesti plosek nohou (<em>burning feet</em>) zhoršující se v noci v klidu, ponožková hypestezie, vyhaslý RŠA.</td>\n    </tr>\n    <tr>\n      <td><strong>Komplexní regionální bolestivý syndrom (KRBS / CRPS)</strong></td>\n      <td><em>Typ I (Sudeckova dystrofie):</em> po traumatu/fraktuře bez léze velkého nervu. <em>Typ II (kauzalgie):</em> po přímém poranění periferního nervu</td>\n      <td>Neúměrná pálivá bolest akra (Budapešťská kritéria) + <strong>vazomotorické, sudomotorické a trofické změny</strong> (otok, změna barvy a teploty kůže, hyperhidróza/anhidróza, lesklá kůže, osteoporóza).</td>\n    </tr>\n    <tr>\n      <td><strong>Centrální bolest po CMP (Dejerineův-Roussyho sy)</strong></td>\n      <td>Ischemická či hemoragická léze talamu (VPL) nebo spinotalamické dráhy</td>\n      <td>Kontralaterální hemihypestézie s rozvojem kruté spontánní pálivé bolesti a alodynie s odstupem týdnů po iktu.</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "4. Farmakoterapie a Intervenční léčba neuralgické bolesti",
          "content": "<div class=\"highlight-box\">\n  <h4>Zásady léčby neuropatické a neuralgické bolesti (Guidelines NeuPSIG / EAN)</h4>\n  <p><strong>Zlaté pravidlo:</strong> Běžná analgetika a nesteroidní antiflogistika (paracetamol, ibuprofen, diklofenak) jsou u neuropatické bolesti <strong>neúčinná</strong>! Léky titrujeme postupně do klinického efektu a hodnotíme alespoň 4–6 týdnů.</p>\n  <ul>\n    <li><strong>1. Lék 1. volby u neuralgie trigeminu (a glosofaryngeu):</strong> blokátory napěťově řízených sodíkových kanálů – <strong>Karbamazepin</strong> (200–1200 mg/den; pozor na hyponatrémii, leukopenii, interakce CYP450 a kožní reakce u HLA-B*1502) nebo <strong>Oxkarbazepin</strong> (300–1800 mg/den). Při selhání farmakoterapie: neurochirurgická <strong>mikrovaskulární dekomprese dle Jannetty</strong> nebo stereotaktická radiochirurgie (Leksellův gama nůž).</li>\n    <li><strong>2. Léky 1. linie u obecné neuropatické bolesti (PHN, diabetická neuropatie, radikulopatie, centrální bolest):</strong>\n      <ul>\n        <li><strong>Gabapentinoidy (ligandy α₂δ podjednotky Ca²⁺ kanálů):</strong> <strong>Pregabalin</strong> (150–600 mg/den ve 2 dávkách) nebo <strong>Gabapentin</strong> (900–3600 mg/den ve 3 dávkách).</li>\n        <li><strong>Antidepresiva SNRI:</strong> <strong>Duloxetin</strong> (60–120 mg/den) nebo <strong>Venlafaxin</strong> (150–225 mg/den).</li>\n        <li><strong>Tricyklická antidepresiva (TCA):</strong> <strong>Amitriptylin</strong> (10–75 mg na noc) – vysoce účinný, ale u seniorů limitován anticholinergními nežádoucími účinky (retence moči, glaukom, ortostatická hypotenze, arytmie).</li>\n      </ul>\n    </li>\n    <li><strong>3. Lokální léčba u ohraničené periferní neuropatické bolesti (zejména PHN):</strong> <strong>5% lidokainové náplasti</strong> (Versatis) nebo <strong>8% kapsaicinové náplasti</strong> (Qutenza – reverzibilní defunkcionalizace TRPV1 nociceptorů na 3 měsíce).</li>\n    <li><strong>4. CAVE & Posudková hlediska:</strong> Chronická neztišitelná bolest vede k sekundární depresi, poruchám spánku a pracovní neschopnosti; při titraci gabapentinoidů, amitriptylinu či karbamazepinu je nutné pacienta poučit o ospalosti a závratích s dočasným omezením řízení motorových vozidel.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K09-1",
          "title": "Klinická kazuistika – Postherpetická neuralgie",
          "question": "76letý muž přichází pro 5 měsíců trvající krutou, nepřetržitou pálivou bolest s občasnými šlehavými výboji na pravé straně hrudníku v úrovni dermatomu Th6, kde před půl rokem prodělal pásový opar (herpes zoster). Udává, že nesnese ani dotek bavlněného trička na kůži a v noci kvůli bolesti nespí. Při vyšetření jsou v dermatomu Th6 vpravo patrné bledé jizvičky po zhojených puchýřcích, snížená citlivost na vpich špendlíkem a výrazná bolest při lehkém přejetí štětičkou po kůži. V dotazníku DN4 dosahuje 7 bodů.\n\nKlinický úkol: Stanovte diagnózu, pojmenujte vyšetřený senzitivní fenomén při dotyku štětičkou a navrhněte cílenou systémovou i lokální terapii.",
          "answer": "• Diagnóza: Chronická postherpetická neuralgie (PHN) v dermatomu Th6 vpravo (bolest přetrvávající > 3 měsíce po zhojení akutního herpes zoster, potvrzena skóre DN4 = 7 bodů).\n• Pojmenování klinických fenoménů: Bolest vyvolaná lehkým přejetím štětičkou (nebolestivým mechanickým podnětem) je dynamická mechanická alodynie; snížená citlivost na vpich je hypalgezie.\n• Systémová farmakoterapie 1. volby: Vzhledem k věku 76 let se vyhneme amitriptylinu (anticholinergní nežádoucí účinky u seniorů!) a nasadíme gabapentinoid – Pregabalin (zahájit nízkou dávkou 25–75 mg na noc s pomalou titrací podle tolerance) nebo Duloxetin (30–60 mg ráno).\n• Lokální cílená terapie: Vzhledem k přesně ohraničenému hrudnímu dermatomu je ideální přidat 5% lidokainovou náplast (aplikace 12 hodin denně na intaktní kůži) nebo jednorázovou aplikaci 8% kapsaicinové náplasti ve specializovaném centru léčby bolesti.",
          "keyPoints": [
            "Diagnóza: Chronická postherpetická neuralgie (PHN) v dermatomu Th6 (trvání > 3 měsíce, DN4 ≥ 4).",
            "Klinický fenomén: Dynamická mechanická alodynie (bolest při lehkém dotyku štětičkou).",
            "Terapie u seniora: Pregabalin nebo duloxetin (vyhnout se amitriptylinu!) + lokální 5% lidokainová nebo 8% kapsaicinová náplast."
          ],
          "pearl": "U seniorů s neuropatickou bolestí vždy preferujte pregabalin, duloxetin nebo lokální náplasti (5% lidokain / 8% kapsaicin) před amitriptylinem, který u starších pacientů vyvolává delirium, retenci moči a ortostatické pády!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K09-1",
        "front": "Jaký je rozdíl mezi alodynií, hyperalgezií a hyperpatií?",
        "back": "Alodynie = bolest vyvolaná běžným nebolestivým podnětem (dotek oděvu, štětičky). Hyperalgezie = nepřiměřeně silná bolestivá reakce na mírně bolestivý podnět. Hyperpatie = opožděná, explozivní a dlouze přetrvávající bolestivá odpověď na opakované podněty v oblasti se zvýšeným prahem čití.",
        "hint": "Tři pozitivní senzitivní fenomény u neuropatické bolesti."
      },
      {
        "id": "fc-K09-2",
        "front": "Jak se používá dotazník DN4 (Douleur Neuropathique 4) a jaká hodnota svědčí pro neuropatickou bolest?",
        "back": "DN4 má 10 položek (7 příznaků z anamnézy – pálení, chlad, elektrické výboje, mravenčení, píchání, necitlivost, svědění + 3 nálezy z vyšetření – hypestezie na dotek, hypestezie na vpich, mechanická alodynie). Skóre ≥ 4 z 10 bodů potvrzuje neuropatickou složku bolesti.",
        "hint": "10 položek a prahové skóre 4 body."
      },
      {
        "id": "fc-K09-3",
        "front": "Jaký je lék 1. volby u neuralgie trigeminu a jaké lékové skupiny jsou 1. linií u ostatních neuropatických bolestí?",
        "back": "U neuralgie trigeminu jsou lékem 1. volby blokátory sodíkových kanálů – karbamazepin nebo oxkarbazepin. U ostatních neuropatických bolestí (PHN, diabetická polyneuropatie, radikulopatie) jsou 1. linií gabapentinoidy (pregabalin, gabapentin), SNRI (duloxetin, venlafaxin) a tricyklická antidepresiva (amitriptylin).",
        "hint": "Karbamazepin vs. pregabalin / duloxetin / amitriptylin."
      },
      {
        "id": "fc-K09-4",
        "front": "Jak odlišíte klasickou neuralgii trigeminu od sekundární neuralgie trigeminu?",
        "back": "Klasická neuralgie je způsobena neurovaskulárním konfliktem (komprese n. V kličkou a. cerebelli superior), mezi záchvaty je pacient zcela bez bolesti a objektivní citlivost obličeje i korneální reflex jsou normální. Sekundární neuralgie (např. RS u mladého pacienta, tumor mostomozečkového koutu) má často trvalejší bolest a objektivní senzitivní výpadek na obličeji.",
        "hint": "Přítomnost objektivního senzitivního deficitu a věk pacienta."
      },
      {
        "id": "fc-K09-5",
        "front": "Co je komplexní regionální bolestivý syndrom (KRBS / CRPS) a jak se liší typ I od typu II?",
        "back": "KRBS je chronická, nepřiměřeně silná pálivá bolest akra končetiny spojená s vazomotorickými, sudomotorickými a trofickými změnami kůže, otokem a osteoporózou (Budapešťská kritéria). Typ I (Sudeckova dystrofie) vzniká po traumatu či imobilizaci bez léze velkého nervu; typ II (kauzalgie) vzniká po prokázaném poranění periferního nervu.",
        "hint": "Sudeckova dystrofie vs. kauzalgie."
      }
    ],
    "quiz": [
      {
        "id": "pq-K09-1",
        "question": "Který z následujících léků je lékem první volby u pacienta s nově diagnostikovanou klasickou neuralgií nervus trigeminus?",
        "options": [
          "Ibuprofen 400 mg 3× denně",
          "Karbamazepin (nebo oxkarbazepin)",
          "Sumatriptan 50 mg p.o.",
          "Paracetamol 1000 mg"
        ],
        "correctIndex": 1,
        "explanation": "Karbamazepin (a oxkarbazepin) blokují napěťově řízené sodíkové kanály, tlumí ektopické výboje v demyelinizovaném kořeni n. V a jsou zlatým standardem farmakoterapie neuralgie trigeminu."
      },
      {
        "id": "pq-K09-2",
        "question": "Jaký je hlavní klinický znak, který odlišuje neuralgii nervus glossopharyngeus (n. IX) od neuralgie trigeminu?",
        "options": [
          "Bolest vystřeluje do čela a horního víčka",
          "Bolest je lokalizována v kořeni jazyka, tonsile, hltanu a hluboko v uchu, je spouštěna polykáním a může být provázena vagovou bradykardií až synkopou",
          "Bolest je vždy oboustranná a tupá",
          "Je vždy provázena obrnou okohybných nervů"
        ],
        "correctIndex": 1,
        "explanation": "Neuralgie n. IX postihuje tonsilární lůžko, kořen jazyka a ucho, provokuje se polykáním a iritace přes n. vagus může vyvolat těžkou bradykardii až asystolickou synkopu."
      },
      {
        "id": "pq-K09-3",
        "question": "Kdy hovoříme o postherpetické neuralgii (PHN) po prodělaném pásovém oparu?",
        "options": [
          "Pokud bolest trvá déle než 24 hodin po výsevu puchýřků",
          "Pokud neuropatická bolest v postiženém dermatomu přetrvává déle než 3 měsíce po zhojení kožního exantému",
          "Pouze tehdy, když pacient nemá žádné kožní projevy",
          "Pokud bolest ustoupí do 7 dnů bez léčby"
        ],
        "correctIndex": 1,
        "explanation": "Postherpetická neuralgie je definována jako neuropatická bolest přetrvávající déle než 3 měsíce po zhojení akutního herpetického výsevu v příslušném dermatomu."
      }
    ]
  },
  {
    "id": "k08-porucha-citlivosti",
    "number": 8,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q08",
    "title": "Porucha citlivosti – anamnéza, topická diagnostika, etiologie, navržení diagnostického postupu",
    "shortDesc": "Neuroanatomie somatosenzorických drah (lemniskální systém zadních provazců vs. anterolaterální spinotalamický systém vs. trigeminotalamická dráha), anamnéza a systematické vyšetření citlivosti, kompletní topická diagnostika od periferního nervu a kořene přes míšní disociované syndromy, mozkový kmen a talamus až po parietální kůru a funkční poruchy, etiologie a indikace pomocných metod.",
    "category": "senzitivita_micha_kmen",
    "badge": "Poruchy citlivosti & Topická dg.",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q08",
        "title": "Porucha citlivosti – anatomie, topická diagnostika a diagnostický postup",
        "text": "Trojneuronová organizace drah povrchového (protopatického) a hlubokého (epikritického) čití, metodika vyšetření citlivosti u lůžka, kompletní topická diagnostika od periferní mononeuropatie a plexopatie přes disociované míšní syndromy (syringomyelický, tabický, Brown-Séquardův), kmen a talamus až po parietální kortex a návrh diagnostického postupu."
      },
      "sections": [
        {
          "title": "1. Neuroanatomie somatosenzorických drah a Vyšetření citlivosti",
          "content": "<p>Veškerá somatosenzorická aferentace probíhá v <strong>trojneuronovém řetězci</strong> z periferie do primární somatosenzorické kůry (<em>gyrus postcentralis</em>, Brodmannovy areje 3, 1, 2):</p>\n<ul>\n  <li><strong>1. Anterolaterální systém (<em>tractus spinothalamicus lateralis et anterior</em> – protopatické čití: bolest, teplota, hrubý dotyk):</strong> volná nervová zakončení → tenká vlákna Aδ a C → 1. neuron ve spinálním gangliu → 2. neuron v zadním rohu míšním (<em>substantia gelatinosa</em>) → <strong>axony se kříží ihned v míše v <em>commissura alba anterior</em></strong> (v rozsahu 1–2 segmentů kraniálně) → stoupají v kontralaterálním anterolaterálním provazci do 3. neuronu v <em>ncl. ventralis posterolateralis (VPL) thalami</em> → <em>crus posterius capsulae internae</em> → <em>gyrus postcentralis</em>.</li>\n  <li><strong>2. Lemniskální systém (dráha zadních provazců – epikritické a hluboké čití: vibrace, polohocit, pohybocit, dvoubodová diskriminace):</strong> mechanoreceptory → silná myelinizovaná vlákna Aβ → 1. neuron ve spinálním gangliu → vstupují do <strong>ipsilaterálních zadních provazců bez křížení</strong>: mediálně <em>fasciculus gracilis (Golli)</em> z dolní poloviny těla (od Th6 kaudálně) a laterálně <em>fasciculus cuneatus (Burdachi)</em> z horní poloviny těla (nad Th6) → 2. neuron v <em>ncl. gracilis et cuneatus</em> v prodloužené míše → <strong>křížení jako <em>decussatio lemnisci medialis</em></strong> → <em>lemniscus medialis</em> → 3. neuron ve VPL jádře thalamu → <em>gyrus postcentralis</em>.</li>\n  <li><strong>3. Trigeminotalamická dráha (obličej):</strong> větve V1, V2, V3 → <em>ganglion trigeminale (Gasseri)</em> → <em>ncl. principalis n. V</em> (taktilní čití) a <em>ncl. spinalis n. V</em> (bolest a teplota – sahá až do C2) → křížení jako <em>lemniscus trigeminalis</em> → VPM jádro thalamu → dolní část <em>gyrus postcentralis</em>.</li>\n</ul>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Anamnéza a Metodika klinického vyšetření citlivosti u lůžka</h4>\n  <ul>\n    <li><strong>Anamnéza:</strong> charakter obtíží (negativní výpadkové příznaky – hypestezie, necitlivost, „chůze jako po vatičce“ vs. pozitivní iritační příznaky – parestezie, dysestezie, alodynie, radikulární bolest), lokalizace a šíření (disto-proximálně ponožkovitě vs. v dermatomu vs. polovina těla), časový průběh (akutní CMP vs. subakutní RS/karence vs. chronická polyneuropatie), komorbidity (diabetes mellitus, alkoholismus, malabsorpce/veganství, onkologická léčba).</li>\n    <li><strong>Zásady vyšetření:</strong> vyšetřujeme se zavřenýma očima pacienta, symetricky srovnáváme pravou a levou stranu, postupujeme od distálních částí k proximálním a při podezření na míšní lézi hledáme ostrou <strong>senzitivní hladinu na trupu</strong> (orientační body: <strong>C4</strong> klíčky, <strong>Th4</strong> prsní bradavky, <strong>Th10</strong> pupek, <strong>Th12</strong> třísla, <strong>S3–S5</strong> perianogenitální krajina).</li>\n    <li><strong>Vyšetřované modality:</strong> taktilní čití (dotyk štětičkou/vatou), algické čití (ostrý/tupý podnět – špendlík), termické čití (zkumavky se studenou a teplou vodou / Tip-Therm), vibrační čití / pallestezie (kalibrovaná ladička 128 Hz nad kostními prominencemi – patologické &lt; 5/8), polohocit (statestezie) a pohybocit (kinestezie) na palci nohy a ruky, Rombergův test a kortikální čití (stereognozie, grafestezie, dvoubodová diskriminace, fenomén extinkce při současném dotyku obou stran).</li>\n  </ul>\n</div>"
        },
        {
          "title": "2. Topická diagnostika poruch citlivosti (od periferie po mozkovou kůru)",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Anatomická úroveň léze</th>\n      <th>Distribuce a charakter poruchy citlivosti</th>\n      <th>Typické příklady a klinické koreláty</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>1. Periferní nerv (mononeuropatie)</strong></td>\n      <td>Ostře ohraničený výpadek všech modalit v anatomické inervační zóně daného nervu</td>\n      <td><em>N. medianus</em> (1.–3. prst), <em>n. ulnaris</em> (4.–5. prst), <em>n. cutaneus femoris lateralis</em> (<strong>meralgia paraesthetica</strong> – pálení a hypestezie zevní strany stehna při útlaku pod <em>lig. inguinale</em>)</td>\n    </tr>\n    <tr>\n      <td><strong>2. Nervový plexus (plexopatie)</strong></td>\n      <td>Výpadek zahrnující oblast více periferních nervů a více míšních segmentů</td>\n      <td>Brachiální plexopatie (horní C5–C6 vs. dolní C8–Th1 + Hornerův sy), lumbosakrální plexopatie (diabetická amyotrofie, retroperitoneální hematom)</td>\n    </tr>\n    <tr>\n      <td><strong>3. Zadní míšní kořen (radikulopatie)</strong></td>\n      <td>Pruhovitý výpadek v konkrétním <strong>dermatomu</strong> (překryv sousedních kořenů!) + kořenová bolest</td>\n      <td>Komprese kořenů C5–C8 (HKK) nebo L4–S1 (DKK) výhřezem disku či osteofytem</td>\n    </tr>\n    <tr>\n      <td><strong>4. Difuzní periferní nervy (polyneuropatie)</strong></td>\n      <td>Symetrická distální distribuce typu <strong>„ponožek a rukavic“</strong> (<em>length-dependent</em>)</td>\n      <td>Diabetická, alkoholická, toxická (chemoterapie) polyneuropatie; u <em>neuropatie tenkých vláken (small-fiber)</em> izolovaná ztráta bolesti a tepla při normálním EMG!</td>\n    </tr>\n    <tr>\n      <td><strong>5. Mícha – Kompletní transverzální léze</strong></td>\n      <td>Oboustranný výpadek <strong>všech modalit</strong> od dermatomu léze kaudálně (ostrá <strong>senzitivní hladina</strong>)</td>\n      <td>Míšní trauma, transverzální myelitida, epidurální metastáza (MSCC); při lézi <em>conus medullaris / cauda equina</em> <strong>sedlovitá anestezie (S3–S5)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>6. Mícha – Syringomyelická disociace</strong></td>\n      <td>Ztráta vnímání <strong>bolesti a teploty</strong> při <strong>zachovalém hlubokém čití a jemném dotyku</strong> (plášťovitá distribuce)</td>\n      <td>Léze centrální šedi míchy (<em>commissura alba anterior</em>) – <strong>syringomyelie</strong>, intramedulární tumor, centrální míšní kontuze</td>\n    </tr>\n    <tr>\n      <td><strong>7. Mícha – Tabická disociace</strong></td>\n      <td>Ztráta <strong>vibrace, polohocitu a diskriminace</strong> (senzorická ataxie, Romberg +++) při <strong>zachovalé bolesti a teplotě</strong></td>\n      <td>Léze zadních provazců míšních – <strong>funikulární myelóza (deficit vit. B₁₂)</strong>, <em>tabes dorsalis</em> (neurosyfilis), deficit mědi, Friedreichova ataxie</td>\n    </tr>\n    <tr>\n      <td><strong>8. Mícha – Brown-Séquardův sy & a. spinalis ant.</strong></td>\n      <td><em>Hemisekce (Brown-Séquard):</em> ipsilaterálně ztráta hlubokého čití + kontralaterálně ztráta bolesti/tepla od 1–2 segmenty níže.<br><em>A. spinalis anterior:</em> bilaterální ztráta bolesti/tepla se <strong>zachováním zadních provazců</strong></td>\n      <td>Bodné poranění, RS, extramedulární tumor (Brown-Séquard); míšní infarkt po operaci aorty (<em>a. spinalis anterior</em>)</td>\n    </tr>\n    <tr>\n      <td><strong>9. Mozkový kmen (alternující hemihypestezie)</strong></td>\n      <td><strong>Zkřížená porucha citlivosti:</strong> ipsilaterálně na obličeji (<em>ncl. spinalis n. V</em>) + kontralaterálně na těle (<em>tr. spinothalamicus</em>)</td>\n      <td><strong>Wallenbergův syndrom</strong> (okluze PICA / <em>a. vertebralis</em>) – porucha bolesti a tepla na stejnostranné tváři a protilehlé polovině těla</td>\n    </tr>\n    <tr>\n      <td><strong>10. Talamus (Dejerineův-Roussyho sy)</strong></td>\n      <td>Kontralaterální <strong>hemihypestezie všech modalit</strong> na tváři, trupu i končetinách</td>\n      <td>Talamický infarkt/hemoragie – často následováno krutou spontánní talamickou bolestí, alodynií a senzorickou hemiataxií</td>\n    </tr>\n    <tr>\n      <td><strong>11. Parietální kortex (gyrus postcentralis)</strong></td>\n      <td><strong>Korová porucha čití kontralaterálně:</strong> astereognozie, agrafestezie, porucha dvoubodové diskriminace, senzitivní extinkce</td>\n      <td>CMP v povodí ACM, parietální tumor; základní vnímání bolesti a hrubého dotyku zůstává zachováno!</td>\n    </tr>\n    <tr>\n      <td><strong>12. Funkční (neorganická) porucha čití</strong></td>\n      <td>Přesné dělení přes střední čáru, ostré cirkulární hranice („jako ponožka/rukavice bez přechodu“), vibrace ladičky udává různě vpravo a vlevo na jedné kosti (sternum, čelo)</td>\n      <td>Funkční neurologická porucha (FND / konverzní syndrom)</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Etiologie a Navržení diagnostického postupu",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Hlavní etiologické skupiny</h4>\n    <ul>\n      <li><strong>Vaskulární:</strong> ischemická a hemoragická CMP (kortex, capsula interna, talamus, kmen – Wallenberg, mícha – <em>a. spinalis anterior</em>).</li>\n      <li><strong>Demyelinizační a zánětlivé:</strong> roztroušená skleróza (často první ataka ve formě senzitivních příznaků – Lhermitteův příznak, polovina těla), transverzální myelitida, GBS / CIDP, neuroborelióza, herpes zoster, neurosyfilis.</li>\n      <li><strong>Kompresivní a traumatické:</strong> výhřezy meziobratlových plotének, spondylóza, úžinové syndromy (CTS, meralgia paraesthetica), míšní a intrakraniální tumory, syringomyelie.</li>\n      <li><strong>Metabolické, toxické a karenční:</strong> diabetes mellitus, deficit vitaminu B₁₂ a mědi, chronický alkoholismus, chemoterapie (oxaliplatina, paklitaxel), urémie.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Navržení racionálního diagnostického postupu</h4>\n    <ol>\n      <li><strong>Krok 1 – Topická lokalizace z klinického nálezu:</strong> určí, zda cílíme na PNS (nerv/kořen/polyneuropatie) nebo CNS (mícha/kmen/mozek).</li>\n      <li><strong>Krok 2 – Neurozobrazování (při podezření na lézi CNS či kořene):</strong> <strong>MRI mozku</strong> (talamus, kmen, parietální lalok, demyelinizační plaky RS) nebo <strong>MRI příslušného úseku páteře a míchy</strong> (senzitivní hladina na trupu, disociované míšní syndromy, radikulopatie).</li>\n      <li><strong>Krok 3 – Elektrofyziologie (při podezření na lézi PNS či zadních provazců):</strong> <strong>ENG/EMG</strong> (senzitivní neurografie SNAP odliší axonální a demyelinizační lézi; u pregangliové kořenové léze jsou SNAP normální, zatímco u postgangliové plexopatie/neuropatie jsou SNAP snížené!), <strong>somatosenzorické evokované potenciály (SEP)</strong> (ověří vedení zadními provazci a lemniskálním systémem).</li>\n      <li><strong>Krok 4 – Laboratoř, likvor a speciální testy:</strong> glykemie/HbA1c, vitamin B₁₂, kyselina metylmalonová, homocystein, TSH, elektroforéza séra, sérologie boreliózy/syfilis; lumbální punkce (OCB u RS, albuminocytologická disociace u GBS); <strong>QST / kožní biopsie</strong> při podezření na neuropatii tenkých vláken.</li>\n    </ol>\n  </div>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K08-1",
          "title": "Klinická kazuistika – Topická diagnostika disociované poruchy citlivosti",
          "question": "34letý muž udává, že si při vaření opakovaně spálil prsty levé ruky o horký hrnec, aniž by cítil bolest nebo horko. Při vyšetření zjišťujete vyhaslé vnímání bolesti (špendlík) a teploty (zkumavky) na levém rameni a celé levé horní končetině (dermatomy C4–Th1), zatímco jemný dotyk, vibrační čití ladičkou i polohocit prstů jsou na této končetině plně normální.\n\nKlinický úkol: Pojmenujte tento typ poruchy citlivosti, určete přesnou anatomickou lokalizaci léze a uveďte nejpravděpodobnější etiologii a zobrazovací metodu volby.",
          "answer": "• Pojmenování poruchy: Syringomyelická disociace čití (selektivní ztráta algického a termického čití při zachování hlubokého a taktilního čití).\n• Přesná anatomická lokalizace: Centrální šeď krční míchy v segmentech C4–Th1 s postižením křížících se vláken tractus spinothalamicus v commissura alba anterior (nebo v zadním rohu krční míchy vlevo), zatímco dorzálně uložené zadní provazce (fasciculus cuneatus) jsou intaktní.\n• Nejpravděpodobnější etiologie: Cervikální syringomyelie (často asociovaná s Chiariho malformací I. typu) nebo intramedulární expanze krční míchy (např. ependymom).\n• Diagnostický postup: Indikace magnetické rezonance (MRI) krční míchy a kraniocervikálního přechodu (s podáním kontrastní látky k vyloučení tumoru) – prokáže intramedulární tekutinovou kavitu (syrinx) a případný sestup mozečkových tonzil pod foramen magnum.",
          "keyPoints": [
            "Typ poruchy: Syringomyelická disociace čití (ztráta bolesti a tepla při intaktní propriocepci a dotyku).",
            "Lokalizace: Centrální šeď krční míchy (commissura alba anterior / zadní roh C4–Th1).",
            "Vyšetření volby: MRI krční míchy a kraniocervikálního přechodu (syringomyelie, Chiari I)."
          ],
          "pearl": "U každého pacienta s poruchou čití v kombinaci s 'čistým' EMG (normální SNAP) myslete buď na pregangliovou kořenovou lézi (zadní kořen), nebo na izolovanou neuropatii tenkých vláken (small-fiber neuropathy), kterou potvrdí až QST nebo kožní biopsie!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K08-1",
        "front": "Kde se kříží vlákna dráhy zadních provazců (epikritické/hluboké čití) a kde vlákna spinotalamického traktu (bolest a teplota)?",
        "back": "Vlákna zadních provazců (fasciculus gracilis et cuneatus) stoupají ipsilaterálně a kříží se až v prodloužené míše (decussatio lemnisci medialis). Vlákna tractus spinothalamicus se kříží ihned v míše v commissura alba anterior (1–2 segmenty nad vstupem).",
        "hint": "Rozdílná etáž křížení obou hlavních senzitivních drah."
      },
      {
        "id": "fc-K08-2",
        "front": "Jak se liší syringomyelická disociace čití od tabické disociace čití?",
        "back": "Syringomyelická disociace (léze centrální šedi míchy / commissura alba anterior) = ztráta bolesti a teploty při zachovalém hlubokém čití a jemném dotyku. Tabická disociace (léze zadních provazců – např. deficit vit. B12, tabes dorsalis) = ztráta vibrace a polohocitu se senzorickou ataxií při zachovalém vnímání bolesti a tepla.",
        "hint": "Centrální šeď míchy vs. zadní provazce míšní."
      },
      {
        "id": "fc-K08-3",
        "front": "Jaké orientační dermatomy na trupu slouží k rychlému určení senzitivní hladiny při míšní lézi?",
        "back": "C4 = oblast klíčních kostí; Th4 = úroveň prsních bradavek; Th10 = úroveň pupku; Th12 = tříselné vazy; S3–S5 = perianogenitální krajina (sedlovitá oblast).",
        "hint": "Klíčky, bradavky, pupek, třísla a sedlovitá oblast."
      },
      {
        "id": "fc-K08-4",
        "front": "Jak se projeví korová porucha citlivosti při lézi kontralaterálního parietálního laloku (gyrus postcentralis)?",
        "back": "Primární vnímání bolesti a hrubého dotyku je zachováno, ale vázne korové zpracování: astereognozie (nepozná předmět hmatem), agrafestezie (nerozpozná čísla psaná na kůži), porucha dvoubodové diskriminace a senzitivní extinkce při současném dotyku obou stran.",
        "hint": "Zachované základní čití, ale výpadek diskriminačních a gnostických funkcí."
      },
      {
        "id": "fc-K08-5",
        "front": "Co je meralgia paraesthetica a který nerv je při ní postižen?",
        "back": "Čistě senzitivní mononeuropatie způsobená útlakem nervus cutaneus femoris lateralis pod ligamentum inguinale (např. při obezitě, těsném opasku či těhotenství). Projevuje se pálivou bolestí, mravenčením a hypestezií na zevní ploše stehna bez motorického deficitu.",
        "hint": "Útlak senzitivního nervu pod tříselným vazem."
      }
    ],
    "quiz": [
      {
        "id": "pq-K08-1",
        "question": "Pacient po bodném poranění hrudní páteře vpravo v úrovni Th8 má ztrátu polohocitu a vibračního čití na pravé dolní končetině a ztrátu vnímání bolesti a teploty na levé dolní končetině od úrovně Th10 níže. O jaký syndrom jde?",
        "options": [
          "Syndrom arteria spinalis anterior",
          "Brown-Séquardův syndrom (hemisekce míchy vpravo)",
          "Syringomyelický syndrom",
          "Talamický Dejerineův-Roussyho syndrom"
        ],
        "correctIndex": 1,
        "explanation": "Brown-Séquardův syndrom hemisekce míchy způsobuje homolaterální lézi zadních provazců (ztráta propriocepce a vibrace vpravo) a homolaterální přerušení již zkříženého spinotalamického traktu (ztráta bolesti a teploty kontralaterálně vlevo o 1–2 segmenty níže)."
      },
      {
        "id": "pq-K08-2",
        "question": "Při vyšetření pacienta s podezřením na funkční (neorganickou) poruchu citlivosti zjišťujete ostrou hranici hypestezie přesně ve střední čáře obličeje a trupu a rozdílné vnímání vibrací ladičky na pravé a levé polovině sterna. Proč tento nález svědčí pro neorganickou etiologii?",
        "options": [
          "Protože senzitivní inervace kůže se ve střední čáře fyziologicky překrývá a kostní vedení vibrací ladičky na jedné kosti (sternum, čelo) je fyzikálně totožné na obou stranách",
          "Protože sternum je inervováno pouze z levé hemisféry",
          "Protože tento nález je patognomonický pro Wallenbergův syndrom",
          "Protože zadní provazce se kříží v přední komisuře"
        ],
        "correctIndex": 0,
        "explanation": "Přesné dělení poruchy čití přes střední čáru a rozdílné udávání vibrací na téže kosti (sternum, čelní kost) jsou klasickými příznaky funkční (neorganické) poruchy citlivosti."
      },
      {
        "id": "pq-K08-3",
        "question": "Který nález v kondukční senzitivní neurografii (SNAP) odliší postgangliovou lézi periferního nervu od pregangliové kořenové léze (radikulopatie)?",
        "options": [
          "U pregangliové kořenové léze zůstává amplituda SNAP normální (periferní axon spojený se spinálním gangliem nedegeneruje), zatímco u postgangliové léze amplituda SNAP klesá",
          "U kořenové léze jsou SNAP vždy zcela nevýbavné",
          "U mononeuropatie jsou SNAP vždy zvýšené",
          "SNAP se měří pouze při vyšetření očního pozadí"
        ],
        "correctIndex": 0,
        "explanation": "Těla 1. senzitivního neuronu leží ve spinálním gangliu mimo páteřní kanál. Při pregangliové lézi kořene (mezi gangliem a míchou) zůstává periferní výběžek spojen se svým tělem a amplituda SNAP je zachována."
      }
    ]
  }
];

// Příklad vložení do existujícího pole modulů v data.js:
// NEUROLOGY_DATA.modules.push(...NEW_NEUROLOGY_MODULES_8_12);