/**
 * Nové zkouškové otázky z neurologie (KNP9NE1L) – 4. dávka (dokončení: otázky 7–1)
 * Struktura odpovídá poli `NEUROLOGY_DATA.modules` v souboru `data.js`.
 *
 * Použité odborné zdroje:
 * 1. Bednařík J., Ambler Z., Růžička E. et al. Klinická neurologie – část obecná a část speciální I, II. Praha: Triton.
 * 2. Růžička E. et al. Neurologie. Praha: Triton, 2019. ISBN 978-80-7553-681-5.
 * 3. Ambler Z. Základy neurologie. 7. vyd. Praha: Galén, 2011. ISBN 978-80-7262-707-3.
 * 4. Růžička E., Roth J., Kaňovský P. et al. Extrapyramidová onemocnění / Parkinsonova nemoc a příbuzná onemocnění. Praha: Galén / Maxdorf.
 * 5. Bhatia K. P. et al. Consensus Statement on the classification of tremors from the task force on tremor of the International Parkinson and Movement Disorder Society (MDS). Mov Disord 2018; 33(1): 75–87.
 * 6. Albanese A. et al. Phenomenology and classification of dystonia: a consensus update. Mov Disord 2013; 28(7): 863–873.
 * 7. Shefner J. M. et al. A proposal for new diagnostic criteria for ALS (Gold Coast criteria). Clin Neurophysiol 2020; 131(8): 1975–1978.
 * 8. Van den Bergh P. Y. K. et al. European Academy of Neurology/Peripheral Nerve Society guideline on diagnosis and treatment of chronic inflammatory demyelinating polyradiculoneuropathy (CIDP). Eur J Neurol 2021.
 * 9. Gilhus N. E. et al. Myasthenia gravis. Nat Rev Dis Primers 2019; 5(1): 30.
 * 10. Vyhláška č. 277/2004 Sb. o stanovení zdravotní způsobilosti k řízení motorových vozidel a zákon č. 361/2000 Sb.
 */

const NEW_NEUROLOGY_MODULES_1_7 = [
  {
    "id": "k07-dystaxie-dystonie-chorea",
    "number": 7,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q07",
    "title": "Dystaxie, dystonie, chorea – topická diagnostika, etiologie, dif. dg. postup",
    "shortDesc": "Topická diagnostika, etiologie a diferenciálně diagnostický postup u tří klíčových pohybových poruch: dystaxie/ataxie (mozečková, senzorická zadněprovazcová a vestibulární; Friedreichova ataxie, SCA, paraneoplastická a toxická ataxie), dystonie (bazální ganglia, geste antagoniste, fokální dystonie, DYT1, dopa-responzivní Segawova dystonie, poléková dystonie, botulotoxin a DBS GPi) a chorea (striatum, Huntingtonova nemoc, Sydenhamova chorea, diabetická striatopatie, hemibalismus).",
    "category": "vysetreni_systemy",
    "badge": "Ataxie, Dystonie & Chorea",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q07",
        "title": "Dystaxie (ataxie), dystonie a chorea",
        "text": "Anatomicko-topická diagnostika, etiopatogeneze a systematický diferenciálně diagnostický a terapeutický postup u poruch koordinace pohybů (mozečková, senzorická a vestibulární ataxie) a hyperkinetických extrapyramidových syndromů (dystonie, chorea a hemibalismus)."
      },
      "sections": [
        {
          "title": "1. Dystaxie (Ataxie) – Topická diagnostika a Etiologie",
          "content": "<p><strong>Definice:</strong> <strong>Dystaxie (ataxie)</strong> je porucha časoprostorové koordinace, přesnosti a plynulosti volních pohybů při <strong>zachované svalové síle</strong> (není způsobena parézou). Podle anatomické lokalizace léze rozlišujeme tři základní typy:</p>\n<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Typ ataxie</th>\n      <th>Anatomická lokalizace</th>\n      <th>Klinický obraz a vyšetření u lůžka</th>\n      <th>Hlavní etiologie</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>1. Mozečková (cerebelární) ataxie</strong></td>\n      <td><strong>Archicerebellum</strong> (<em>lobus flocculonodularis</em>): rovnováha, nystagmus.<br><strong>Paleocerebellum</strong> (<em>vermis</em>): <strong>trunkální ataxie</strong> (titubace v sedu a stoji).<br><strong>Neocerebellum</strong> (hemisféry): <strong>homolaterální končetinová ataxie</strong></td>\n      <td>Široká báze chůze („opilecká chůze“), hypermetrie/dysmetrie (zkouška prst–nos, pata–koleno), adiadochokineze, intenční třes (graduje u cíle), skandovaná řeč, hypotonie, Stewartův-Holmesův rebound fenomén. <strong>Zavření očí stabilitu výrazně nezhorší!</strong></td>\n      <td><em>Akutní:</em> CMP mozečku/kmene (PICA, SCA), intoxikace (ethanol, fenytoin, karbamazepin, lithium), postinfekční cerebelitida (VZV), Wernickeova encefalopatie.<br><em>Subakutní:</em> RS, paraneoplastická degenerace mozečku (<strong>anti-Yo</strong> u ca prsu/ovaria, anti-Hu u SCLC).<br><em>Chronické:</em> alkoholová degenerace vermis, SCA, MSA-C</td>\n    </tr>\n    <tr>\n      <td><strong>2. Senzorická (zadněprovazcová) ataxie</strong></td>\n      <td>Zadní provazce míšní (<em>fasciculus gracilis et cuneatus</em>) nebo silná myelinizovaná Aβ vlákna PNS</td>\n      <td>Ztráta propriocepce a vibrace (ladička), „dupotavá“ tabetická chůze se zrakovou kontrolou země; <strong>dramatické zhoršení ve tmě a po zavření očí (pozitivní Rombergův příznak +++)!</strong></td>\n      <td><strong>Funikulární myelóza (deficit vit. B₁₂)</strong>, deficit mědi, <em>tabes dorsalis</em> (neurosyfilis), těžká senzorická polyneuropatie (CIDP, anti-Hu), <strong>Friedreichova ataxie</strong></td>\n    </tr>\n    <tr>\n      <td><strong>3. Vestibulární ataxie</strong></td>\n      <td>Periferní vestibulární labyrint, n. VIII nebo vestibulární jádra kmene</td>\n      <td>Rotační vertigo, jednosměrný horizontálně-torzní nystagmus, harmonické tonické úchylky (Hautant, Unterberger) konstantně ke straně léze</td>\n      <td>Vestibulární neuronitida, Menièrova choroba, labyrintitida, kmenová iCMP</td>\n    </tr>\n  </tbody>\n</table>\n<p class=\"mt-2\"><strong>Friedreichova ataxie (nejčastější hereditární ataxie):</strong> autozomálně recesivní expanze trinukleotidu GAA v genu <strong>FXN (frataxin)</strong> na chromozomu 9. Začátek před 25. rokem: kombinace spinocerebelární a senzorické ataxie, <strong>areflexie na DKK se současně pozitivním Babinským!</strong>, <em>pes cavus</em>, kyfoskolióza, <strong>hypertrofická kardiomyopatie</strong> (hlavní příčina úmrtí) a diabetes mellitus. Cílená terapie: <strong>omaveloxolon</strong>.</p>"
        },
        {
          "title": "2. Dystonie – Topická diagnostika, Klinický obraz a Etiologie",
          "content": "<p><strong>Definice a topika:</strong> <strong>Dystonie</strong> je hyperkinetická porucha charakterizovaná <strong>trvalými nebo intermitentními mimovolními svalovými kontrakcemi</strong> (ko-kontrakce agonistů a antagonistů), které vedou k abnormálním kroutivým pohybům a patologickým posturám. Topickým podkladem je dysfunkce <strong>bazálních ganglií (putamen, globus pallidus)</strong>, senzomotorického kortexu a cerebelo-thalamo-kortikálních sítí. Zhoršuje se stresem a volním pohybem, mizí ve spánku; typický je <strong>senzorický trik (<em>geste antagoniste</em>)</strong> – lehký dotyk určitého místa (např. brady) přechodně zmírní spasmus.</p>\n\n<div class=\"anatomy-grid mt-2\">\n  <div class=\"grid-item\">\n    <h4>Fokální a Segmentální dystonie (nejčastější v dospělosti)</h4>\n    <ul>\n      <li><strong>Cervikální dystonie (<em>torticollis spastica</em>):</strong> nejčastější fokální dystonie – mimovolní stáčení (tortikolis), úklon (laterokolis), předklon (antekolis) či záklon (retrokolis) hlavy s hypertrofií <em>m. sternocleidomastoideus</em> a <em>m. splenius capitis</em>.</li>\n      <li><strong>Blefarospazmus:</strong> oboustranné křečovité mimovolní svírání očních víček (může vést k funkční slepotě!). Kombinace blefarospazmu a oromandibulární dystonie = <strong>Meigeův syndrom</strong>.</li>\n      <li><strong>Oromandibulární a laryngeální dystonie (spazmodická dysfonie):</strong> přiškrcený, přerývaný hlas.</li>\n      <li><strong>Profesionální (úlohově specifické) křeče:</strong> <em>písařská křeč</em> (grafospazmus), křeč hudebníků (houslisté, klavíristé) – objevují se výhradně při dané činnosti.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Genetické a Sekundární / Polékové dystonie</h4>\n    <ul>\n      <li><strong>DYT1 (Oppenheimova torzní dystonie – gen <em>TOR1A</em>):</strong> AD dědičnost (neúplná penetrance); začátek v dětství na jedné DK s postupnou generalizací do těžké torzní dystonie trupu a končetin.</li>\n      <li><strong>Dopa-responzivní dystonie (Segawova nemoc – DYT5, gen <em>GCH1</em>):</strong> začátek v dětství na DKK, typická <strong>diurnální fluktuace</strong> (ráno téměř normální chůze, k večeru těžká dystonie a spasticita), dramatická a trvalá úprava po malých dávkách <strong>L-DOPA</strong> (<strong>CAVE: nutno vyzkoušet u každé dětské dystonie s nejasnou etiologií!</strong>).</li>\n      <li><strong>Akutní poléková dystonie:</strong> po antidopaminergních lécích (haloperidol, metoklopramid, thiethylperazin) – <strong>okulogyrické krize</strong> (křečovité stáčení očí vzhůru), torticollis, trismus; promptně ustoupí po i.v. anticholinergiku <strong>biperidenu</strong> (Akineton) nebo benzodiazepinu.</li>\n      <li><strong>Další sekundární příčiny:</strong> tardivní dystonie, perinatální asfyxie (dyskinetická DMO), <strong>Wilsonova choroba</strong> (<em>ATP7B</em>), neurodegenerace s akumulací železa v mozku (PKAN – <em>eye of the tiger sign</em> na MRI).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Chorea a Hemibalismus – Topická diagnostika, Etiologie a Dif. dg. postup",
          "content": "<p><strong>Definice a topika:</strong> <strong>Chorea</strong> se projevuje mimovolními, rychlými, arytmickými, nepředvídatelnými záškuby a kroutivými pohyby náhodně stěhujícími se po těle, které pacient často maskuje jako zdánlivě účelné pohyby (<strong>parakineze</strong>). Typická je svalová hypotonie, <em>trombonový/chameleoní jazyk</em> (motorická impersistence), <em>mlékařský stisk (milkmaid's grip)</em> a tančivá chůze. Topicky jde o dysfunkci <strong>striata (nucleus caudatus a putamen)</strong>. <strong>Hemibalismus</strong> (prudké, velkoamplitudové vrhací a máchavé pohyby proximálních pletenců jedné poloviny těla) vzniká lézí <strong>kontralaterálního nucleus subthalamicus (Luysi)</strong>.</p>\n<ul>\n  <li><strong>Hlavní etiologie chorey:</strong>\n    <ul>\n      <li><em>Genetické:</em> <strong>Huntingtonova nemoc</strong> (AD, expanze CAG ≥ 40 v genu <em>HTT</em> na 4p16.3, huntingtin, paternální anticipace, triáda: chorea + subkortikální demence + deprese/suicidální riziko; MRI: atrofie <em>caput nuclei caudati</em>), benigní hereditární chorea (<em>NKX2-1</em>), neuroakantocytóza.</li>\n      <li><em>Autoimunitní a parainfekční:</em> <strong>Sydenhamova chorea (<em>chorea minor</em>)</strong> (po streptokokové faryngitidě – kritérium revmatické horečky), SLE, antifosfolipidový syndrom.</li>\n      <li><em>Metabolické, vaskulární a polékové:</em> <strong>diabetická striatopatie</strong> (hemichorea-hemibalismus při neketoacidotické hyperglykemii – T1 hyperintenzita putamina na MRI!), <strong>chorea gravidarum</strong>, hypertyreóza, polycytemia vera, lakunární CMP v <em>ncl. subthalamicus</em> (hemibalismus), polékové dyskineze (L-DOPA u PN, tardivní dyskineze po neuroleptikách/metoklopramidu).</li>\n    </ul>\n  </li>\n</ul>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Diferenciálně diagnostický postup a Terapie</h4>\n  <ul>\n    <li><strong>Diagnostický postup:</strong> 1) Podrobná <em>rodinná a léková anamnéza</em> (neuroleptika, antiemetika, L-DOPA), prodělané infekty, těhotenství; 2) <strong>MRI mozku</strong> (atrofie <em>ncl. caudatus</em> u HD, léze mozečku/kmene u ataxie, ischemie STN u hemibalismu, signál putamina u diabetické striatopatie a Wilsonovy choroby); 3) <strong>Laboratoř:</strong> glykemie/HbA1c, TSH/fT4, vitamin B₁₂ a E, toxikologie/hladiny antiepileptik, ASLO/anti-DNáza B, ANA/antifosfolipidové protilátky, paraneoplastické protilátky (anti-Yo, anti-Hu), <strong>ceruloplazmin + měď v moči za 24 h + vyšetření rohovky na štěrbinové lampě</strong> (vyloučení Wilsonovy choroby u všech pacientů &lt; 40–50 let!); 4) <strong>Genetické testování</strong> (<em>HTT</em>, <em>FXN</em>, SCA panely, <em>TOR1A</em>).</li>\n    <li><strong>Terapie:</strong> <em>Dystonie:</em> fokální formy – <strong>lokální aplikace botulotoxinu A</strong> (1. volba!); generalizované formy – zkusit L-DOPA (Segawova nemoc), anticholinergika (trihexyfenidyl, biperiden), baklofen, u farmakorezistentních forem <strong>DBS globus pallidus internus (GPi)</strong>. <em>Chorea:</em> inhibitory VMAT2 (<strong>tetrabenazin</strong>, deutetrabenazin) nebo atypická neuroleptika (<strong>tiaprid</strong>, risperidon, olanzapin). <em>Posudkově:</em> těžká ataxie, generalizovaná dystonie či chorea vylučují řízení motorových vozidel (vyhláška č. 277/2004 Sb.).</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K07-1",
          "title": "Klinická kazuistika – Dětská dystonie s diurnální fluktuací",
          "question": "9letá dívka je přivedena rodiči pro rok se zhoršující kroutivé stáčení levé nohy dovnitř a chůzi po špičce s následným šířením křečí i na pravou dolní končetinu. Rodiče si všimli nápadného jevu: ráno po probuzení dívka chodí téměř normálně, ale během odpoledne a k večeru se stáčení nohou dramaticky zhoršuje. Původně byla vedena pod diagnózou spastické diplegie DMO, ačkoliv porod i MRI mozku byly zcela normální.\n\nKlinický úkol: Stanovte suspektní diagnózu, vysvětlete příčinu diurnální fluktuace a uveďte jaký diagnosticko-terapeutický test stav okamžitě vyřeší.",
          "answer": "• Suspektní diagnóza: Dopa-responzivní dystonie (Segawova nemoc – DYT5), nejčastěji způsobená mutací genu GCH1 (guanosintrifosfát-cyklohydroláza I) s poruchou syntézy tetrahydrobiopterinu a dopaminu.\n• Vysvětlení diurnální fluktuace: Během nočního spánku se částečně doplní malé zásoby dopaminu v nigrostriatálních zakončeních (proto je chůze ráno dobrá), během dne se však zásoby rychle vyčerpají a rozvíjí se těžká dystonie končetin.\n• Diagnosticko-terapeutický postup: Okamžitý terapeutický test s podáním nízké dávky Levodopy (L-DOPA s inhibitorem dekarboxylázy, např. 50–100 mg/den) – vede k dramatickému, téměř úplnému a trvalému vymizení dystonie během několika dnů (bez rozvoje pozdních dyskinezí)! Diagnózu následně potvrdíme genetickým vyšetřením genu GCH1.",
          "keyPoints": [
            "Diagnóza: Dopa-responzivní dystonie (Segawova nemoc – DYT5, gen GCH1).",
            "Klíčový znak: Diurnální fluktuace (ráno bez potíží, k večeru zhoršení) a normální MRI mozku (vylučuje DMO).",
            "Terapeutický test: Nízká dávka L-DOPA vede k úplné a trvalé úpravě hybnosti!"
          ],
          "pearl": "U každého dítěte či adolescenta s nevysvětlenou dystonií nebo 'atypickou DMO' s normálním nálezem na MRI musíte provést terapeutický test s nízkou dávkou L-DOPA k vyloučení Segawovy nemoci!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K07-1",
        "front": "Jak se liší postižení vermis cerebelli (paleocerebellum) od postižení mozečkové hemisféry (neocerebellum)?",
        "back": "Léze vermis cerebelli způsobuje trunkální (axiální) ataxii – titubace trupu v sedu a stoji a chůzi o široké bázi bez výrazné dysmetrie končetin. Léze mozečkové hemisféry způsobuje homolaterální končetinovou (apendikulární) ataxii (hypermetrie prst–nos, adiadochokineze, intenční třes).",
        "hint": "Axiální trupová vs. homolaterální končetinová ataxie."
      },
      {
        "id": "fc-K07-2",
        "front": "Co je to senzorický trik (geste antagoniste) a pro jakou poruchu hybnosti je charakteristický?",
        "back": "Jemný dotyk nebo lehký tlak prstem na určitou část těla (např. na bradu nebo tvář u cervikální dystonie), který přechodně zmírní nebo přeruší mimovolní svalový spasmus. Je patognomonickým znakem dystonie.",
        "hint": "Typický fenomén u cervikální dystonie (torticollis spastica)."
      },
      {
        "id": "fc-K07-3",
        "front": "Jaká metoda je léčbou 1. volby u fokálních a segmentálních dystonií (např. blefarospazmus, torticollis spastica)?",
        "back": "Lokální intramuskulární aplikace botulotoxinu A přímo do dystonických svalů (blokuje uvolňování acetylcholinu na nervosvalové ploténce; efekt nastupuje za několik dní a trvá 3–4 měsíce).",
        "hint": "Lokální chemodenervace postižených svalů."
      },
      {
        "id": "fc-K07-4",
        "front": "Jaký je rozdíl mezi choreou a hemibalismem z hlediska charakteru pohybu a anatomické lokalizace?",
        "back": "Chorea jsou rychlé, arytmické, kroutivé záškuby stěhující se po těle při dysfunkci striata (ncl. caudatus, putamen). Hemibalismus jsou prudké, velkoamplitudové vrhací a máchavé pohyby proximálních pletenců jedné poloviny těla při lézi kontralaterálního nucleus subthalamicus (Luysi).",
        "hint": "Striatum vs. nucleus subthalamicus Luysi."
      },
      {
        "id": "fc-K07-5",
        "front": "Jaká je kombinace reflexů na dolních končetinách u Friedreichovy ataxie a která orgánová komplikace nejčastěji ohrožuje život pacienta?",
        "back": "U Friedreichovy ataxie (AR mutace genu FXN pro frataxin) nacházíme paradoxní kombinaci vyhaslých šlachookosticových reflexů na DKK (areflexie z periferní axonální neuropatie) se současně pozitivním Babinského příznakem (léze kortikospinální dráhy). Hlavní příčinou úmrtí je hypertrofická kardiomyopatie.",
        "hint": "Areflexie + Babinski+ a kardiální komplikace."
      }
    ],
    "quiz": [
      {
        "id": "pq-K07-1",
        "question": "24letý muž dostal na pohotovosti intravenózně metoklopramid pro zvracení. Za 30 minut se u něj objevilo bolestivé mimovolní stočení krku na stranu a křečovité stáčení očních bulbů vzhůru (okulogyrická krize). O jaký stav jde a jaký lék podáte?",
        "options": [
          "Akutní poléková dystonie – podat intravenózně anticholinergikum biperiden (Akineton) nebo benzodiazepin",
          "Status epilepticus – podat fenytoin",
          "Maligní hypertermie – podat dantrolen",
          "Myastenická krize – podat pyridostigmin"
        ],
        "correctIndex": 0,
        "explanation": "Antidopaminergní léky (metoklopramid, haloperidol, thiethylperazin) mohou vyvolat akutní dystonickou reakci (torticollis, okulogyrické krize), která promptně odezní po parenterálním podání biperidenu nebo diazepamu."
      },
      {
        "id": "pq-K07-2",
        "question": "Která z následujících příčin subakutní mozečkové ataxie u 58leté ženy je spojena s přítomností onkoneurálních protilátek anti-Yo?",
        "options": [
          "Paraneoplastická cerebelární degenerace (nejčastěji při karcinomu ovaria nebo prsu)",
          "Dopa-responzivní Segawova dystonie",
          "Sydenhamova chorea",
          "Wilsonova choroba"
        ],
        "correctIndex": 0,
        "explanation": "Protilátky anti-Yo (anti-Purkinje cell cytoplasmic antibody type 1) jsou klasickým markerem paraneoplastické cerebelární degenerace asociované s gynekologickými karcinomy (ovarium, děloha) a karcinomem prsu."
      },
      {
        "id": "pq-K07-3",
        "question": "Který metabolický rozvrat může u staršího pacienta vyvolat akutní jednostrannou hemichoreu-hemibalismus s typickou T1 hyperintenzitou kontralaterálního putamina na MRI mozku?",
        "options": [
          "Těžká neketoacidotická hyperglykemie u dekompenzovaného diabetu mellitu (diabetická striatopatie)",
          "Mírná hyperkalcemie",
          "Deficit vitaminu C",
          "Hypocholesterolemie"
        ],
        "correctIndex": 0,
        "explanation": "Diabetická striatopatie (syndrom neketotické hyperglykemie s hemichoreou-hemibalismem) má patognomonickou T1 hyperintenzitu v kontralaterálním putaminu a odeznívá po normalizaci glykemie."
      }
    ]
  },
  {
    "id": "k06-rigidita-a-tres",
    "number": 6,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q06",
    "title": "Rigidita a třes – anamnéza, klinické vyšetření, diferenciální diagnostika, hlavní nosologické jednotky",
    "shortDesc": "Patofyziologie a vyšetření extrapyramidové rigidity (fenomén olověné trubky, Negroův příznak ozubeného kola, Fromentův manévr) a její diferenciální diagnostika (spasticita, paratonie, myotonie, Stiff-person syndrom, urgentní maligní neuroleptický a serotoninový syndrom); klasifikace třesu dle MDS (klidový vs. akční – posturální, kinetický, intenční) a hlavní nosologické jednotky (Parkinsonova nemoc, esenciální třes, zvýrazněný fyziologický třes, Wilsonova choroba, Holmesův třes).",
    "category": "neurodegenerace",
    "badge": "Rigidita & Třes",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q06",
        "title": "Rigidita a třes – vyšetření, diferenciální diagnostika a nosologie",
        "text": "Klinické vyšetření a rozlišení extrapyramidové rigidity od spasticity, paratonie a urgentních hypertonických stavů (maligní neuroleptický a serotoninový syndrom); klasifikace třesu podle MDS (klidový, posturální, kinetický, intenční) a diferenciální diagnostika hlavních nosologických jednotek."
      },
      "sections": [
        {
          "title": "1. Rigidita – Klinické vyšetření, Diferenciální diagnostika a Urgentní stavy",
          "content": "<p><strong>Definice a vyšetření rigidity:</strong> <strong>Rigidita</strong> je extrapyramidové zvýšení svalového tonu způsobené dysfunkcí bazálních ganglií (deficit dopaminu ve striatu → nadměrná inhibiční aktivita GPi/SNr). Projevuje se <strong>rovnoměrným plastickým odporem po celý rozsah pasivního pohybu v kloubu</strong>, který je <strong>nezávislý na rychlosti protažení</strong> a postihuje současně agonisty i antagonisty. Vyšetřujeme pasivní flexi a extenzi v zápěstí, lokti, koleni a šíji: rozlišujeme <strong>fenomén olověné trubky</strong> (konstantní voskovitý odpor) a <strong>fenomén ozubeného kola (Negroův příznak)</strong> (rytmické přerušování odporu při současném třesu), který zvýrazníme <strong>Fromentovým facilitačním manévrem</strong> (kroužení druhou rukou).</p>\n\n<table class=\"data-table mt-2\">\n  <thead>\n    <tr>\n      <th>Porucha svalového tonu</th>\n      <th>Závislost na rychlosti a charakter odporu</th>\n      <th>Distribuce, reflexy a typická etiologie</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Extrapyramidová rigidita</strong></td>\n      <td><strong>Nezávislá na rychlosti</strong>; rovnoměrný odpor po celou dráhu (<em>olověná trubka / ozubené kolo</em>)</td>\n      <td>Agonisty i antagonisty (často axiální a proximální predilekce); šlachové reflexy normální, Babinski negativní (Parkinsonova nemoc, atypické a polékové parkinsonismy)</td>\n    </tr>\n    <tr>\n      <td><strong>Pyramidová spasticita</strong></td>\n      <td><strong>Závislá na rychlosti</strong> (<em>velocity-dependent</em>); <strong>fenomén sklapovacího nože</strong> (prudký odpor, pak povolí)</td>\n      <td>Antigravitační svaly (flexory HKK, extenzory DKK – Wernicke-Mann); hyperreflexie, klonus, Babinski+ (CMP, RS, míšní léze)</td>\n    </tr>\n    <tr>\n      <td><strong>Paratonie (<em>Gegenhalten</em>)</strong></td>\n      <td>Mimovolní proměnlivý odpor proporcionální síle vyšetřujícího (pacient „drží proti“)</td>\n      <td>Difuzní léze frontálních laloků, pokročilé demence</td>\n    </tr>\n    <tr>\n      <td><strong>Myotonie a Stiff-person syndrom</strong></td>\n      <td><em>Myotonie:</em> opožděná relaxace po volní kontrakci/poklepu.<br><em>Stiff-person sy:</em> těžká axiální ztuhlost a bolestivé spasmy po zvuku/úleku</td>\n      <td><em>Myotonie:</em> myotonická dystrofie (DM1).<br><em>Stiff-person sy:</em> autoimunitní protilátky <strong>anti-GAD65</strong> nebo paraneoplastické anti-amfifyzin (léčba diazepam, IVIG)</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"highlight-box mt-3\">\n  <h4>CAVE – Život ohrožující urgentní stavy s těžkou rigiditou!</h4>\n  <ul>\n    <li><strong>Maligní neuroleptický syndrom (MNS):</strong> idiosynkratická reakce po neuroleptikách nebo po náhlém vysazení L-DOPA. Tetráda: 1) generalizovaná rigidita („olověná trubka“), 2) vysoká horečka (&gt; 38–40 °C), 3) autonomní nestabilita (tachykardie, kolísání TK, profúzní pocení), 4) alterace vědomí + <strong>masivní elevace kreatinkinázy (CK &gt; 1000–10 000 IU/l)</strong> a leukocytóza. <em>Terapie:</em> okamžité vysazení neuroleptika, JIP, chlazení, rehydratace, <strong>dantrolen i.v.</strong> a dopaminergní agonisté (bromokriptin / amantadin).</li>\n    <li><strong>Serotoninový syndrom:</strong> nadbytek serotoninu (kombinace SSRI + MAO-I / tramadol / triptan / linezolid). Na rozdíl od MNS dominuje <strong>hyperreflexie, indukovatelný i spontánní klonus (zejména kotníkový a oční) a myoklonus</strong>, průjem a mydriáza. <em>Terapie:</em> vysazení léků, chlazení, benzodiazepiny, antagonista 5-HT₂A <strong>cyproheptadin</strong>.</li>\n  </ul>\n</div>"
        },
        {
          "title": "2. Třes (Tremor) – Anamnéza, Klinické vyšetření a Klasifikace MDS",
          "content": "<p><strong>Definice:</strong> Mimovolní, rytmická, oscilační pohybová aktivita části těla kolem kloubní osy. Klasifikace MDS hodnotí <strong>Osu 1 (klinická charakteristika)</strong> a <strong>Osu 2 (etiologie)</strong>.</p>\n<ul>\n  <li><strong>Cílená anamnéza:</strong> okolnosti vzniku (v klidu vs. při držení hrnku/příboru/psaní), stranová asymetrie, rodinná anamnéza třesu, <strong>reakce na malé množství alkoholu</strong> (výrazné zmírnění svědčí pro esenciální třes!), podrobná <strong>farmakologická anamnéza</strong> (valproát, lithium, amiodaron, β₂-mimetika, kortikoidy, neuroleptika, metoklopramid, abúzus kofeinu/alkoholu) a příznaky hypertyreózy či parkinsonismu.</li>\n  <li><strong>Klinické vyšetření třesu u lůžka (aktivační podmínky):</strong>\n    <ul>\n      <li><strong>1. Klidový tremor (<em>rest tremor</em>):</strong> končetina je plně podepřená proti gravitaci (ruce volně položené na stehnech) a svalově relaxovaná. Typicky frekvence 4–6 Hz, <strong>mizí při iniciaci volního pohybu</strong> a při zaujetí nové statické polohy (předpažení) se po několika sekundách latence může znovu objevit (<em>re-emergent tremor</em> – typické pro Parkinsonovu nemoc!).</li>\n      <li><strong>2. Posturální tremor:</strong> při udržování končetiny proti gravitaci (předpažení rukou s roztaženými prsty, pozice „křídel“ s ukazováky před nosem).</li>\n      <li><strong>3. Kinetický tremor:</strong> při libovolném volním pohybu (pití ze sklenice, kreslení <strong>Archimedovy spirály</strong> a psaní věty).</li>\n      <li><strong>4. Intenční tremor:</strong> kinetický třes (3–5 Hz), který <strong>výrazně graduje těsně před dosažením cíle pohybu</strong> (zkouška prst–nos) – svědčí pro lézi mozečkových drah!</li>\n      <li><strong>5. Úlohově specifický a izometrický tremor:</strong> např. primární písařský třes; <strong>ortostatický tremor</strong> (vysokofrekvenční 13–18 Hz třes nohou vznikající výhradně ve stoji – „příznak helikoptéry“ při auskultaci či EMG lýtek, ustupuje při chůzi a vsedě).</li>\n      <li><strong>Průkaz funkčního (psychogenního) tremoru:</strong> proměnlivá frekvence a směr, ústup při odvedení pozornosti a pozitivní <strong>entrainment test</strong> (při rytmickém klepání druhou rukou se frekvence třesu synchronizuje s klepáním nebo třes ustane).</li>\n    </ul>\n  </li>\n</ul>"
        },
        {
          "title": "3. Diferenciální diagnostika hlavních nosologických jednotek",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Nosologická jednotka</th>\n      <th>Dominantní typ a frekvence třesu</th>\n      <th>Doprovodné příznaky a diagnostika</th>\n      <th>Léčba volby</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Idiopatická Parkinsonova nemoc (PN)</strong></td>\n      <td><strong>Asymetrický klidový třes (4–6 Hz)</strong> („počítání mincí“), mizí při pohybu, <em>re-emergent tremor</em></td>\n      <td><strong>Bradykineze</strong>, plastická rigidita (ozubené kolo), hypomimie, mikrografie, asymetrická ztráta synkinézy paže; patologický <strong>DaTscan</strong></td>\n      <td>L-DOPA + DDCI, agonisté dopaminu (pramipexol, ropinirol), MAO-B inhibitory, u refrakterního třesu DBS STN</td>\n    </tr>\n    <tr>\n      <td><strong>Esenciální třes (ET – <em>nejčastější patologický třes</em>)</strong></td>\n      <td><strong>Bilaterální symetrický posturální a kinetický třes HKK (6–10 Hz)</strong> ± třes hlavy („ano-ano“ / „ne-ne“) a hlasu</td>\n      <td>Častá AD rodinná anamnéza, <strong>zmírnění po alkoholu</strong>, <strong>CHYBÍ bradykineze a rigidita</strong>, <strong>DaTscan je normální</strong>!</td>\n      <td>1. volba: <strong>propranolol</strong> nebo <strong>primidon</strong>; 2. volba: topiramát, gabapentin; těžké formy: <strong>DBS jádra VIM thalamu</strong> nebo MRgFUS</td>\n    </tr>\n    <tr>\n      <td><strong>Zvýrazněný fyziologický třes</strong></td>\n      <td>Rychlý (<strong>8–12 Hz</strong>), jemný, symetrický posturální třes prstů</td>\n      <td>Vyvolán <strong>hypertyreózou</strong>, hypoglykemií, stresem, abstinencí alkoholu, léky (valproát, lithium, β₂-mimetika, kofein)</td>\n      <td>Léčba základní příčiny (tyreostatika), vysazení vyvolávajícího léku, propranolol</td>\n    </tr>\n    <tr>\n      <td><strong>Mozečkový a Holmesův (rubrální) třes</strong></td>\n      <td><em>Mozečkový:</em> <strong>intenční třes (3–5 Hz)</strong>.<br><em>Holmesův:</em> hrubý pomalý (<strong>2–4 Hz</strong>) klidový + posturální + intenční třes</td>\n      <td><em>Mozečkový:</em> ataxie, dysmetrie, skandovaná řeč (RS, CMP mozečku).<br><em>Holmesův:</em> léze mezencefala / <em>nucleus ruber</em> (CMP, trauma, RS)</td>\n      <td>Obtížně farmakologicky ovlivnitelný (klonazepam, levetiracetam, L-DOPA u Holmesova třesu, DBS VIM)</td>\n    </tr>\n    <tr>\n      <td><strong>Wilsonova choroba</strong></td>\n      <td>Hrubý proximální posturální třes – <strong>„mávání křídel“ (<em>wing-beating tremor</em>)</strong>, dystonický či klidový třes</td>\n      <td>Mladý věk (&lt; 40 let), dystonie, rigidita, dysartrie, hepatopatie, <strong>Kayser-Fleischerův prstenec</strong>, ↓ ceruloplazmin, ↑ měď v moči za 24 h</td>\n      <td>Chelatační terapie (<strong>penicilamin</strong>, trientin), soli zinku</td>\n    </tr>\n    <tr>\n      <td><strong>Dystonický třes</strong></td>\n      <td>Nepravidelný, trhavý posturální/kinetický třes v segmentu postiženém dystonií</td>\n      <td>Přítomnost dystonické postury (např. torticollis), <em>geste antagoniste</em>, <em>null point</em></td>\n      <td>Lokální aplikace <strong>botulotoxinu A</strong></td>\n    </tr>\n  </tbody>\n</table>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K06-1",
          "title": "Klinická kazuistika – Odlišení esenciálního třesu od Parkinsonovy nemoci",
          "question": "58letý muž přichází pro 4 roky se zhoršující oboustranný třes rukou při držení šálku kávy, polévkové lžíce a při psaní. Udává, že jeho otec měl v pokročilém věku stejný třes a že sklenička vína večer třes výrazně zklidní. Při vyšetření je v klidu s rukama položenýma na stehnech zcela bez třesu, při předpažení se objeví symetrický jemný až středně hrubý třes obou rukou (frekvence ~8 Hz), svalový tonus je normální, finger tapping je rychlý a bez dekrementu amplitudy, chůze i souhyby paží jsou normální.\n\nKlinický úkol: Stanovte diagnózu, vyjmenujte klíčové rozdíly oproti Parkinsonově nemoci a navrhněte farmakoterapii první volby.",
          "answer": "• Diagnóza: Esenciální třes (ET) – nejčastější extrapyramidová pohybová porucha.\n• Klíčové odlišení od Parkinsonovy nemoci: 1) Třes je posturální a kinetický (při předpažení a cílené činnosti), nikoliv klidový (4–6 Hz); 2) je bilaterální a symetrický od počátku; 3) zcela chybí bradykineze (normální finger tapping bez dekrementu) a rigidita; 4) pozitivní rodinná anamnéza (AD dědičnost) a výrazná úleva po malém množství alkoholu. V případě pochybností by byl DaTscan (SPECT) zcela normální.\n• Terapie 1. volby: Perorální neselektivní beta-blokátor Propranolol (po vyloučení astma bronchiale a AV blokády) nebo barbiturát Primidon (titrovat velmi pomalu od nízkých dávek kvůli závratím a ospalosti). Dále poučit pacienta, aby nepoužíval alkohol jako pravidelnou samoléčbu (riziko vzniku závislosti).",
          "keyPoints": [
            "Diagnóza: Esenciální třes (ET) – bilaterální symetrický posturální a kinetický třes (6–10 Hz).",
            "Rozlišení od PN: Chybí klidový třes, bradykineze i rigidita; pozitivní rodinná anamnéza a úleva po alkoholu.",
            "Léčba 1. volby: Propranolol nebo primidon (u těžkých refrakterních forem DBS jádra VIM thalamu)."
          ],
          "pearl": "U každého pacienta mladšího 40–50 let s nově vzniklým třesem nebo rigiditou musíte vždy vyloučit Wilsonovu chorobu (ceruloplazmin v séru, odpad mědi v moči za 24 hodin a vyšetření rohovky na štěrbinové lampě)!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K06-1",
        "front": "Jaký je hlavní rozdíl mezi extrapyramidovou rigiditou a pyramidovou spasticitou při vyšetření pasivního pohybu?",
        "back": "Extrapyramidová rigidita je nezávislá na rychlosti pohybu, klade rovnoměrný odpor po celou dráhu (fenomén olověné trubky / ozubeného kola) u agonistů i antagonistů, přičemž reflexy jsou normální a Babinski negativní. Pyramidová spasticita je závislá na rychlosti protažení (fenomén sklapovacího nože), postihuje predilekčně antigravitační svaly a je provázena hyperreflexií, klonem a pozitivním Babinským.",
        "hint": "Závislost na rychlosti pohybu a fenomén olověné trubky vs. sklapovacího nože."
      },
      {
        "id": "fc-K06-2",
        "front": "Jak se liší maligní neuroleptický syndrom (MNS) od serotoninového syndromu?",
        "back": "Oba se projevují hypertermií, autonomní nestabilitou a alterací vědomí, ale u MNS (po neuroleptikách / vysazení L-DOPA) dominuje těžká generalizovaná rigidita ('olověná trubka') a masivní elevace CK, zatímco u serotoninového syndromu (kombinace serotonergních léků) dominuje hyperreflexie, klonus a myoklonus.",
        "hint": "Rigidita 'olověné trubky' vs. hyperreflexie, klonus a myoklonus."
      },
      {
        "id": "fc-K06-3",
        "front": "Jaké 4 znaky nejspolehlivěji odliší esenciální třes od Parkinsonovy nemoci?",
        "back": "1) Esenciální třes je bilaterální symetrický posturální a kinetický (6–10 Hz), zatímco parkinsonský je asymetrický klidový (4–6 Hz); 2) u ET zcela chybí bradykineze a rigidita; 3) ET se výrazně zmírňuje po malém množství alkoholu; 4) DaTscan (SPECT) je u ET zcela normální.",
        "hint": "Aktivační podmínka třesu, absence bradykineze, vliv alkoholu a DaTscan."
      },
      {
        "id": "fc-K06-4",
        "front": "Co je to entrainment test a k čemu slouží?",
        "back": "Klinický test k průkazu funkčního (psychogenního) třesu: vyšetřující požádá pacienta, aby zdravou rukou klepal určitým rytmem – u funkčního třesu se frekvence třesu postižené ruky buď synchronizuje s rytmem zdravé ruky (entrainment), nebo třes zcela ustane.",
        "hint": "Synchronizace rytmu třesu při volním pohybu druhou rukou."
      },
      {
        "id": "fc-K06-5",
        "front": "Jaký charakter má třes u Wilsonovy choroby a jaká je jeho anatomická příčina?",
        "back": "Hrubý proximální posturální třes horních končetin připomínající mávání křídel ('wing-beating tremor') při předpažení s pokrčenými lokty, způsobený akumulací mědi v bazálních gangliích (nucleus lentiformis) a dentato-rubro-thalamických drahách.",
        "hint": "Proximální třes při předpažení u mladých pacientů."
      }
    ],
    "quiz": [
      {
        "id": "pq-K06-1",
        "question": "Který lék je lékem první volby v farmakoterapii esenciálního třesu?",
        "options": [
          "Levodopa s karbidopou",
          "Propranolol nebo primidon",
          "Haloperidol",
          "Pyridostigmin"
        ],
        "correctIndex": 1,
        "explanation": "Neselektivní beta-blokátor propranolol a barbiturát primidon jsou léky 1. volby s nejvyšší prokázanou účinností u esenciálního třesu."
      },
      {
        "id": "pq-K06-2",
        "question": "U 42letého pacienta léčeného neuroleptiky se rozvinula horečka 39,8 °C, těžká generalizovaná svalová rigidita charakteru 'olověné trubky', tachykardie, kolísání krevního tlaku, somnolence a hladina kreatinkinázy (CK) 14 500 IU/l. O jaký urgentní stav jde?",
        "options": [
          "Maligní neuroleptický syndrom (MNS)",
          "Esenciální třes",
          "Benigní paroxysmální polohové vertigo",
          "Myastenická krize"
        ],
        "correctIndex": 0,
        "explanation": "Kombinace expozice neuroleptikům, hypertermie, těžké rigidity, autonomní dysfunkce, poruchy vědomí a masivní elevace CK definuje život ohrožující maligní neuroleptický syndrom."
      },
      {
        "id": "pq-K06-3",
        "question": "Který typ třesu je charakterizován tím, že v klidu chybí, objevuje se během cíleného pohybu a výrazně narůstá těsně před dosažením cíle (např. špičky nosu)?",
        "options": [
          "Klidový třes",
          "Intenční třes (typický pro lézi mozečku)",
          "Primární ortostatický třes",
          "Fyziologický třes"
        ],
        "correctIndex": 1,
        "explanation": "Intenční třes je kinetický třes gradující při přibližování končetiny k cíli pohybu a je klasickým projevem dysfunkce mozečku a jeho výstupních drah."
      }
    ]
  },
  {
    "id": "k05-porucha-nervosvaloveho-prenosu-svalova-onemocneni",
    "number": 5,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q05",
    "title": "Porucha nervosvalového přenosu – autoimunitní, paraneoplastická etiologie. Základní svalová onemocnění (geneticky vázaná, autoimunitní) – anamnéza, návrh dif. dg. postupu",
    "shortDesc": "Poruchy nervosvalové ploténky: Myasthenia gravis (postsynaptická, anti-AChR, anti-MuSK, hyperplazie thymu a thymom, myastenická vs. cholinergní krize) a Lambertův-Eatonův myastenický syndrom (LEMS – presynaptická, anti-VGCC, paraneoplázie SCLC, fenomén facilitace); základní svalová onemocnění geneticky vázaná (Duchenne/Becker dystrofinopatie, myotonická dystrofie DM1, LGMD, FSHD, Pompe) a autoimunitní (dermatomyositida s paraneoplastickým rizikem, polymyositida, IMNM, IBM) – anamnéza a dif. dg. postup.",
    "category": "nervosvalovy_prenos",
    "badge": "Nervosvalový přenos & Myopatie",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q05",
        "title": "Poruchy nervosvalového přenosu a základní svalová onemocnění",
        "text": "Postsynaptické a presynaptické autoimunitní a paraneoplastické poruchy nervosvalového přenosu (Myasthenia gravis vs. LEMS) a geneticky podmíněné i autoimunitní myopatie (dystrofinopatie, myotonická dystrofie, zánětlivé myositidy) – cílená anamnéza a diferenciálně diagnostický postup."
      },
      "sections": [
        {
          "title": "1. Poruchy nervosvalového přenosu – Autoimunitní a Paraneoplastická etiologie",
          "content": "<p><strong>Fyziologie nervosvalové synapse:</strong> Depolarizace presynaptického zakončení otevře napěťově řízené kalciové kanály (P/Q-typ VGCC) → vtok Ca²⁺ vyvolá exocytózu <strong>acetylcholinu (ACh)</strong> → vazba na postsynaptické nikotinové receptory (<strong>AChR</strong>) vyvolá ploténkový potenciál a svalovou kontrakci → ACh je štěpen enzymem <em>acetylcholinesterázou (AChE)</em>.</p>\n<table class=\"data-table mt-2\">\n  <thead>\n    <tr>\n      <th>Znak</th>\n      <th>Myasthenia gravis (MG)</th>\n      <th>Lambertův-Eatonův myastenický syndrom (LEMS)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Lokalizace a autoprotilátky</strong></td>\n      <td><strong>Postsynaptická membrána:</strong> <strong>anti-AChR</strong> (85 %), <strong>anti-MuSK</strong> (5–10 % – těžké bulbární/respirační postižení, horší reakce na pyridostigmin), anti-LRP4</td>\n      <td><strong>Presynaptické zakončení:</strong> <strong>anti-VGCC</strong> (napěťově řízené P/Q vápníkové kanály) → vázne exocytóza ACh</td>\n    </tr>\n    <tr>\n      <td><strong>Asociace s nádory / thymem</strong></td>\n      <td>U 75 % anti-AChR+ patologie brzlíku: <strong>hyperplazie thymu (65 %)</strong> nebo <strong>thymom (10–15 % – paraneoplasticky)</strong></td>\n      <td>U <strong>60 % paraneoplastický syndrom</strong> při <strong>malobuněčném karcinomu plic (SCLC)</strong> (často předchází diagnózu tumoru!)</td>\n    </tr>\n    <tr>\n      <td><strong>Klinický obraz</strong></td>\n      <td><strong>Kolísavá svalová slabost a patologická unavitelnost</strong> horší večer a po zátěži: asymetrická ptóza víček, kolísavá diplopie (<strong>zornice intaktní!</strong>), bulbární příznaky (nazolálie, dysfagie), slabost šíje a pletenců. Reflexy normální!</td>\n      <td>Symetrická <strong>proximální slabost DKK</strong> (chůze do schodů), <strong>fenomén facilitace / rozcvičení</strong> (zlepšení síly a reflexů po krátké volní kontrakci!), hyporeflexie/areflexie a <strong>autonomní dysfunkce</strong> (sucho v ústech, zácpa, ortostatická hypotenze)</td>\n    </tr>\n    <tr>\n      <td><strong>Elektrofyziologie (EMG)</strong></td>\n      <td>Repetitivní stimulace (3 Hz): <strong>dekrement amplitudy CMAP &gt; 10 %</strong>; Single-fiber EMG: zvýšený <em>jitter</em></td>\n      <td>Nízká výchozí amplituda CMAP v klidu; při vysokofrekvenční stimulaci (20–50 Hz) nebo po 10s volní kontrakci <strong>masivní inkrement &gt; 100 %!</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Terapie</strong></td>\n      <td><strong>Pyridostigmin</strong> (inhibitor AChE), kortikoidy, azathioprin, mykofenolát, biologika (<em>eculizumab, efgartigimod</em>, rituximab u anti-MuSK), <strong>thymektomie</strong></td>\n      <td>Léčba primárního SCLC + <strong>amifampridin (3,4-diaminopyridin)</strong> (blokuje K⁺ kanály a prodlužuje presynaptický akční potenciál)</td>\n    </tr>\n  </tbody>\n</table>\n<p class=\"mt-2\"><strong>CAVE – Myastenická vs. Cholinergní krize:</strong> <em>Myastenická krize</em> (akutní respirační selhání a dysfagie vyvolané infekcí, stresem nebo léky – <strong>zákaz aminoglykosidů, fluorochinolonů, makrolidů, beta-blokátorů a hořčíku i.v.!</strong>) vyžaduje UPV a <strong>IVIG (2 g/kg) nebo plazmaferézu (PE)</strong>. <em>Cholinergní krize</em> (předávkování inhibitory AChE – mióza, slinění, pocení, průjem, bradykardie) vyžaduje vysazení AChEI a atropin i.v.</p>"
        },
        {
          "title": "2. Základní svalová onemocnění – Geneticky vázaná a Autoimunitní",
          "content": "<p><strong>Obecný myogenní syndrom:</strong> symetrická <strong>proximální pletencová svalová slabost</strong> (kolébavá „kachní“ chůze, Trendelenburgův příznak, Gowersovo znamení), normální či snížený tonus, reflexy zachované úměrně svalové hmotě, <strong>plně zachované čití</strong>, elevace svalových enzymů (<strong>kreatinkináza – CK</strong>, myoglobin).</p>\n<div class=\"anatomy-grid mt-2\">\n  <div class=\"grid-item\">\n    <h4>Geneticky vázaná svalová onemocnění</h4>\n    <ul>\n      <li><strong>Dystrofinopatie (X-vázané recesivní – gen <em>DMD</em> na Xp21):</strong> <strong>Duchenneova svalová dystrofie (DMD)</strong> (úplný deficit dystrofinu, začátek 2–5 let, Gowersovo znamení, pseudohypertrofie lýtek, ztráta chůze kolem 10–12 let, dilatační kardiomyopatie, respirační selhání, extrémní CK v desítkách tisíc IU/l; léčba kortikoidy + moderní genová/exon-skipping terapie) a <strong>Beckerova svalová dystrofie (BMD)</strong> (částečně funkční dystrofin, mírnější a pozdější průběh).</li>\n      <li><strong>Myotonická dystrofie 1. typu (DM1 / Steinertova choroba):</strong> nejčastější dystrofie dospělých (AD, expanze CTG repetic v genu <em>DMPK</em> na chr. 19 s anticipací). <strong>Akční a perkusní myotonie</strong> (opožděná svalová relaxace po stisku ruky či poklepu na thenar), distální slabost, <em>facies myopathica</em>, <strong>časná katarakta</strong>, <strong>AV blokády a arytmie (riziko náhlé smrti!)</strong>, diabetes, hypogonadismus.</li>\n      <li><strong>Pletencové dystrofie (LGMD – AD/AR) a Facioskapulohumerální dystrofie (FSHD – AD, 4q35):</strong> asymetrická slabost mimických svalů (neschopnost pískat), odstávající lopatky (<em>scapula alata</em>) a paží.</li>\n      <li><strong>Metabolické a mitochondriální myopatie:</strong> Pompeho nemoc (glykogenóza II. typu – deficit kyselé α-glukosidázy, substituce enzymu), McArdleova nemoc (<em>second wind</em> fenomén), mitochondriální myopatie (CPEO, MELAS, MERRF – <em>ragged red fibers</em>).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Autoimunitní zánětlivé myopatie (idiopatické myositidy)</h4>\n    <ul>\n      <li><strong>Dermatomyositida (DM):</strong> komplementem mediovaná mikrovaskulopatie; subakutní proximální slabost + typické kožní projevy: <strong>heliotropní exantém</strong> (fialové zbarvení a otok horních víček), <strong>Gottronovy papuly</strong> (erytematózní papuly nad klouby prstů ruky), <em>shawl/V-sign</em>. <strong>CAVE: U dospělých je DM silně asociována s malignitami (paraneoplastický syndrom – ca ovaria, plic, GIT, prsu)!</strong></li>\n      <li><strong>Polymyositida (PM) a Imunitně zprostředkovaná nekrotizující myopatie (IMNM):</strong> subakutní proximální slabost pletenců bez kožních změn; u IMNM asociace se statiny a protilátkami <strong>anti-HMGCR</strong> nebo <strong>anti-SRP</strong> (vysoká CK).</li>\n      <li><strong>Antisyntetázový syndrom:</strong> myositida + intersticiální plicní proces + artritida + „ruce mechanika“ + autoprotilátky <strong>anti-Jo-1</strong>.</li>\n      <li><strong>Myositida s inkluzními tělísky (IBM):</strong> muži &gt; 50 let, asymetrická slabost <strong>hlubokých flexorů prstů ruky a m. quadriceps femoris</strong>, refrakterní na kortikoidy i imunosupresi!</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Anamnéza a Návrh diferenciálně diagnostického postupu",
          "content": "<ol>\n  <li><strong>Cílená anamnéza:</strong> časový profil (kolísavá unavitelnost zhoršující se k večeru u MG vs. subakutní progrese během týdnů u myositid vs. chronická od dětství u dystrofií), rodinná anamnéza (X-vázaná, AD, AR, maternální dědičnost), léky (<strong>statiny</strong>, kortikoidy, antimalarika), kožní vyrážka, dysfagie, dušnost, úbytek hmotnosti (paraneoplázie).</li>\n  <li><strong>Laboratorní vyšetření:</strong> sérová <strong>CK</strong>, myoglobin, LDH, AST/ALT, ionty, <strong>TSH/fT4</strong> (vyloučení endokrinní myopatie), autoprotilátky nervosvalové ploténky (<strong>anti-AChR, anti-MuSK, anti-VGCC</strong>) a myositické autoprotilátky (<strong>anti-Jo-1, anti-Mi-2, anti-SRP, anti-HMGCR</strong>).</li>\n  <li><strong>Elektrofyziologie (EMG):</strong> kondukční studie + <strong>repetitivní stimulace (RNS)</strong> (dekrement u MG vs. inkrement u LEMS) + <strong>jehlová EMG</strong> (myogenní obraz: nízká amplituda a krátké trvání polyfázických MUAP s předčasným bohatým interferenčním obrazem; u myositid navíc fibrilace a pozitivní ostré vlny).</li>\n  <li><strong>Zobrazování, kardiologický a onkologický screening:</strong> MRI svalů stehen (průkaz edému svalu u myositid – cílená navigace biopsie), <strong>CT mediastina</strong> (thymom u MG), <strong>CT hrudníku / PET-CT</strong> (SCLC u LEMS, skrytý karcinom u dermatomyositidy), EKG a echokardiografie (kardiomyopatie u DMD/BMD, AV blokády u DM1).</li>\n  <li><strong>Genetická diagnostika (MLPA, NGS panely) a Svalová biopsie:</strong> imunohistochemické stanovení dystrofinu a dalších svalových proteinů, průkaz zánětlivé infiltrace či vakuol u IBM.</li>\n</ol>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K05-1",
          "title": "Klinická kazuistika – Paraneoplastický Lambertův-Eatonův myastenický syndrom (LEMS)",
          "question": "63letý silný kuřák přichází pro 3 měsíce se zhoršující slabost dolních končetin (obtížně vstává ze židle a vyjde jen jedno patro schodů), výrazné sucho v ústech a zácpu. Při vyšetření zjišťujete symetrickou proximální slabost pletenců DKK a vyhaslé patelární reflexy i reflexy Achillovy šlachy; po 10 sekundách maximální volní kontrakce kvadricepsu se však patelární reflex přechodně vybaví a svalová síla krátkodobě stoupne.\n\nKlinický úkol: Stanovte suspektní diagnózu, vysvětlete fenomén zlepšení síly a reflexů po kontrakci a uveďte jaké paraneoplastické onemocnění musíte cíleně hledat.",
          "answer": "• Diagnóza: Lambertův-Eatonův myastenický syndrom (LEMS) – presynaptická autoimunitní porucha nervosvalového přenosu.\n• Patofyziologické vysvětlení facilitace: Autoprotilátky anti-VGCC blokují vstup kalcia do presynaptického zakončení, takže v klidu se uvolní málo acetylcholinu (nízká amplituda CMAP, slabost a areflexie). Opakovanou volní kontrakcí nebo vysokofrekvenční stimulací se však vápník v zakončení dočasně nahromadí, zvýší exocytózu ACh a přechodně zlepší sílu i reflexy (fenomén facilitace / rozcvičení, na EMG inkrement CMAP > 100 %).\n• Paraneoplastický screening: U 60 % pacientů je LEMS paraneoplastickým projevem malobuněčného karcinomu plic (SCLC)! Je nutné okamžitě provést CT hrudníku s kontrastem (případně celotělové FDG-PET/CT) a bronchoskopii, odebrat protilátky anti-VGCC a nasadit symptomatickou terapii amifampridinem (3,4-diaminopyridinem) společně s onkologickou léčbou tumoru.",
          "keyPoints": [
            "Diagnóza: Lambertův-Eatonův myastenický syndrom (LEMS) s fenoménem facilitace a autonomními příznaky (sucho v ústech).",
            "EMG korelát: Nízká klidová amplituda CMAP a masivní inkrement (> 100 %) po vysokofrekvenční stimulaci či volní kontrakci.",
            "Paraneoplázie: Cílený screening malobuněčného karcinomu plic (SCLC) pomocí CT hrudníku / PET-CT!"
          ],
          "pearl": "U každého pacienta s diagnózou LEMS musíte intenzivně pátrat po malobuněčném karcinomu plic (SCLC) – a stejně tak u dospělého pacienta s dermatomyositidou musíte provést důkladný onkologický screening!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K05-1",
        "front": "Jak se liší Myasthenia gravis od Lambertova-Eatonova syndromu (LEMS) v lokalizaci léze a EMG nálezu?",
        "back": "MG je postsynaptická porucha (protilátky anti-AChR nebo anti-MuSK) a na EMG vykazuje dekrement amplitudy CMAP (> 10 %) při nízkofrekvenční repetitivní stimulaci (3 Hz). LEMS je presynaptická porucha (protilátky anti-VGCC) a vykazuje nízkou klidovou amplitudu CMAP s masivním inkrementem (> 100 %) při vysokofrekvenční stimulaci nebo po volní kontrakci.",
        "hint": "Postsynaptický dekrement vs. presynaptický inkrement."
      },
      {
        "id": "fc-K05-2",
        "front": "Jaké kožní projevy jsou typické pro dermatomyositidu a jaké závažné riziko s sebou tato diagnóza u dospělých nese?",
        "back": "Heliotropní exantém (fialové zbarvení a edém horních víček) a Gottronovy papuly (erytematózní papuly nad klouby prstů rukou). U dospělých je dermatomyositida v 15–30 % paraneoplastickým syndromem (nutný screening karcinomu ovaria, plic, prsu a GIT).",
        "hint": "Heliotropní exantém, Gottronovy papuly a paraneoplastický screening."
      },
      {
        "id": "fc-K05-3",
        "front": "Jaký je obraz myogenní léze na jehlovém EMG?",
        "back": "Akční potenciály motorických jednotek (MUAP) mají nízkou amplitudu, zkrácené trvání a zvýšenou polyfázii, přičemž již při minimální volní kontrakci vzniká předčasný bohatý interferenční obraz.",
        "hint": "Nízká amplituda, krátké trvání MUAP a časný interferenční obraz."
      },
      {
        "id": "fc-K05-4",
        "front": "Která zánětlivá myopatie je charakteristická asymetrickou slabostí flexorů prstů ruky a m. quadriceps u mužů nad 50 let a nereaguje na imunosupresi?",
        "back": "Myositida s inkluzními tělísky (IBM – Inclusion Body Myositis). Na rozdíl od polymyositidy a dermatomyositidy je refrakterní na kortikoidy i imunosupresivní terapii.",
        "hint": "Asymetrické postižení hlubokých flexorů prstů a kvadricepsu ve vyšším věku."
      },
      {
        "id": "fc-K05-5",
        "front": "Proč musíme u pacientů s myotonickou dystrofií 1. typu (DM1 / Steinert) pravidelně provádět EKG a Holterovské monitorování?",
        "back": "Protože DM1 (mutace genu DMPK) způsobuje progresivní degeneraci převodního systému srdečního (AV blokády, intraventrikulární blokády a komorové arytmie) s vysokým rizikem náhlé srdeční smrti (často je nutná implantace kardiostimulátoru/ICD).",
        "hint": "Kardiální převodní poruchy u Steinertovy choroby."
      }
    ],
    "quiz": [
      {
        "id": "pq-K05-1",
        "question": "U 32leté pacientky s generalizovanou Myasthenia gravis a pozitivitou anti-AChR protilátek je nutné provést CT nebo MRI předního mediastina především k vyloučení:",
        "options": [
          "Thymomu (nebo hyperplazie thymu)",
          "Aneuryzmatu břišní aorty",
          "Pancoastova tumoru",
          "Meduloblastomu"
        ],
        "correctIndex": 0,
        "explanation": "Až u 75 % pacientů s anti-AChR pozitivní myastenií je přítomna hyperplazie thymu (65 %) nebo thymom (10–15 %), jehož chirurgické odstranění (thymektomie) je nedílnou součástí léčby."
      },
      {
        "id": "pq-K05-2",
        "question": "Která skupina léků je u pacientů s Myasthenia gravis kontraindikována pro riziko vyvolání těžké myastenické krize?",
        "options": [
          "Aminoglykosidy (gentamicin), fluorochinolony, makrolidy, beta-blokátory a nitrožilní hořčík",
          "Paracetamol a kyselina listová",
          "Inhibitory protonové pumpy",
          "Pyridostigmin"
        ],
        "correctIndex": 0,
        "explanation": "Aminoglykosidová antibiotika, fluorochinolony, makrolidy, beta-blokátory, myorelaxancia a hořčík blokují nervosvalový přenos a mohou u pacienta s myastenií vyvolat akutní dechové selhání."
      },
      {
        "id": "pq-K05-3",
        "question": "Který laboratorní a genetický nález potvrzuje Duchenneovu svalovou dystrofii (DMD) u 4letého chlapce s Gowersovým znamením?",
        "options": [
          "Extrémní elevace sérové kreatinkinázy (CK v desítkách tisíc IU/l) a mutace (delece/duplikace) v genu DMD pro dystrofin na Xp21",
          "Normální hladina CK a pozitivní anti-AChR protilátky",
          "Expanze CAG repetic na 4. chromozomu",
          "Snížená hladina ceruloplazminu"
        ],
        "correctIndex": 0,
        "explanation": "DMD je X-vázaná recesivní dystrofinopatie (Xp21) doprovázená masivní nekrózou svalových vláken a extrémní elevací kreatinkinázy (50–100× nad normu) již od narození."
      }
    ]
  },
  {
    "id": "k04-onemocneni-motoneuronu",
    "number": 4,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q04",
    "title": "Poruchy hybnosti v důsledku onemocnění motoneuronu – anamnéza, klinické příznaky, základní dif. dg. postup, doporučení",
    "shortDesc": "Spektrum onemocnění motoneuronu (ALS – Charcotova nemoc, progresivní bulbární paralýza, primární laterální skleróza PLS, progresivní muskulární atrofie PMA, spinální svalová atrofie SMA, Kennedyho nemoc SBMA, postpoliomyelitický syndrom), anamnéza a kombinovaný klinický obraz léze 1. a 2. motoneuronu, Gold Coast diagnostická kritéria, vyloučení napodobitelů (cervikální myelopatie, MMN, tyreotoxikóza) a komplexní léčebně-paliativní doporučení (riluzol, tofersen, NIV, PEG).",
    "category": "neurodegenerace",
    "badge": "Onemocnění motoneuronu (ALS/SMA)",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q04",
        "title": "Poruchy hybnosti v důsledku onemocnění motoneuronu",
        "text": "Klasifikace onemocnění centrálního a periferního motoneuronu (ALS, PLS, PMA, SMA, Kennedyho nemoc), podrobná anamnéza a charakteristický klinický obraz, diferenciálně diagnostický postup podle Gold Coast kritérií a komplexní multidisciplinární léčebná a posudková doporučení."
      },
      "sections": [
        {
          "title": "1. Přehled onemocnění motoneuronu (Motor Neuron Diseases – MND)",
          "content": "<p>Onemocnění motoneuronu představují skupinu progresivních neurodegenerativních nebo geneticky podmíněných chorob selektivně postihujících <strong>centrální (1.) motoneuron</strong> (Betzovy pyramidové buňky motorické kůry a <em>tractus corticospinalis/corticonuclearis</em>) a/nebo <strong>periferní (2.) motoneuron</strong> (motorická jádra hlavových nervů v kmeni a α-motoneurony předních rohů míšních):</p>\n<ul>\n  <li><strong>Amyotrofická laterální skleróza (ALS / Charcotova nemoc, ~85 % MND):</strong> fatální neurodegenerace postihující <strong>současně 1. i 2. motoneuron</strong>. V 90 % sporadická (intracelulární agregace proteinu <strong>TDP-43</strong>), v 10 % familiární (AD dědičnost – mutace <strong>C9orf72</strong> [často asociována s frontotemporální demencí – ALS-FTD], <strong>SOD1</strong>, <em>FUS</em>, <em>TARDBP</em>). Medián přežití je 2–5 let (hlavní příčina úmrtí: respirační selhání).</li>\n  <li><strong>Progresivní bulbární paralýza (PBP):</strong> začátek selektivním postižením bulbárního svalstva (dysartrie, dysfagie, atrofie a fascikulace jazyka), většinou přechází v generalizovanou ALS.</li>\n  <li><strong>Primární laterální skleróza (PLS):</strong> izolovaná, pomalu progredující degenerace <strong>1. (centrálního) motoneuronu</strong> (spastická paraparéza až kvadruparéza, pseudobulbární syndrom bez známek denervace 2. motoneuronu po dobu ≥ 4 let; výrazně pomalejší progrese).</li>\n  <li><strong>Progresivní muskulární atrofie (PMA):</strong> izolovaná degenerace <strong>2. (periferního) motoneuronu</strong> v dospělosti bez klinických známek léze 1. motoneuronu.</li>\n  <li><strong>Spinální svalová atrofie (SMA):</strong> autozomálně recesivní degenerace <strong>2. motoneuronu</strong> (homozygotní delece exonu 7 genu <em>SMN1</em> na 5q13, modifikace počtem kopií <em>SMN2</em> – typy 1 až 4).</li>\n  <li><strong>Spinobulbární muskulární atrofie (Kennedyho nemoc – SBMA):</strong> X-vázaná recesivní expanze CAG repetic v genu pro <strong>androgenní receptor (AR)</strong>; postihuje muže v dospělosti – chabá slabost a atrofie pletenců a bulbárního svalstva, <strong>periorální fascikulace</strong>, gynekomastie, testikulární atrofie, mírná senzitivní neuronopatie (chybí příznaky 1. motoneuronu!).</li>\n  <li><strong>Postpoliomyelitický syndrom:</strong> nová pomalu progredující svalová slabost, únava a atrofie 15–40 let po prodělané akutní poliomyelitidě.</li>\n</ul>"
        },
        {
          "title": "2. Anamnéza a Klinické příznaky",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Anamnéza</h4>\n    <ul>\n      <li><strong>Plíživý, bezbolestný začátek a kontinuální progrese:</strong> neobratnost drobných svalů ruky (otáčení klíčem, zapínání knoflíků) nebo zakopávání špičkou nohy (<em>foot drop</em>).</li>\n      <li><strong>Svalové záškuby (fascikulace)</strong> na končetinách, trupu či jazyku a <strong>bolestivé svalové křeče (crampi)</strong> (často v lýtkách v noci).</li>\n      <li><strong>Bulbární příznaky:</strong> změna výslovnosti (setřelá, nosová dysartrie), váznutí polykání (zaskakování tekutin, úbytek hmotnosti), nadměrné slinění (sialorea z poruchy polykání slin).</li>\n      <li><strong>Respirační příznaky:</strong> dušnost vleže na zádech (<strong>ortopnoe</strong> z oslabení bránice – <em>n. phrenicus</em>), ranní bolesti hlavy a denní únava z noční hyperkapnie.</li>\n      <li><strong>Emoční inkontinence (pseudobulbární afekt):</strong> záchvaty nekontrolovatelného pláče či smíchu neodpovídající náladě; rodinná zátěž (ALS, FTD, SMA).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Objektivní klinický obraz (Kombinace 1. a 2. motoneuronu)</h4>\n    <ul>\n      <li><strong>Známky léze 2. (periferního) motoneuronu:</strong> chabá paréza, progresivní <strong>svalové atrofie</strong> (thenar, hypothenar, <em>mm. interossei</em> – „opičí“/drápovitá ruka), difuzní <strong>fascikulace</strong> a zejména <strong>fascikulace a atrofie jazyka v klidu</strong> („hemžení červů pod sliznicí“).</li>\n      <li><strong>Známky léze 1. (centrálního) motoneuronu:</strong> spasticita, <strong>paradoxně živé až hyperaktivní šlachookosticové reflexy a pozitivní Babinského či Justerův příznak na těžce atrofické a oslabené končetině!</strong>, zvýšený maseterový reflex.</li>\n      <li><strong>Typicky UŠETŘENÉ struktury (klíčové pro dif. dg.!):</strong> <strong>okohybná inervace</strong> (n. III, IV, VI – zachována do terminálního stadia), <strong>senzitivní systém</strong> (žádná porucha citlivosti!) a <strong>sfinktery</strong> (Onufovo jádro v sakrální míše je intaktní).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Základní diferenciálně diagnostický postup (Gold Coast kritéria)",
          "content": "<p><strong>Diagnostická kritéria ALS (Gold Coast 2020):</strong> 1) prokázaná progresivní motorická dysfunkce, 2) současná přítomnost známek léze <strong>1. a 2. motoneuronu v alespoň 1 tělesné oblasti</strong> NEBO léze <strong>2. motoneuronu v alespoň 2 oblastech</strong> (ze 4 oblastí: bulbární, cervikální, torakální, lumbosakrální), 3) vyloučení jiných diagnóz („ALS mimics“).</p>\n<ol>\n  <li><strong>Elektromyografie (ENG + jehlová EMG – zlatý standard):</strong> senzitivní neurografie (SNAP) je normální; v jehlové EMG současný průkaz <strong>akutní denervace</strong> (fibrilace, pozitivní ostré vlny – PSW, fascikulace) a <strong>chronické reinervace</strong> (obrovské vysokovoltážní polyfázické MUAP s redukovaným interferenčním obrazem) ve více etážích. Důležité je vyloučit motorické kondukční bloky!</li>\n  <li><strong>MRI mozku a celé míchy (zejména krční páteře):</strong> <strong>obligátní k vyloučení cervikální spondylogenní myelopatie (CSM)</strong> (nejčastější léčitelný napodobitel ALS!), tumoru <em>foramen magnum</em>, syringomyelie nebo míšní komprese.</li>\n  <li><strong>Laboratorní a genetická diagnostika (vyloučení léčitelných napodobitelů!):</strong>\n    <ul>\n      <li><em>Multifokální motorická neuropatie (MMN):</em> asymetrická slabost ruky bez poruchy čití (imituje ALS!), ale chybí známky 1. motoneuronu, na ENG jsou <strong>motorické kondukční bloky</strong> a v séru protilátky <strong>anti-GM1 IgM</strong> – výborně reaguje na <strong>IVIG</strong>!</li>\n      <li><em>Endokrinopatie a metabolické poruchy:</em> <strong>TSH/fT4</strong> (tyreotoxikóza může vyvolat svalové atrofie, fascikulace i hyperreflexii!), ionty (vápník, hořčík), CK (u ALS bývá normální nebo mírně zvýšená do 3–5× normy), elektroforéza a imunofixace séra (monoklonální gamapatie).</li>\n      <li><em>Genetika:</em> vyšetření genů <em>C9orf72</em>, <em>SOD1</em>, <em>SMN1</em> (u SMA) a expanze CAG v genu pro androgenní receptor (Kennedyho nemoc).</li>\n    </ul>\n  </li>\n</ol>"
        },
        {
          "title": "4. Doporučení, Terapie a Multidisciplinární péče",
          "content": "<div class=\"highlight-box\">\n  <h4>Komplexní léčebná, paliativní a posudková doporučení</h4>\n  <ul>\n    <li><strong>Chorobu modifikující farmakoterapie:</strong>\n      <ul>\n        <li><strong>Riluzol (50 mg p.o. 2× denně):</strong> antiglutamátergní léčivo (inhibuje uvolňování glutamátu a blokuje Na⁺ kanály), prodlužuje přežití u ALS o 3–6 měsíců; nutné sledovat jaterní testy (ALT/AST).</li>\n        <li><strong>Tofersen (Qalsody):</strong> intratékálně podávaný antisense oligonukleotid pro familiární ALS s prokázanou mutací genu <strong>SOD1</strong>.</li>\n        <li>U SMA: <strong>nusinersen (Spinraza)</strong>, <strong>onasemnogen abeparvovek (Zolgensma)</strong> nebo <strong>risdiplam (Evrysdi)</strong>.</li>\n      </ul>\n    </li>\n    <li><strong>Respirační podpora (klíč k prodloužení života a kvality spánku):</strong> pravidelné měření vitální kapacity plic (<strong>FVC</strong>) a noční pulzní oxymetrie; při poklesu FVC &lt; 50–80 % nebo ortopnoi včasné zavedení <strong>neinvazivní přetlakové ventilace (NIV / BiPAP)</strong> a nácvik asistovaného kašle (<em>cough assist</em>).</li>\n    <li><strong>Nutriční zajištění:</strong> úprava konzistence stravy, klinická logopedie; při dysfagii nebo poklesu hmotnosti &gt; 10 % <strong>včasná indikace perkutánní endoskopické gastrostomie (PEG)</strong> – nutno založit včas, ideálně <strong>dokud je FVC &gt; 50 %</strong>!</li>\n    <li><strong>Symptomatická a komunikační péče:</strong> sialorea (atropinové kapky sublinguálně, amitriptylin, botulotoxin A do slinných žláz), pseudobulbární afekt (SSRI nebo dextrometorfan/chinidin), spasticita (baklofen, tizanidin), crampi (hořčík, mexiletin), alternativní komunikace včetně očního snímače (<strong>Eye-Tracker</strong> – využívá zachovanou okohybnost!).</li>\n    <li><strong>Etická a posudková doporučení (CAVE):</strong> Včasný citlivý rozhovor s pacientem a rodinou o budoucí péči a <strong>dříve vysloveném přání</strong> (otázka invazivní UPV přes tracheostomii), prevence pádů, sociální podpora a včasné ukončení zdravotní způsobilosti k <strong>řízení motorových vozidel</strong> při progresi paréz či respirační insuficienci (vyhláška č. 277/2004 Sb.).</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K04-1",
          "title": "Klinická kazuistika – Odlišení ALS od léčitelných napodobitelů",
          "question": "57letý muž přichází pro 8 měsíců progredující slabost a úbytek svalstva pravé ruky (neudrží šroubovák), záškuby svalů na pažích a nově zhoršenou artikulaci a zaskakování tekutin. Při vyšetření zjišťujete těžkou atrofii thenaru a interoseálních svalů pravé ruky s difuzními fascikulacemi, paradoxně velmi živý bicipitální a tricipitální reflex na této atrofické paži, fascikulace jazyka v klidu a oboustranně pozitivní Babinského reflex. Citlivost celého těla i okohybnost jsou plně normální.\n\nKlinický úkol: Stanovte suspektní diagnózu, uveďte jaké dvě klíčové diagnózy musíte vyloučit pomocí MRI a EMG a jaká konkrétní terapeutická doporučení pacientovi nabídnete.",
          "answer": "• Suspektní diagnóza: Amyotrofická laterální skleróza (ALS – smíšená spinální a bulbární forma splňující Gold Coast kritéria: současné známky léze 1. i 2. motoneuronu bez poruchy čití a okohybnosti).\n• Klíčové vyloučení napodobitelů ('ALS mimics'): 1) MRI krční páteře a kraniocervikálního přechodu k vyloučení cervikální spondylogenní myelopatie (CSM) nebo tumoru foramen magnum; 2) kondukční studie EMG a stanovení protilátek anti-GM1 k vyloučení multifokální motorické neuropatie (MMN – léčitelné pomocí IVIG) + vyšetření TSH/fT4 (tyreotoxikóza).\n• Terapeutická a režimová doporučení: Zahájení léčby riluzolem (50 mg 2× denně po kontrole jaterních testů), pravidelné sledování vitální kapacity plic (FVC) s včasnou indikací neinvazivní ventilace (NIV/BiPAP), včasné naplánování perkutánní endoskopické gastrostomie (PEG – dokud je FVC > 50 %) pro rozvíjející se bulbární dysfagii, logopedická a rehabilitační péče a posouzení nezpůsobilosti k řízení motorových vozidel.",
          "keyPoints": [
            "Diagnóza: ALS (současná léze 1. a 2. motoneuronu se zachovaným čitím, sfinktery a okohybností).",
            "Vyloučení napodobitelů: MRI C-páteře (cervikální myelopatie), ENG + anti-GM1 (multifokální motorická neuropatie) a TSH.",
            "Doporučení: Riluzol 50 mg 2× denně, pravidelná kontrola FVC pro včasnou NIV a založení PEG před poklesem FVC pod 50 %."
          ],
          "pearl": "Při dysfagii u pacienta s ALS musí být perkutánní endoskopická gastrostomie (PEG) indikována včas, dokud je vitální kapacita plic (FVC) ještě nad 50 % – při nižší FVC dramaticky stoupá riziko respiračních komplikací během výkonu!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K04-1",
        "front": "Jaký je typický paradoxní nález při vyšetření reflexů na končetinách u pacienta s amyotrofickou laterální sklerózou (ALS)?",
        "back": "Přítomnost živých až hyperaktivních šlachookosticových reflexů a pozitivního Babinského příznaku (známky léze 1. centrálního motoneuronu) na těžce atrofické a chabé končetině s fascikulacemi (známky léze 2. periferního motoneuronu).",
        "hint": "Kombinace známek 1. i 2. motoneuronu v témže segmentu."
      },
      {
        "id": "fc-K04-2",
        "front": "Které tři anatomické systémy zůstávají u pacienta s ALS typicky ušetřeny až do pokročilých stadií?",
        "back": "1) Okohybná inervace (hlavové nervy III, IV, VI – umožňuje komunikaci pomocí Eye-Trackeru), 2) senzitivní systém (žádná porucha citlivosti), 3) sfinktery močového měchýře a rekta (Onufovo jádro v sakrální míše).",
        "hint": "Oči, citlivost a svěrače."
      },
      {
        "id": "fc-K04-3",
        "front": "Co je multifokální motorická neuropatie (MMN) a proč ji musíme vždy odlišit od ALS?",
        "back": "Chronická autoimunitní asymetrická čistě motorická neuropatie bez poruchy čití, která klinicky imituje ALS, ale postihuje pouze periferní nervy (chybí příznaky 1. motoneuronu), na ENG vykazuje motorické kondukční bloky a v séru má často protilátky anti-GM1 IgM. Na rozdíl od ALS je výborně léčitelná intravenózními imunoglobuliny (IVIG)!",
        "hint": "Léčitelný napodobitel ALS s kondukčními bloky a anti-GM1."
      },
      {
        "id": "fc-K04-4",
        "front": "Jak se liší primární laterální skleróza (PLS) od Kennedyho nemoci (SBMA)?",
        "back": "PLS je čisté postižení 1. (centrálního) motoneuronu (spastická paraparéza/kvadruparéza bez atrofií a fascikulací). Kennedyho nemoc (X-vázaná CAG expanze v genu pro androgenní receptor) je čisté postižení 2. motoneuronu u mužů s periorálními fascikulacemi, gynekomastií a testikulární atrofií.",
        "hint": "Čistý 1. motoneuron vs. X-vázaný 2. motoneuron s endokrinními znaky."
      },
      {
        "id": "fc-K04-5",
        "front": "Jaký lék je standardem zpomalení progrese u sporadické ALS a jaký cílený lék existuje pro familiární ALS s mutací SOD1?",
        "back": "U všech forem ALS se podává antiglutamátergní riluzol (50 mg p.o. 2× denně, prodlužuje přežití o 3–6 měsíců). U pacientů s prokázanou mutací genu SOD1 je schválen intratékální antisense oligonukleotid tofersen (Qalsody).",
        "hint": "Riluzol a antisense oligonukleotid tofersen."
      }
    ],
    "quiz": [
      {
        "id": "pq-K04-1",
        "question": "Který nález při vyšetření pacienta s progresivní svalovou slabostí a fascikulacemi svědčí PROTI diagnóze nekomplikované ALS a vyžaduje revizi diagnózy?",
        "options": [
          "Fascikulace jazyka v klidu",
          "Časná porucha sfinkterů s inkontinencí moči, výrazná porucha citlivosti nebo obrna okohybných nervů",
          "Hyperreflexie na atrofické horní končetině",
          "Dysartrie a dysfagie"
        ],
        "correctIndex": 1,
        "explanation": "Senzitivní systém, okohybnost a sfinkterová kontrola (Onufovo jádro) jsou u ALS typicky ušetřeny – jejich postižení svědčí pro jinou diagnózu (např. míšní kompresi, Kennedyho nemoc, polyneuropatii nebo myastenii)."
      },
      {
        "id": "pq-K04-2",
        "question": "Který parametr je klíčový pro načasování zavedení perkutánní endoskopické gastrostomie (PEG) u pacienta s ALS a bulbární dysfagií?",
        "options": [
          "PEG se zakládá včas, ideálně dokud je vitální kapacita plic (FVC) ještě nad 50 %",
          "PEG se zakládá až tehdy, když FVC klesne pod 15 %",
          "PEG je u pacientů s ALS kontraindikována",
          "PEG se zakládá pouze při poklesu hladiny kreatinkinázy"
        ],
        "correctIndex": 0,
        "explanation": "Založení PEG při FVC > 50 % výrazně snižuje periprocedurální respirační riziko a umožňuje včasnou nutriční podporu, která zlepšuje přežití pacientů s ALS."
      },
      {
        "id": "pq-K04-3",
        "question": "54letý muž má pomalu progredující asymetrickou slabost pravé ruky a prstů bez poruchy citlivosti a bez hyperreflexie. Kondukční studie EMG prokáží perzistující motorické kondukční bloky a v séru jsou pozitivní protilátky anti-GM1 IgM. Jaká je diagnóza a léčba volby?",
        "options": [
          "Multifokální motorická neuropatie (MMN) – léčbou 1. volby jsou intravenózní imunoglobuliny (IVIG)",
          "Amyotrofická laterální skleróza – léčbou jsou vysoké dávky kortikoidů",
          "Duchenneova svalová dystrofie – léčbou je pyridostigmin",
          "Friedreichova ataxie – léčbou je riluzol"
        ],
        "correctIndex": 0,
        "explanation": "MMN je důležitý léčitelný napodobitel ALS s motorickými kondukčními bloky a anti-GM1 protilátkami; lékem volby jsou IVIG (kortikoidy naopak mohou stav zhoršit!)."
      }
    ]
  },
  {
    "id": "k03-periferni-hybnost-plexopatie-polyneuropatie-etiologie",
    "number": 3,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q03",
    "title": "Porucha hybnosti periferního typu (plexopatie, polyneuropatie) – nejčastější onemocnění metabolického, toxonutritivního, parainfekčního a autoimunitního typu",
    "shortDesc": "Systematický přehled etiopatogenetických skupin plexopatií a polyneuropatií: metabolické (diabetická distální polyneuropatie a diabetická amyotrofie Bruns-Garland, uremická, hypotyreózní, porfyrická, amyloidová hATTR), toxonutritivní (alkoholická, avitaminózy B1, B6, B12 a deficit mědi, poléková – vinkristin, paklitaxel, oxaliplatina, amiodaron, isoniazid, těžké kovy), parainfekční a infekční (Guillain-Barré syndrom / AIDP / AMAN / Miller-Fisher, neuralgická amyotrofie Parsonage-Turner, neuroborelióza, HIV, herpes zoster) a autoimunitní (CIDP, MMN, vaskulitická mononeuritis multiplex, paraproteinemické a paraneoplastické anti-Hu).",
    "category": "periferni_autonomni",
    "badge": "Plexopatie & Polyneuropatie (Etiologie)",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q03",
        "title": "Plexopatie a polyneuropatie – metabolické, toxonutritivní, parainfekční a autoimunitní příčiny",
        "text": "Komplexní přehled nejčastějších získaných onemocnění nervových pletení a periferních nervů z pohledu jejich etiopatogeneze, elektrofyziologie (axonální vs. demyelinizační léze), diagnostiky a kauzální terapie."
      },
      "sections": [
        {
          "title": "1. Metabolická onemocnění (Diabetes mellitus, Urémie, Amyloidóza)",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Diabetická postižení PNS (nejčastější příčina polyneuropatie!)</h4>\n    <ul>\n      <li><strong>Distální symetrická senzomotorická polyneuropatie (DSPN):</strong> postihuje až 50 % diabetiků (mikroangiopatie <em>vasa nervorum</em> + polyolová dráha a AGEs). Ponožková hypestezie, ztráta vibračního čití, vyhaslý RŠA, pálivé noční bolesti (<em>burning feet</em>), atrofie drobných svalů nohy (kladívkovité prsty, riziko neuropatického vředu diabetické nohy) + <em>diabetická autonomní neuropatie</em> (ortostatická hypotenze, klidová tachykardie, gastroparéza).</li>\n      <li><strong>Diabetická amyotrofie (lumbosakrální radikuloplexus neuropatie / syndrom Brunsův-Garlandův):</strong> ischemická mikrovaskulitida lumbosakrálního plexu (často u DM 2. typu) – akutní až subakutní krutá jednostranná bolest stehna a boku následovaná rychlou atrofií a těžkou parézou <strong>m. quadriceps femoris a m. iliopsoas</strong>, vyhaslým patelárním reflexem a úbytkem hmotnosti.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Další metabolické příčiny</h4>\n    <ul>\n      <li><strong>Uremická polyneuropatie:</strong> při chronickém renálním selhání (GF &lt; 10–15 ml/min); symetrická distální axonální senzomotorická polyneuropatie s paresteziemi, slabostí DKK a častým syndromem neklidných nohou (RLS) – zlepšuje se po dialýze či transplantaci ledviny.</li>\n      <li><strong>Amyloidová polyneuropatie:</strong> získaná (AL amyloidóza u myelomu) nebo hereditární transthyretinová (<strong>hATTR</strong> – mutace genu <em>TTR</em>); progredující axonální polyneuropatie s časným postižením tenkých vláken (bolest, teplota), syndromem karpálního tunelu, autonomní dysfunkcí a kardiomyopatií (cílená léčba stabilizátorem TTR <em>tafamidisem</em> nebo genovým silencingem <em>patisiranem</em>).</li>\n      <li><strong>Porfyrická polyneuropatie:</strong> u akutní intermitentní porfyrie – akutní motorická axonální neuropatie (imituje GBS!) provázená bolestmi břicha, hyponatrémií a psychózou (<strong>CAVE: zákaz porfyrogenních léků – barbituráty, sulfonamidy!</strong>).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "2. Toxonutritivní onemocnění (Alkohol, Karence a Poléková toxicita)",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Jednotka / Vyvolavatel</th>\n      <th>Typ léze a patogeneze</th>\n      <th>Klinický obraz a specifická léčba</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Alkoholická polyneuropatie</strong></td>\n      <td>Axonální senzomotorická (přímá toxicita ethanolu/acetaldehydu + deficit vitaminů B)</td>\n      <td>Pálivé dysestezie plosek, noční křeče v lýtkách, oslabení dorzální flexe nohou (peroneální slabost), vyhaslý RŠA. Léčba: abstinence, substituce vitaminů B₁, B₆, B₁₂</td>\n    </tr>\n    <tr>\n      <td><strong>Karenční polyneuropatie (B₁, B₁₂, Cu, B₆)</strong></td>\n      <td>Axonální / kombinovaná myeloneuropatie (malabsorpce, bariatrická chirurgie, veganství, alkoholismus)</td>\n      <td><em>Deficit B₁ (suchá beri-beri):</em> těžká distální senzomotorická neuropatie + Wernickeova encefalopatie.<br><em>Deficit B₁₂ a mědi (Cu):</em> polyneuropatie + funikulární myelóza (vyhaslý RŠA + Babinski+!).<br><em>Vitamin B₆ (pyridoxin):</em> deficit při léčbě <strong>isoniazidem</strong> (vždy podávat profylakticky B₆!); předávkování B₆ (&gt; 200–500 mg/d) působí senzitivní ganglionopatii</td>\n    </tr>\n    <tr>\n      <td><strong>Cytostatika (CIPN)</strong></td>\n      <td>Axonální (mikrotubulární toxicita / poškození spinálních ganglií)</td>\n      <td><em>Vinkristin:</em> senzomotorická neuropatie + autonomní ileus a parézy hlavových nervů.<br><em>Paklitaxel / docetaxel:</em> distální senzomotorická neuropatie.<br><em>Oxaliplatina:</em> akutní chladem provokované dysestezie + chronická senzorická ataxie</td>\n    </tr>\n    <tr>\n      <td><strong>Ostatní léky a těžké kovy</strong></td>\n      <td>Axonální nebo smíšená demyelinizační (amiodaron)</td>\n      <td><em>Léky:</em> <strong>amiodaron</strong>, metronidazol, linezolid, nitrofurantoin.<br><em>Těžké kovy:</em> <strong>olovo</strong> (čistě motorická paréza <em>n. radialis</em> – „padající ruka“), <strong>arsen</strong> a <strong>thalium</strong> (bolestivá neuropatie + alopecie a Meesovy proužky na nehtech)</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Parainfekční a Infekční onemocnění",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Guillainův-Barrého syndrom (GBS) a varianty</h4>\n    <ul>\n      <li><strong>Etiopatogeneze:</strong> akutní postinfekční autoimunitní polyradikuloneuritida (1–3 týdny po infekci <strong>Campylobacter jejuni</strong>, CMV, EBV, <em>Mycoplasma pneumoniae</em>, Zika). Molekulární mimikry mezi lipooligosacharidy <em>C. jejuni</em> a gangliosidy nervů (GM1, GD1a, GQ1b).</li>\n      <li><strong>Klinika:</strong> rychle progredující <strong>vzestupná chabá paréza až kvadruparéza</strong> (progrese končí do 4 týdnů), <strong>generalizovaná areflexie</strong>, oboustranná obrna n. VII (<em>diplegia facialis</em>), riziko <strong>respiračního selhání</strong> (monitorovat FVC po 4–6 h – pravidlo 20/30/40!) a <strong>autonomních arytmií</strong>. Varianty: <em>AIDP</em> (demyelinizační), <em>AMAN/AMSAN</em> (axonální), <strong>Miller-Fisherův syndrom</strong> (oftalmoplegie + ataxie + areflexie, protilátky <strong>anti-GQ1b</strong>).</li>\n      <li><strong>Diagnostika a léčba:</strong> likvor – <strong>albuminocytologická disociace</strong> (vysoká bílkovina od 2. týdne při normálním počtu buněk); ENG – prodloužení F-vln a kondukční bloky. Léčba: <strong>IVIG (0,4 g/kg/den po 5 dní)</strong> nebo <strong>plazmaferéza (PE)</strong>. <strong>CAVE: Kortikoidy jsou u akutního GBS kontraindikovány!</strong></li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Neuralgická amyotrofie a Infekční neuropatie</h4>\n    <ul>\n      <li><strong>Neuralgická amyotrofie (idiopatická brachiální plexitida / syndrom Parsonage-Turner):</strong> často parainfekční či po očkování; náhlá <strong>extrémně krutá noční bolest ramene a lopatky</strong>, po jejímž ústupu za několik dní vzniká chabá paréza a rychlá atrofie svalů pletence (<em>m. serratus anterior</em> → <strong>scapula alata</strong>, <em>m. deltoideus</em>, <em>m. supraspinatus</em>). Léčba: kortikoidy v akutní bolestivé fázi + rehabilitace.</li>\n      <li><strong>Lymeská neuroborelióza (Bannwarthův syndrom):</strong> subakutní meningopolyradikuloneuritida – noční radikulární bolesti, obrna n. VII (často oboustranná), lymfocytární pleocytóza v moku s intratékální syntézou anti-<em>Borrelia</em> protilátek (léčba doxycyklin p.o. nebo ceftriaxon i.v.).</li>\n      <li><strong>Další infekce:</strong> HIV (distální symetrická polyneuropatie, CMV polyradikulitida), herpes zoster (segmentální motorická paréza), difterická polyneuropatie (obrna měkkého patra a akomodace).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "4. Autoimunitní, Vaskulitické a Paraneoplastické neuropatie",
          "content": "<ul>\n  <li><strong>Chronická zánětlivá demyelinizační polyradikuloneuropatie (CIDP):</strong> chronická obdoba GBS s progresí nebo relapsy trvajícími <strong>&gt; 8 týdnů</strong>. Symetrická <strong>proximální i distální</strong> svalová slabost HKK i DKK, areflexie, senzorická ataxie; v likvoru albuminocytologická disociace, na ENG multifokální demyelinizace (zpomalení NCV, prodloužené DML a F-vlny, kondukční bloky). <strong>Na rozdíl od GBS jsou u CIDP lékem 1. volby kortikosteroidy</strong> (prednison / pulzy methylprednisolonu), dále <strong>IVIG</strong> / SCIG nebo plazmaferéza.</li>\n  <li><strong>Multifokální motorická neuropatie (MMN):</strong> asymetrická čistě motorická neuropatie (začíná na HK – imituje ALS!), bez poruchy čití, na ENG <strong>motorické kondukční bloky</strong>, v séru protilátky <strong>anti-GM1 IgM</strong> (~50 %). Léčba: <strong>IVIG</strong> (kortikoidy a plazmaferéza jsou neúčinné a zhoršují stav!).</li>\n  <li><strong>Vaskulitická neuropatie (<em>mononeuritis multiplex</em>):</strong> ischemická nekróza <em>vasa nervorum</em> při systémových vaskulitidách (polyarteritis nodosa, ANCA-vaskulitidy EGPA/GPA/MPA, SLE, revmatoidní artritida) nebo nesystémové vaskulitidě PNS – akutní bolestivý asymetrický výpadek více nesouvisejících nervů; léčba: vysokodávkované kortikoidy + cyklofosfamid / rituximab.</li>\n  <li><strong>Paraproteinemické a Paraneoplastické neuropatie:</strong> MGUS IgM s protilátkami <strong>anti-MAG</strong> (distální demyelinizační senzorická ataktická neuropatie s třesem), POEMS syndrom (polyneuropatie, organomegalie, endokrinopatie, M-protein, kožní změny); paraneoplastická subakutní senzitivní neuronopatie s protilátkami <strong>anti-Hu</strong> u malobuněčného karcinomu plic (SCLC).</li>\n</ul>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K03-1",
          "title": "Klinická kazuistika – Odlišení GBS od CIDP a volba léčby",
          "question": "44letá žena přichází pro 3 měsíce postupně se zhoršující slabost dolních i horních končetin – má potíže vstát z nízké židle, nevyjde schody a neudrží těžší hrnec, navíc má necitlivé prsty nohou a rukou a vrávorá ve tmě. Při vyšetření zjišťujete symetrickou proximální i distální slabost HKK i DKK (síla 3+/5), generalizovanou areflexii a výraznou poruchu vibračního čití a polohocitu. Likvor vykazuje bílkovinu 1,85 g/l při 2 lymfocytech/µl a ENG prokazuje výrazné multifokální zpomalení rychlostí vedení s kondukčními bloky.\n\nKlinický úkol: Stanovte přesnou diagnózu, odlište ji od Guillainova-Barrého syndromu (GBS) a uveďte rozdílnou strategii léčby.",
          "answer": "• Diagnóza: Chronická zánětlivá demyelinizační polyradikuloneuropatie (CIDP) – splňuje klinická (symetrická proximální i distální slabost s areflexií trvající > 8 týdnů), likvorová (albuminocytologická disociace) i elektrofyziologická (multifokální demyelinizační léze) kritéria.\n• Odlišení od GBS: U akutního GBS dosahuje progrese maxima do 4 týdnů (vrchol do 2–4 týdnů) a slabost bývá spíše vzestupná disto-proximální; u CIDP onemocnění progreduje kontinuálně nebo relabuje déle než 8 týdnů a postihuje typicky současně proximální i distální svalové skupiny.\n• Zásadní rozdíl v terapii: Zatímco u akutního GBS jsou kortikosteroidy neúčinné a kontraindikované (léčí se pouze IVIG nebo plazmaferézou), u CIDP jsou kortikosteroidy (prednison 1 mg/kg/den nebo pulzy methylprednisolonu) jedním ze základních léků 1. volby společně s intravenózními či subkutánními imunoglobuliny (IVIG/SCIG) a plazmaferézou!",
          "keyPoints": [
            "Diagnóza: Chronická zánětlivá demyelinizační polyradikuloneuropatie (CIDP – progrese > 8 týdnů, proximální + distální slabost, areflexie).",
            "Likvor a ENG: Albuminocytologická disociace v moku + multifokální demyelinizace s kondukčními bloky na ENG.",
            "Rozdíl v léčbě oproti GBS: U CIDP jsou kortikoidy lékem 1. volby (spolu s IVIG/SCIG), zatímco u akutního GBS jsou kortikoidy kontraindikovány!"
          ],
          "pearl": "Pamatujte na klíčový terapeutický rozdíl: u akutního Guillainova-Barrého syndromu (GBS) kortikoidy NIKDY nepodáváme, zatímco u chronické CIDP jsou kortikoidy základní léčbou první linie!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K03-1",
        "front": "Jak se klinicky projevuje diabetická amyotrofie (syndrom Brunsův-Garlandův) a jaký je její patofyziologický podklad?",
        "back": "Jde o ischemickou mikrovaskulitickou lumbosakrální radikuloplexus neuropatii (nejčastěji u DM 2. typu). Projevuje se akutní krutou jednostrannou bolestí stehna a boku následovanou rychlou atrofií a těžkou parézou m. quadriceps femoris a m. iliopsoas, vyhaslým patelárním reflexem a váhovým úbytkem.",
        "hint": "Ischemická plexopatie u diabetika s postižením stehna."
      },
      {
        "id": "fc-K03-2",
        "front": "Jaká je triáda Miller-Fisherova syndromu a jaké protilátky jsou pro něj vysoce specifické?",
        "back": "1) Akutní oftalmoplegie, 2) senzorická ataxie, 3) areflexie (bez výrazné slabosti končetin). Vysoce specifické jsou protilátky anti-GQ1b (> 95 % pozitivita).",
        "hint": "Varianta GBS postihující okohybné nervy a koordinaci."
      },
      {
        "id": "fc-K03-3",
        "front": "Jaké tři neurologické komplikace může vyvolat předávkování nebo deficit vitaminu B6 (pyridoxinu)?",
        "back": "Deficit vitaminu B6 (např. při léčbě tuberkulózy isoniazidem bez profylaxe) způsobuje distální senzomotorickou polyneuropatii (a u kojenců farmakorezistentní křeče). Vysoké toxické dávky vitaminu B6 (> 200–500 mg/den) vyvolávají těžkou senzitivní neuronopatii (ganglionopatii) s ataxií.",
        "hint": "Isoniazid vs. megadávky vitaminu B6."
      },
      {
        "id": "fc-K03-4",
        "front": "Co je neuralgická amyotrofie (syndrom Parsonage-Turner) a jaký typický příznak na lopatce často vyvolává?",
        "back": "Akutní (často parainfekční či po očkování) autoimunitní zánět brachiálního plexu, který začíná krutou noční bolestí ramene a lopatky, po jejímž ústupu se rozvíjí chabá paréza a atrofie svalů pletence – při postižení n. thoracicus longus (m. serratus anterior) vzniká odstávající lopatka (scapula alata).",
        "hint": "Krutá bolest ramene vystřídaná parézou pletence a scapula alata."
      },
      {
        "id": "fc-K03-5",
        "front": "Jaký je hlavní klinický a elektrofyziologický obraz vaskulitické neuropatie (mononeuritis multiplex)?",
        "back": "Akutní či subakutní bolestivý, asymetrický a postupný výpadek několika anatomicky nesouvisejících periferních nervů (např. n. peroneus vpravo a n. ulnaris vlevo) s axonálním poškozením na EMG v důsledku ischemie vasa nervorum.",
        "hint": "Asymetrické postižení jednotlivých nesouvisejících nervů."
      }
    ],
    "quiz": [
      {
        "id": "pq-K03-1",
        "question": "Který patogen je nejčastějším infekčním spouštěčem Guillainova-Barrého syndromu (GBS) mechanismem molekulárních mimikry?",
        "options": [
          "Campylobacter jejuni",
          "Borrelia burgdorferi",
          "Treponema pallidum",
          "Clostridium tetani"
        ],
        "correctIndex": 0,
        "explanation": "Enteritida způsobená Campylobacter jejuni předchází rozvoji GBS nejčastěji (cca 30–40 % případů) v důsledku zkřížené imunitní reakce proti gangliosidům GM1/GD1a."
      },
      {
        "id": "pq-K03-2",
        "question": "Který lék se musí vždy preventivně podávat současně s isoniazidem při léčbě tuberkulózy jako prevence polékové periferní neuropatie?",
        "options": [
          "Vitamin B6 (pyridoxin)",
          "Vitamin C",
          "Vitamin K",
          "Acetazolamid"
        ],
        "correctIndex": 0,
        "explanation": "Isoniazid interferuje s metabolismem pyridoxinu a zvyšuje jeho renální exkreci, což bez suplementace vitaminem B6 vede k rozvoji toxicko-karenční polyneuropatie."
      },
      {
        "id": "pq-K03-3",
        "question": "U pacienta s chronickou zánětlivou demyelinizační polyradikuloneuropatií (CIDP) progreduje slabost déle než 3 měsíce. Která léčba patří mezi metody první volby?",
        "options": [
          "Kortikosteroidy (prednison / methylprednisolon) nebo intravenózní imunoglobuliny (IVIG)",
          "Pouze vitamin E a rehabilitace bez imunoterapie",
          "Karbamazepin 600 mg denně",
          "Riluzol 50 mg 2× denně"
        ],
        "correctIndex": 0,
        "explanation": "U CIDP jsou kortikosteroidy, IVIG (případně SCIG) a plazmaferéza vysoce účinnými léčebnými modalitami první linie."
      }
    ]
  },
  {
    "id": "k02-porucha-hybnosti-periferniho-typu-topika-uzinove-syndromy",
    "number": 2,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q02",
    "title": "Porucha hybnosti periferního typu (monoparéza, mononeuropatie, plexopatie, polyneuropatie) – klinické příznaky, topická diagnostika, etiologie, navržení diagnostického postupu (kořenový syndrom HK a DK, úžinové syndromy – n. medianus, n. ulnaris)",
    "shortDesc": "Syndrom periferní (chabé) parézy (léze 2. motoneuronu), klasifikace poranění nervu (neurapraxie, axonotméza, neurotméza), topická diagnostika (monoparéza, mononeuropatie, plexopatie, polyneuropatie, radikulopatie HK C5–C8 a DK L4–S1, léze n. radialis a n. peroneus), detailní rozbor úžinových syndromů n. medianus (syndrom karpálního tunelu, n. interosseus ant.) a n. ulnaris (kubitální tunel, Guyonův kanál, Fromentův příznak) a diagnostický algoritmus (ENG/EMG, HRUS, MRI).",
    "category": "motorika_nervy",
    "badge": "Periferní paréza & Úžinové syndromy",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q02",
        "title": "Porucha hybnosti periferního typu, kořenové a úžinové syndromy",
        "text": "Klinický obraz léze periferního motoneuronu, topická diferenciální diagnostika (mononeuropatie, plexopatie, radikulopatie HK a DK, polyneuropatie), podrobná anatomie a klinika úžinových syndromů n. medianus a n. ulnaris a racionální diagnostický postup pomocí EMG, ultrazvuku a MRI."
      },
      "sections": [
        {
          "title": "1. Klinické příznaky syndromu periferní (chabé) parézy a Poranění nervu",
          "content": "<p><strong>Syndrom periferní (chabé) parézy</strong> vzniká poškozením <strong>2. (dolního) motoneuronu</strong> kdekoli na jeho dráze od těla α-motoneuronu v předním rohu míšním (nebo jádře hlavového nervu) přes přední kořen a nervový plexus až po periferní nerv:</p>\n<ul>\n  <li><strong>1. Chabá svalová slabost (paréza až plegie):</strong> omezená na anatomickou distribuci myotomu, plexu nebo periferního nervu.</li>\n  <li><strong>2. Svalová hypotonie až atonie:</strong> snížení odporu při pasivním pohybu z přerušení reflexního oblouku a gama-smyčky.</li>\n  <li><strong>3. Hyporeflexie až areflexie:</strong> oslabení nebo vyhasnutí příslušných šlachookosticových reflexů.</li>\n  <li><strong>4. Časná a výrazná neurogenní svalová atrofie:</strong> rozvíjí se již během 2–3 týdnů po denervaci svalu.</li>\n  <li><strong>5. Svalové fascikulace a denervační aktivita:</strong> viditelné spontánní záškuby motorických jednotek (typické zejména pro lézi předních rohů míšních) a fibrilace / pozitivní ostré vlny (PSW) v klidovém jehlovém EMG; pyramidové spastické jevy (Babinski) jsou negativní.</li>\n</ul>\n<p class=\"mt-2\"><strong>Seddonova / Sunderlandova klasifikace poranění nervu:</strong> <strong>Neurapraxie</strong> (fokální demyelinizace s blokem vedení při zachované kontinuitě axonu – plná úprava během dnů až týdnů, např. po tlaku ve spánku), <strong>Axonotméza</strong> (přerušení axonu se zachováním vazivových obalů endoneuria/perineuria – Wallerova degenerace distálně, axon dorůstá rychlostí ~1 mm/den), <strong>Neurotméza</strong> (kompletní přetětí nervu včetně vazivových obalů – vyžaduje mikrochirurgickou suturu).</p>"
        },
        {
          "title": "2. Topická diagnostika (Monoparéza, Mononeuropatie, Plexopatie, Radikulopatie)",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Topická úroveň</th>\n      <th>Motorický a senzitivní rozsah</th>\n      <th>Klíčové odlišení a příklady</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Monoparéza</strong></td>\n      <td>Oslabení jedné celé končetiny (HK nebo DK)</td>\n      <td>Nutno odlišit <em>periferní monoparézu</em> (rozsáhlá plexopatie, poliomyelitida) od <em>centrální monoparézy</em> (malá kortikální léze motorického homunkula – hyperreflexie, Babinski+)</td>\n    </tr>\n    <tr>\n      <td><strong>Mononeuropatie</strong></td>\n      <td>Výpadek přesně v anatomické zóně <strong>jednoho periferního nervu</strong></td>\n      <td><em>N. radialis</em> („kapavá ruka / labutí šíje“ – vázne extenze zápěstí a prstů při útlaku v <em>sulcus n. radialis</em> humeru); <em>n. peroneus communis</em> (útlak za hlavičkou fibuly – <strong>padající špička / stepáž</strong>, vázne dorzální flexe a everze nohy, <strong>RŠA je zachován!</strong>)</td>\n    </tr>\n    <tr>\n      <td><strong>Plexopatie</strong></td>\n      <td>Deficit zahrnuje svaly a kůži z <strong>více periferních nervů a více segmentů</strong></td>\n      <td><em>Horní brachiální plexopatie (Erb-Duchenne, C5–C6):</em> „ruka číšníka“ (vázne abdukce ramene a flexe lokte, prsty intaktní). <em>Dolní (Klumpke, C8–Th1):</em> drápovitá ruka + Hornerův sy. Na EMG jsou paraspinní svaly ušetřeny!</td>\n    </tr>\n    <tr>\n      <td><strong>Radikulopatie (kořenový syndrom)</strong></td>\n      <td>Bolest a hypestezie v <strong>dermatomu</strong> + slabost klíčového svalu (<strong>myotomu</strong>) + výpadek reflexu</td>\n      <td><strong>HK:</strong> <strong>C5</strong> (<em>m. deltoideus</em>, bicipitální r.), <strong>C6</strong> (<em>m. biceps</em>, bicipitální/styloradiální r., 1.–2. prst), <strong>C7</strong> (<em>m. triceps</em>, tricipitální r., 3. prst), <strong>C8</strong> (svaly ruky, reflex flexorů, 4.–5. prst).<br><strong>DK:</strong> <strong>L4</strong> (<em>m. quadriceps</em>, patelární r., vnitřní kotník), <strong>L5</strong> (vázne chůze po patách, nárt a palec), <strong>S1</strong> (vázne chůze po špičkách, vyhaslý RŠA, malíková hrana). Na ENG je <strong>normální SNAP</strong> (pregangliová léze)!</td>\n    </tr>\n    <tr>\n      <td><strong>Polyneuropatie</strong></td>\n      <td>Difuzní symetrická distální distribuce (<strong>„ponožky a rukavice“</strong>)</td>\n      <td>Metabolické (DM), toxické (alkohol, chemoterapie), karenční (B₁, B₁₂), autoimunitní (GBS, CIDP)</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Úžinové syndromy horní končetiny – n. medianus a n. ulnaris",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Úžinové syndromy nervus medianus</h4>\n    <ul>\n      <li><strong>1. Syndrom karpálního tunelu (CTS – nejčastější úžinový syndrom vůbec, ~90 %!):</strong>\n        <ul>\n          <li><em>Anatomie a etiologie:</em> útlak <em>n. medianus</em> pod tuhým <em>retinaculum flexorum (lig. carpi transversum)</em> v zápěstí. Rizikové faktory: stereotypní přetěžování zápěstí, vibrace, <strong>diabetes mellitus, hypotyreóza, revmatoidní artritida, těhotenství, akromegalie</strong>, stavy po Collesově zlomenině.</li>\n          <li><em>Klinika:</em> noční pálivé brnění a bolesti <strong>1., 2., 3. a radiální poloviny 4. prstu</strong> (<em>brachialgia paraesthetica nocturna</em>) s úlevou po protřepání ruky (<strong>flick sign</strong>); v pokročilém stadiu vypadávání drobných předmětů a <strong>atrofie thenaru</strong> (<em>m. abductor pollicis brevis, m. opponens pollicis</em> – vázne opozice palce, „opičí ruka“).</li>\n          <li><em>Testy:</em> <strong>Phalenův test</strong> (maximální flexe v zápěstích 60 s), <strong>Tinelův příznak</strong> (poklep nad karpálním tunelem), <strong>Durkanův kompresní test</strong>.</li>\n          <li><em>EMG a léčba:</em> na ENG prodloužení <strong>distální motorické latence (DML &gt; 4,2–4,5 ms)</strong> a zpomalení senzitivního vedení přes zápěstí; na UZ zvětšení plochy průřezu nervu (CSA ≥ 10–12 mm²). Léčba: lehké formy – noční neutrální ortéza zápěstí, lokální obstřik kortikoidem; těžké formy (atrofie thenaru, axonální denervace) – chirurgické protětí <em>retinaculum flexorum</em>.</li>\n        </ul>\n      </li>\n      <li><strong>2. Syndrom pronator teres / Syndrom n. interosseus anterior (Kilohův-Nevinův sy):</strong> vysoký útlak na předloktí; u léze <em>n. interosseus anterior</em> je čistě motorická obrna flexe distálních článků palce a ukazováku (pacient neudělá kroužek „OK“, ale špetku naplocho – <em>pinch sign</em>) bez poruchy čití!</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Úžinové syndromy nervus ulnaris</h4>\n    <ul>\n      <li><strong>1. Syndrom kubitálního tunelu (2. nejčastější úžinový syndrom!):</strong>\n        <ul>\n          <li><em>Anatomie:</em> komprese <em>n. ulnaris</em> v oblasti lokte v <em>sulcus n. ulnaris</em> za mediálním epikondylem humeru nebo pod aponeurózou <em>m. flexor carpi ulnaris</em> (Osborneův vaz).</li>\n          <li><em>Klinika:</em> brnění a hypestezie <strong>malíku a ulnární poloviny prsteníku (4.–5. prst)</strong> a <strong>ulnární strany dlaně i hřbetu ruky</strong>, slabost abdukce/addukce prstů (<em>mm. interossei</em>), atrofie hypothenaru a 1. dorzálního interoseálního prostoru, <strong>drápovitá ruka</strong> (hyperextenze v MCP a flexe v PIP/DIP kloubech 4. a 5. prstu).</li>\n          <li><em>Specifické testy:</em> <strong>Fromentův příznak</strong> (při snaze udržet papír mezi nataženým palcem a ukazovákem selhává <em>m. adductor pollicis</em> [n. ulnaris] a pacient kompenzačně flektuje distální článek palce pomocí <em>m. flexor pollicis longus</em> [n. medianus]!), <strong>Wartenbergův příznak</strong> (mimovolní abdukce malíku), Tinelův příznak v kubitálním tunelu.</li>\n        </ul>\n      </li>\n      <li><strong>2. Syndrom Guyonova kanálu:</strong> komprese <em>n. ulnaris</em> na volární straně zápěstí mezi <em>os pisiforme</em> a <em>hamulus ossis hamati</em> (typicky u cyklistů tlakem o řídítka nebo při gangliu). Na rozdíl od kubitálního tunelu je zde <strong>zachována citlivost na dorzální ulnární straně ruky</strong> (<em>ramus dorsalis</em> odstupuje nad zápěstím!) a jsou ušetřeny hluboké flexory 4. a 5. prstu!</li>\n      <li><em>Léčba lézí n. ulnaris:</em> vyvarovat se opírání o lokty a dlouhodobé flexe v lokti, noční extenční dlaha lokte; při motorickém deficitu a atrofiích chirurgická dekomprese (<em>in situ</em> nebo přední transpozice nervu).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "4. Navržení diagnostického postupu",
          "content": "<ol>\n  <li><strong>Cílená anamnéza a neurologické vyšetření:</strong> pátrání po traumatu, otlaku ve spánku či sádrovém obvazu, pracovní zátěži, bolestech páteře, diabetu a hypotyreóze; vyšetření svalové síly jednotlivých svalů (0–5 dle MRC), šlachookosticových reflexů, přesné mapování poruchy čití (odlišení dermatomu od inervační oblasti nervu) a provokační testy (Phalen, Tinel, Froment, Spurling, Lasègue).</li>\n  <li><strong>Elektromyografie (ENG + jehlová EMG – metoda volby!):</strong>\n    <ul>\n      <li><em>Kondukční studie (ENG):</em> přesně lokalizují úžinovou kompresi pomocí fokálního zpomalení rychlosti vedení a prodloužení DML (např. metoda <em>inching</em> po 1–2 cm přes loket či zápěstí) a odliší postgangliovou mononeuropatii/plexopatii (snížené SNAP) od pregangliové kořenové radikulopatie (normální SNAP).</li>\n      <li><em>Jehlová EMG:</em> hodnotí rozsah aktivní axonální denervace (fibrilace, PSW) a chronické reinervace, což je klíčové pro indikaci chirurgické dekomprese!</li>\n    </ul>\n  </li>\n  <li><strong>Vysokofrekvenční ultrazvuk periferních nervů (HRUS):</strong> neinvazivně zobrazí otok a rozšíření nervu proximálně od místa útlaku, ganglion, tumor či traumatické přerušení nervu.</li>\n  <li><strong>MRI páteře nebo brachiálního/lumbosakrálního plexu:</strong> indikována při podezření na kořenovou kompresi výhřezem disku nebo infiltraci plexu (Pancoastův tumor, hematom).</li>\n  <li><strong>Laboratorní screening systémových predispozic:</strong> glykemie/HbA1c, TSH/fT4, jaterní a renální funkce, vitaminy B₁, B₆, B₁₂.</li>\n</ol>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K02-1",
          "title": "Klinická kazuistika – Úžinová léze n. ulnaris vs. radikulopatie C8",
          "question": "47letý administrativní pracovník, který si při práci u počítače pravidelně opírá levý loket o tvrdou hranu stolu, přichází pro 2 měsíce trvající brnění levého malíku a prsteníku a slabost stisku levé ruky (neotevře lahev). Při vyšetření zjišťujete oploštění hypothenaru a propadlý prostor mezi 1. a 2. metakarpem vlevo, pozitivní Fromentův příznak (při tahu za papír mezi palcem a ukazovákem dochází ke flexi distálního článku palce) a sníženou citlivost na volární i dorzální ulnární straně ruky a 4.–5. prstu. Reflex flexorů prstů i tricipitální reflex jsou symetricky výbavné a pohyby krční páteře jsou volné a nebolestivé.\n\nKlinický úkol: Určete přesnou lokalizaci léze, vysvětlete Fromentův příznak a navrhněte potvrzující vyšetření a léčbu.",
          "answer": "• Diagnóza a lokalizace léze: Syndrom kubitálního tunelu vlevo (úžinová komprese nervus ulnaris v sulcus n. ulnaris v oblasti lokte). Postižení dorzální ulnární strany ruky spolehlivě odlišuje kompresi v lokti od distálnějšího Guyonova kanálu v zápěstí (ramus dorsalis n. ulnaris odstupuje nad zápěstím!), a zachované reflexy bez bolestí krční páteře svědčí proti radikulopatii C8.\n• Vysvětlení Fromentova příznaku: Při paréze n. ulnaris selhává m. adductor pollicis (hlavní adduktor palce), proto pacient při snaze udržet papír mezi palcem a ukazovákem reflexně zapojí zdravý m. flexor pollicis longus (inervovaný z n. medianus), což se projeví výraznou flexí distálního článku palce.\n• Diagnostika a terapie: Provedení ENG/EMG (průkaz fokálního zpomalení rychlosti vedení n. ulnaris přes loket pomocí inching techniky a posouzení denervace v m. interosseus dorsalis I) + HRUS lokte. Léčba: režimová opatření (zákaz opírání o lokty, měkká podložka, noční extenční ortéza lokte); vzhledem k přítomné atrofii drobných svalů ruky je indikována konzultace chirurga/neurochirurga k chirurgické dekompresi kubitálního tunelu.",
          "keyPoints": [
            "Diagnóza: Syndrom kubitálního tunelu (úžinová léze n. ulnaris v lokti) – postižení dorzální ulnární strany ruky ji odlišuje od Guyonova kanálu.",
            "Fromentův příznak: Náhradní flexe distálního článku palce (m. flexor pollicis longus – n. medianus) při slabosti m. adductor pollicis (n. ulnaris).",
            "Postup: ENG/EMG (inching přes loket) + HRUS lokte; režimová opatření a při atrofiích ruky chirurgická dekomprese."
          ],
          "pearl": "Zachovaná citlivost na dorzální ulnární straně ruky a malíku u léze n. ulnaris lokalizuje kompresi distálně do Guyonova kanálu v zápěstí, zatímco výpadek dorzální citlivosti znamená proximálnější lézi v kubitálním tunelu v lokti!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K02-1",
        "front": "Jak se liší neurapraxie, axonotméza a neurotméza při poranění periferního nervu?",
        "back": "Neurapraxie = přechodný blok vedení z fokální demyelinizace při intaktním axonu (plná úprava během týdnů). Axonotméza = přerušení axonu se zachováním vazivových obalů nervu (Wallerova degenerace, regenerace ~1 mm/den). Neurotméza = kompletní přetětí celého nervu včetně vazivových obalů (nutná chirurgická sutura).",
        "hint": "Seddonova klasifikace stupňů poranění periferního nervu."
      },
      {
        "id": "fc-K02-2",
        "front": "Co je Fromentův příznak a jak se vyšetřuje?",
        "back": "Test parézy nervus ulnaris: pacient má udržet list papíru pevně stisknutý mezi nataženým palcem a radiální stranou ukazováku. Při paréze m. adductor pollicis (n. ulnaris) pacient kompenzačně flektuje distální článek palce pomocí m. flexor pollicis longus (n. medianus).",
        "hint": "Kompenzační flexe koncového článku palce při držení papíru."
      },
      {
        "id": "fc-K02-3",
        "front": "Jak odlišíte syndrom kubitálního tunelu (útlak n. ulnaris v lokti) od syndromu Guyonova kanálu (útlak v zápěstí)?",
        "back": "U syndromu Guyonova kanálu v zápěstí je zachována citlivost na dorzální ulnární straně ruky a malíku (ramus dorsalis n. ulnaris odstupuje nad zápěstím) a jsou ušetřeny hluboké flexory 4. a 5. prstu. U kubitálního tunelu v lokti je porušena citlivost i na dorzu ruky.",
        "hint": "Odstup ramus dorsalis n. ulnaris nad zápěstím."
      },
      {
        "id": "fc-K02-4",
        "front": "Jak rychle u lůžka odlišíte periferní parézu n. peroneus communis od radikulopatie S1?",
        "back": "U parézy n. peroneus communis (útlak za hlavičkou fibuly) je padající špička nohy (vázne dorzální flexe a everze nohy – stepáž), ale plantární flexe a reflex Achillovy šlachy (RŠA) jsou zachovány! U radikulopatie S1 vázne plantární flexe (chůze po špičkách) a RŠA je vyhaslý.",
        "hint": "Dorzální flexe vs. plantární flexe a reflex Achillovy šlachy."
      },
      {
        "id": "fc-K02-5",
        "front": "Jaký je elektrofyziologický průkaz syndromu karpálního tunelu (CTS) a kdy je indikována operace?",
        "back": "Na ENG je prodloužení distální motorické latence (DML > 4,2–4,5 ms) n. medianus na m. abductor pollicis brevis a zpomalení senzitivního vedení přes zápěstí. Chirurgické protětí retinaculum flexorum je indikováno při atrofii thenaru, axonální denervaci na jehlovém EMG nebo selhání konzervativní terapie.",
        "hint": "DML n. medianus a indikace k protětí retinaculum flexorum."
      }
    ],
    "quiz": [
      {
        "id": "pq-K02-1",
        "question": "45letý muž usnul po oslavě s paží přehozenou přes tvrdé opěradlo židle. Ráno má 'kapavou ruku' (neschopnost dorzální extenze zápěstí a prstů) a necitlivost na hřbetu ruky mezi palcem a ukazovákem. Který nerv a kde byl utlačen?",
        "options": [
          "Nervus radialis v sulcus nervi radialis humeru ('obrna sobotní noci')",
          "Nervus medianus v karpálním tunelu",
          "Nervus ulnaris v Guyonově kanálu",
          "Nervus axillaris v axile"
        ],
        "correctIndex": 0,
        "explanation": "Komprese n. radialis v sulcus n. radialis na zadní ploše humeru způsobuje výpadek extenzorů zápěstí a prstů ('kapavá ruka / labutí šíje') s hypestezií v autonomní zóně na dorzu ruky mezi 1. a 2. metakarpem."
      },
      {
        "id": "pq-K02-2",
        "question": "Které z následujících endokrinních a metabolických onemocnění je klasickým predisponujícím faktorem pro vznik bilaterálního syndromu karpálního tunelu?",
        "options": [
          "Hypotyreóza, diabetes mellitus a akromegalie",
          "Hypertyreóza a Addisonova choroba",
          "Diabetes insipidus",
          "Feochromocytom"
        ],
        "correctIndex": 0,
        "explanation": "Myxedematózní prosáknutí pojiva u hypotyreózy, diabetická mikroangiopatie a zvětšení měkkých tkání u akromegalie či těhotenství zvyšují tlak v karpálním tunelu."
      },
      {
        "id": "pq-K02-3",
        "question": "Pacient má slabost flexe posledního článku palce a ukazováku (nedokáže vytvořit kroužek 'OK' a místo toho dělá špetku naplocho – pinch sign), ale nemá žádnou poruchu citlivosti na ruce. Která větev n. medianus je postižena?",
        "options": [
          "Nervus interosseus anterior (Kilohův-Nevinův syndrom)",
          "Ramus palmaris n. mediani",
          "Ramus superficialis n. radialis",
          "Nervus musculocutaneus"
        ],
        "correctIndex": 0,
        "explanation": "Nervus interosseus anterior je čistě motorická větev n. medianus na předloktí inervující m. flexor pollicis longus, m. flexor digitorum profundus pro 2.–3. prst a m. pronator quadratus; jeho léze se projevuje izolovanou motorickou slabostí bez výpadku čití."
      }
    ]
  },
  {
    "id": "k01-porucha-hybnosti-centralniho-typu-oblicej-koncetiny",
    "number": 1,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q01",
    "title": "Porucha hybnosti centrálního typu v obličeji a na končetinách (n. VII, hemiparéza, paraparéza, kvadruparéza) – topická diagnostika, etiologie, klinická onemocnění (léze supratentoriální, infratentoriální, kmenové, míšní), navržení diagnostického postupu (dle anamnézy a kliniky)",
    "shortDesc": "Anatomie a patofyziologie centrální (spastické) parézy (1. motoneuron, Wernickeovo-Mannovo držení, zánikové a iritační pyramidové jevy, akutní diachisis/míšní šok), odlišení centrální a periferní parézy n. VII, podrobná topická diagnostika (léze supratentoriální – kortex vs. capsula interna, infratentoriální kmenové – alternující syndromy Weber, Millard-Gubler, Jackson, a míšní léze – krční C1–C4, C5–Th1, hrudní, Brown-Séquard), etiologie a algoritmus diagnostického a terapeuticko-posudkového postupu.",
    "category": "motorika_nervy",
    "badge": "Centrální paréza & Topická dg.",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q01",
        "title": "Porucha hybnosti centrálního typu v obličeji a na končetinách",
        "text": "Syndrom léze centrálního (horního) motoneuronu, odlišení centrální a periferní parézy n. facialis, detailní topická diagnostika supratentoriálních, infratentoriálních/kmenových a míšních lézí (hemiparéza, paraparéza, kvadruparéza), přehled hlavních klinických onemocnění a racionální diagnostický postup podle anamnézy a klinického nálezu."
      },
      "sections": [
        {
          "title": "1. Syndrom centrální (spastické) parézy a Odlišení centrální vs. periferní parézy n. VII",
          "content": "<p><strong>Anatomický základ:</strong> 1. (horní) motoneuron začíná v primární motorické kůře (<em>gyrus praecentralis</em>, BA 4 – motorický homunkulus) a premotorickém kortexu → sestupuje přes <em>corona radiata</em> do <em>capsula interna</em> (<em>tractus corticonuclearis</em> v <em>genu</em>, <em>tractus corticospinalis</em> v <em>crus posterius</em> zpředu dozadu: HK–trup–DK) → mozkový kmen (<em>crura cerebri, basis pontis, pyramides medullae</em>) → v <strong>decussatio pyramidum</strong> se kříží 80–90 % vláken jako <em>tr. corticospinalis lateralis</em> (10–20 % běží nekříženě jako <em>tr. corticospinalis anterior</em>) → α-motoneuron v předním rohu míšním nebo motorickém jádře hlavového nervu.</p>\n<ul>\n  <li><strong>6 kardinálních znaků léze 1. (centrálního) motoneuronu:</strong>\n    <ol>\n      <li><strong>Svalová slabost (paréza/plegie)</strong> s maximem na distálních extenzorech HK a flexorech DK.</li>\n      <li><strong>Spasticita:</strong> zvýšený tonus závislý na rychlosti protažení (<strong>fenomén sklapovacího nože</strong>), převaha antigravitačních svalů → <strong>Wernickeovo-Mannovo držení</strong> (HK v addukci ramene, flexi v lokti, pronaci a flexi zápěstí a prstů; DK v extenzi kyčle a kolene a plantární flexi nohy → cirkumdukční chůze). <em>CAVE: V akutní fázi (akutní CMP, míšní šok) jsou končetiny zpočátku chabé a hyporeflexní (diaschisis); spasticita nastupuje za dny až týdny!</em></li>\n      <li><strong>Hyperreflexie</strong> šlachookosticových reflexů, rozšířená reflexogenní zóna a <strong>klonus</strong> (pately, nohy).</li>\n      <li><strong>Pozitivní pyramidové iritační (spastické) jevy:</strong> extenční na DK (<strong>Babinski</strong>, Chaddock, Oppenheim, Roche), flekční na DK (<strong>Rossolimo</strong>, Žukovskij), na HK (<strong>Juster</strong>, <strong>Trömner</strong>, Hoffmann).</li>\n      <li><strong>Pozitivní pyramidové zánikové (paretické) jevy:</strong> na HK <strong>Mingazzini</strong> (pokles a pronace předpažené končetiny), <strong>Dufour</strong> (pronace), <strong>Rúseq</strong>; na DK <strong>Mingazzini</strong>, <strong>Barré</strong>.</li>\n      <li><strong>Vyhasnutí kožních reflexů</strong> (břišních, kremasterového) a <strong>absence časných neurogenních atrofií</strong>.</li>\n    </ol>\n  </li>\n</ul>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Centrální vs. Periferní paréza nervus facialis (n. VII) – Zkouškový základ!</h4>\n  <ul>\n    <li><strong>Anatomický klíč:</strong> Část jádra n. VII v pontu inervující horní větev (čelo – <em>m. frontalis</em> a <em>m. orbicularis oculi</em>) dostává <strong>bilaterální kortikonukleární inervaci z obou mozkových hemisfér</strong>, zatímco část jádra pro dolní polovinu obličeje (ústa) je inervována pouze zkříženě z kontralaterální hemisféry!</li>\n    <li><strong>Centrální paréza n. VII (supranukleární léze – kortex, capsula interna, kmen nad jádrem):</strong> postihuje <strong>pouze dolní polovinu obličeje kontralaterálně</strong> (pokleslý ústní koutek, vyhlazená nazolabiální rýha), zatímco <strong>čelo je ušetřeno (pacient symetricky svraští čelo) a oko dovře (chybí lagoftalmus a Bellův příznak)</strong>!</li>\n    <li><strong>Periferní paréza n. VII (jádro v pontu nebo kmen nervu – např. Bellova paréza, neuroborelióza, Ramsay-Huntův sy):</strong> postihuje <strong>celou homolaterální polovinu obličeje včetně čela</strong> (nesvráští čelo, vyhlazené vrásky), přítomen <strong>lagoftalmus</strong> (nedovření oční štěrbiny) a <strong>Bellův příznak</strong> (stáčení bulbu vzhůru při pokusu o zavření oka).</li>\n  </ul>\n</div>"
        },
        {
          "title": "2. Topická diagnostika – Supratentoriální, Infratentoriální (kmenové) a Míšní léze",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Anatomická etáž</th>\n      <th>Klinický obraz poruchy hybnosti</th>\n      <th>Specifické doprovodné znaky (klíč k lokalizaci)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>1. Supratentoriální – Kortex</strong><br>(<em>gyrus praecentralis</em>)</td>\n      <td><strong>Neproporcionální kontralaterální hemiparéza</strong> (nebo monoparéza):<br>• Povodí <strong>ACM</strong> (konvexita): převaha <em>faciobrachiální</em> (obličej + HK &gt; DK).<br>• Povodí <strong>ACA</strong> (mediální plocha): převaha <em>krurální</em> (DK &gt; HK).<br>• Bilaterální parasagitální léze (meningeom falxu): může způsobit centrální paraparézu DKK!</td>\n      <td>Centrální paréza n. VII kontralaterálně, konjugovaná deviace bulbů k lézi, fokální motorické záchvaty; v dominantní hemisféře <strong>afázie</strong>, v nedominantní <strong>neglect syndrom</strong>; kontralaterální homonymní hemianopsie</td>\n    </tr>\n    <tr>\n      <td><strong>2. Supratentoriální – Capsula interna</strong><br>(<em>crus posterius + genu</em>)</td>\n      <td><strong>Proporcionální (rovnoměrná) kontralaterální hemiparéza</strong> (stejně těžká na tváři, HK i DK)</td>\n      <td>Chybí korové příznaky (není afázie, neglect ani epileptické záchvaty); při lézi talamu hemihypestézie</td>\n    </tr>\n    <tr>\n      <td><strong>3. Infratentoriální – Mozkový kmen</strong><br>(<em>mesencephalon, pons, medulla</em>)</td>\n      <td><strong>Alternující (zkřížené) kmenové syndromy:</strong> <strong>homolaterální periferní obrna hlavového nervu</strong> + <strong>kontralaterální centrální hemiparéza</strong> končetin!<br><em>Bilaterální kmenové léze:</em> <strong>centrální kvadruparéza / kvadruplegie</strong></td>\n      <td>• <strong>Weberův sy (mesencephalon):</strong> homolaterální paréza <strong>n. III</strong> (ptóza, mydriáza) + kontralaterální hemiparéza.<br>• <strong>Millardův-Gublerův sy (pons):</strong> homolaterální <strong>periferní paréza n. VII</strong> (včetně čela!) ± n. VI + kontralaterální hemiparéza.<br>• <strong>Jacksonův sy (medulla):</strong> homolaterální obrna <strong>n. XII</strong> + kontralaterální hemiparéza.<br>• <strong>Locked-in sy (baze pontu):</strong> kvadruplegie + anartrie při plném vědomí</td>\n    </tr>\n    <tr>\n      <td><strong>4. Míšní léze</strong><br>(<em>krční a hrudní mícha</em>)</td>\n      <td>• <strong>Krční mícha C1–C4:</strong> <strong>centrální kvadruparéza / kvadruplegie</strong> (+ riziko obrny bránice C3–C5!).<br>• <strong>Krční intumescence C5–Th1:</strong> <strong>smíšená kvadruparéza</strong> (chabá periferní paréza HKK + centrální spastická paraparéza DKK).<br>• <strong>Hrudní mícha Th2–L1:</strong> <strong>centrální spastická paraparéza / paraplegie DKK</strong>.<br>• <strong>Hemisekce (Brown-Séquard):</strong> homolaterální centrální hemiparéza (či monoparéza DK)</td>\n      <td><strong>Chybí postižení hlavových nervů (nad C1) a korových funkcí!</strong><br>Klíčové znaky míšní léze: <strong>ostrá senzitivní hladina na trupu</strong> (C4 klíčky, Th4 bradavky, Th10 pupek, Th12 třísla) + <strong>časné sfinkterové poruchy</strong> (retence/inkontinence moči a stolice)</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Etiologie a Hlavní klinická onemocnění",
          "content": "<ul>\n  <li><strong>Vaskulární (náhlý iktální vznik během sekund až minut):</strong> ischemická CMP (aterotrombóza, kardioembolie, lakunární infarkt v <em>capsula interna</em> či pontu, okluze <em>a. basilaris</em>), intracerebrální krvácení (putamen, talamus, pons), epidurální a subdurální hematom, míšní infarkt v povodí <em>a. spinalis anterior</em>.</li>\n  <li><strong>Traumatická (akutní vznik):</strong> kraniocerebrální traumata (kontuze mozku, difuzní axonální poranění), poranění páteře a míchy (iniciální fáze míšního šoku s chabou plegií → přechod do spastické kvadru-/paraplegie).</li>\n  <li><strong>Zánětlivá a demyelinizační (subakutní vznik během dnů až týdnů):</strong> roztroušená skleróza (RRRS, PPMS, SPMS), neuromyelitis optica (NMOSD – anti-AQP4), ADEM, akutní transverzální myelitida, mozkový absces, herpetická encefalitida, epidurální spinální absces.</li>\n  <li><strong>Neoplastická a kompresivní (pozvolná progrese během týdnů až měsíců):</strong> primární mozkové tumory (glioblastom, astrocytom, parasagitální meningeom), mozkové metastázy, <strong>cervikální spondylogenní myelopatie (CSM)</strong>, syndrom maligní míšní komprese (<strong>MSCC</strong> – epidurální metastáza obratle), intradurální extramedulární a intramedulární míšní nádory.</li>\n  <li><strong>Neurodegenerativní, metabolická a vývojová:</strong> amyotrofická laterální skleróza (ALS), primární laterální skleróza (PLS), hereditární spastická paraparéza (HSP – Strümpell-Lorrain), funikulární myelóza (deficit vit. B₁₂), dětská mozková obrna (DMO).</li>\n</ul>"
        },
        {
          "title": "4. Navržení diagnostického postupu (dle anamnézy a kliniky) a Léčba",
          "content": "<ol>\n  <li><strong>Krok 1 – Anamnéza a Topická syntéza z klinického nálezu:</strong> určíme <em>časový profil</em> (iktální vs. subakutní vs. chronický progresivní) a <em>anatomickou etáž</em> (hemiparéza + afázie/centrální n. VII → hemisféra; alternující syndrom → kmen; paraparéza/kvadruparéza + senzitivní hladina na trupu + sfinktery → mícha).</li>\n  <li><strong>Krok 2 – Akutní iktální vznik (suspektní CMP / trauma):</strong>\n    <ul>\n      <li>Statim glukometrie (vyloučení hypoglykemie jako nejčastějšího <em>stroke mimic</em>!).</li>\n      <li><strong>Statim nativní CT mozku + CT angiografie (CTA)</strong> (a CTP při pozdním okně): vyloučení intrakraniálního krvácení a průkaz uzávěru velké tepny (LVO) → u iCMP okamžitá <strong>intravenózní trombolýza (do 4,5 h)</strong> a/nebo <strong>mechanická trombektomie (do 6–24 h)</strong>; u ICH agresivní snížení sTK pod 140 mmHg a reverze antikoagulace.</li>\n    </ul>\n  </li>\n  <li><strong>Krok 3 – Subakutní či chronický průběh / Kmenová nebo míšní léze:</strong>\n    <ul>\n      <li><strong>MRI mozku a/nebo příslušného úseku míchy s kontrastní látkou:</strong> zlatý standard pro zadní jámu lební, roztroušenou sklerózu, tumory, abscesy, cervikální myelopatii (CSM) a maligní míšní kompresi (MSCC – při podezření podat ihned <strong>dexamethason 16–24 mg i.v.</strong>!).</li>\n    </ul>\n  </li>\n  <li><strong>Krok 4 – Elektrofyziologie, likvor a laboratoř:</strong>\n    <ul>\n      <li><strong>Motorické evokované potenciály (MEP)</strong> a <strong>SEP</strong> (objektivizace zpomalení centrálního motorického vedení v kortikospinální dráze); <strong>ENG/EMG</strong> (průkaz případné současné léze 2. motoneuronu u ALS nebo CSM).</li>\n      <li><strong>Lumbální punkce</strong> (OCB a κFLC u RS, neuroinfekce – <strong>CAVE: až po vyloučení intrakraniální expanze na CT/MRI!</strong>); krevní odběry (KO, ionty, CRP, koagulace, vitamin B₁₂, TSH, sérologie boreliózy/syfilis).</li>\n    </ul>\n  </li>\n  <li><strong>Krok 5 – Symptomatická terapie, CAVE a posudková hlediska:</strong>\n    <ul>\n      <li><em>Antispastická léčba a rehabilitace:</em> časná neurorehabilitace (Bobath, Vojta, PNF), perorální myorelaxancia (<strong>baklofen, tizanidin</strong>), lokální aplikace <strong>botulotoxinu A</strong> do spastických svalů, u těžké generalizované spasticity <strong>intratékální baklofenová pumpa (ITB)</strong>.</li>\n      <li><em>CAVE – Funkční (psychogenní) paréza:</em> vždy odlišit od organické centrální parézy pomocí pozitivního <strong>Hooverova příznaku</strong> (mimovolní tlak paretické paty do podložky při flexi zdravé kyčle proti odporu), nekonzistentní slabosti, normálních reflexů, negativního Babinského a normálních MEP!</li>\n      <li><em>Posudková medicína (vyhláška č. 277/2004 Sb.):</em> prevence pádů, posouzení pracovní schopnosti a zdravotní způsobilosti k řízení motorových vozidel (u stabilizované reziduální hemiparézy či paraparézy je řízení možné pouze po schválení a technické úpravě vozidla – automatická převodovka, ruční ovládání).</li>\n    </ul>\n  </li>\n</ol>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K01-1",
          "title": "Klinická kazuistika – Topická diagnostika alternujícího kmenového syndromu vs. hemisférické CMP",
          "question": "64letý hypertonik byl přivezen 60 minut po náhlém vzniku slabosti pravostranných končetin a asymetrie obličeje. Při vyšetření zjišťujete centrální spastickou hemiparézu pravé horní a dolní končetiny s pozitivním Babinským vpravo, ale na obličeji má pacient kompletní periferní parézu levého n. facialis (pokleslý levý koutek, nedovře levé oko s Bellovým příznakem a nesvráští levou polovinu čela) a současně vázne abdukce levého oka zevně (paréza levého n. abducens). Řeči rozumí a mluví jen mírně dysartricky.\n\nKlinický úkol: Určete přesnou topickou lokalizaci léze a název syndromu, vysvětlete zkříženou lateralizaci příznaků a navrhněte okamžitý diagnosticko-terapeutický postup.",
          "answer": "• Topická lokalizace a název syndromu: Ventrální část levé poloviny mostu (pons Varoli) – Millardův-Gublerův alternující kmenový syndrom.\n• Vysvětlení zkřížené lateralizace: Léze v levém ventrálním pontu poškozuje jednak odstupující vlákna levého n. VII a n. VI (což způsobí homolaterální periferní obrnu celého levého obličeje včetně čela a obrnu abdukce levého oka) a současně přeruší dosud nezkříženou levou pyramidovou dráhu (která se zkříží až níže v decussatio pyramidum prodloužené míchy a vyvolá kontralaterální spastickou hemiparézu pravostranných končetin).\n• Diagnosticko-terapeutický postup: Okamžité statimové nativní CT mozku + CT angiografie (CTA) mozkových a krčních tepen (vyloučení pontinní hemoragie a zhodnocení průchodnosti arteria basilaris a pontinních větví), změření glykemie glukometrem a při vyloučení kontraindikací zahájení intravenózní trombolýzy (altepláza 0,9 mg/kg nebo tenektepláza 0,25 mg/kg i.v.) v časovém okně do 4,5 hodiny (případně mechanická trombektomie při okluzi a. basilaris).",
          "keyPoints": [
            "Topická diagnóza: Millardův-Gublerův alternující syndrom v levém ventrálním pontu.",
            "Klíč k lokalizaci: Homolaterální periferní obrna hlavového nervu (n. VII + n. VI vlevo) + kontralaterální centrální hemiparéza končetin (vpravo).",
            "Akutní postup: Statim CT + CTA mozku (vyloučení hemoragie, kontrola a. basilaris) a rekanalizační léčba (IVT / MT)."
          ],
          "pearl": "U každého pacienta s hemiparézou pečlivě vyšetřete čelo a okohybnost: pokleslý koutek na STEJNÉ straně jako hemiparéza se zachovaným čelem = hemisféra; periferní obrna celého obličeje včetně čela na OPAČNÉ straně než hemiparéza = mozkový kmen (Millardův-Gublerův syndrom)!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K01-1",
        "front": "Proč je u centrální parézy n. facialis ušetřena horní polovina obličeje (čelo a dovření oční štěrbiny)?",
        "back": "Protože část motorického jádra n. VII v pontu inervující horní větev (m. frontalis a m. orbicularis oculi) dostává bilaterální kortikonukleární inervaci z obou mozkových hemisfér, zatímco dolní polovina obličeje má inervaci pouze zkříženou z protilehlé hemisféry.",
        "hint": "Bilaterální vs. zkřížená kortikonukleární inervace jádra n. VII."
      },
      {
        "id": "fc-K01-2",
        "front": "Jak se liší neproporcionální a proporcionální hemiparéza a na jakou lokalizaci léze ukazují?",
        "back": "Neproporcionální hemiparéza (výrazně těžší slabost na HK a tváři než na DK u léze v povodí ACM, nebo naopak na DK u léze ACA) svědčí pro rozsáhlou kortikální lézi (motorický homunkulus). Proporcionální hemiparéza (rovnoměrně těžká slabost obličeje, HK i DK) svědčí pro kompaktní subkortikální lézi v crus posterius capsulae internae.",
        "hint": "Rozložení vláken v kůře vs. v zadním raménku capsula interna."
      },
      {
        "id": "fc-K01-3",
        "front": "Co je obecné pravidlo alternujících (zkřížených) kmenových syndromů a jaké jsou 3 hlavní příklady?",
        "back": "Homolaterální periferní obrna hlavového nervu (určuje stranu a etáž léze v kmeni) + kontralaterální centrální hemiparéza končetin. Příklady: 1) Weberův sy (mesencephalon: n. III + hemiparéza), 2) Millardův-Gublerův sy (pons: periferní n. VII ± n. VI + hemiparéza), 3) Jacksonův sy (medulla oblongata: n. XII + hemiparéza).",
        "hint": "Strana hlavového nervu vs. strana hemiparézy končetin."
      },
      {
        "id": "fc-K01-4",
        "front": "Jaký klinický obraz vzniká při kompresi krční míchy v úrovni krční intumescence (C5–Th1)?",
        "back": "Smíšená kvadruparéza: chabá (periferní) paréza, areflexie a atrofie na horních končetinách (poškození α-motoneuronů předních rohů C5–Th1) kombinovaná se spastickou (centrální) paraparézou, hyperreflexií a pozitivním Babinským na dolních končetinách (útlak kortikospinální dráhy pod úrovní léze).",
        "hint": "Kombinace léze 2. motoneuronu na HKK a 1. motoneuronu na DKK."
      },
      {
        "id": "fc-K01-5",
        "front": "Co je Hooverův příznak a jak se provádí při podezření na funkční (psychogenní) parézu dolní končetiny?",
        "back": "Vyšetřující podloží ruku pod patu údajně ochrnuté dolní končetiny vleže na zádech a vyzve pacienta, aby zvedl (flektoval) zdravou dolní končetinu proti odporu. U funkční parézy je cítit silný mimovolní extenční tlak paretické paty do dlaně vyšetřujícího (dokazuje zachovanou funkci motorické dráhy).",
        "hint": "Mimovolní synergická extenze při flexi druhostranné kyčle."
      }
    ],
    "quiz": [
      {
        "id": "pq-K01-1",
        "question": "Pacient po cévní mozkové příhodě v povodí levé arteria cerebri media (ACM) má pravostrannou hemiparézu s převahou na horní končetině a pokleslým pravým ústním koutkem, přičemž čelo svraští symetricky. Který další nález u něj s nejvyšší pravděpodobností očekáváte?",
        "options": [
          "Afázii (poruchu produkce či porozumění řeči) a případně pravostrannou homonymní hemianopsii",
          "Senzitivní hladinu v úrovni prsních bradavek (Th4)",
          "Oboustranný klonus pately s intaktní řečí",
          "Periferní obrnu levého n. oculomotorius s mydriázou"
        ],
        "correctIndex": 0,
        "explanation": "Okluze levé (dominantní) a. cerebri media způsobuje pravostrannou faciobrachiální hemiparézu s centrální obrnou n. VII, afázii a kontralaterální homonymní hemianopsii."
      },
      {
        "id": "pq-K01-2",
        "question": "Který klinický nález nejvíce pomáhá odlišit míšní spastickou paraparézu od oboustranné parasagitální kortikální léze (např. parasagitálního meningeomu)?",
        "options": [
          "Přítomnost ostré senzitivní hladiny na trupu (např. v úrovni Th10) a časné sfinkterové poruchy bez epileptických záchvatů",
          "Pozitivní Babinského reflex na obou nohách",
          "Zvýšený patelární reflex",
          "Spastická nůžkovitá chůze"
        ],
        "correctIndex": 0,
        "explanation": "Ostrá segmentální senzitivní hladina na trupu spolu s časnou retencí/inkontinencí moči a absencí korových symptomů (záchvaty, prefrontální sy) jednoznačně lokalizuje lézi do míchy."
      },
      {
        "id": "pq-K01-3",
        "question": "U pacienta s akutně vzniklou těžkou centrální hemiparézou v prvních hodinách po iktu nebo míšním traumatu (fáze diaschisis / míšního šoku) bývá svalový tonus a výbavnost reflexů na ochrnutých končetinách:",
        "options": [
          "Snížená (chabá hypotonie a hyporeflexie/areflexie), přičemž spasticita a hyperreflexie se rozvíjejí až s odstupem dnů až týdnů",
          "Okamžitě maximálně spastická s nevyčerpatelným klonem od první sekundy",
          "Vždy provázena masivní svalovou atrofií již během 2 hodin",
          "Vždy spojená se ztrátou fotoreakce zornic"
        ],
        "correctIndex": 0,
        "explanation": "V akutní fázi léze centrálního motoneuronu (diaschisis u akutní CMP nebo míšní šok) dochází přechodně k chabé hypotonii a útlumu reflexů; klasická spasticita se vyvíjí až sekundárně v průběhu dnů až týdnů."
      }
    ]
  }
];

// Příklad vložení do existujícího pole modulů v data.js:
// NEUROLOGY_DATA.modules.push(...NEW_NEUROLOGY_MODULES_1_7);