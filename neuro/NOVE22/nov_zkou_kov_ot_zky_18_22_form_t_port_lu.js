/**
 * Nové zkouškové otázky z neurologie (KNP9NE1L) – 1. dávka (od konce: otázky 22–18)
 * Struktura odpovídá poli `NEUROLOGY_DATA.modules` v souboru `data.js`.
 *
 * Použité odborné zdroje:
 * 1. Bednařík J., Ambler Z., Růžička E. et al. Klinická neurologie – část obecná a část speciální I, II. Praha: Triton.
 * 2. Růžička E. et al. Neurologie. Praha: Triton, 2019. ISBN 978-80-7553-681-5.
 * 3. Nevšímalová S., Růžička E., Tichý J. et al. Neurologie & Dětská neurologie. Praha: Galén / Karolinum.
 * 4. Adam P., Sobek O. et al. Cytologie a biochemie mozkomíšního moku v klinické praxi (Doporučené postupy ČNS ČLS JEP).
 * 5. Montalban X. et al. Diagnosis of multiple sclerosis: 2024 revisions of the McDonald criteria. Lancet Neurol 2025; 24(10): 850–865 (český souhrn: Cesk Slov Neurol N 2026; 89(2): 79–86).
 * 6. Zuberi S. M. et al. ILAE classification and definition of epilepsy syndromes with onset in neonates and infants. Epilepsia 2022; 63(6): 1349–1397.
 * 7. American Academy of Sleep Medicine (AASM). International Classification of Sleep Disorders – Third Edition, Text Revision (ICSD-3-TR), 2023.
 * 8. ČSVSSM & ČNS ČLS JEP. Řízení motorových vozidel a obstrukční spánková apnoe (zákon č. 361/2000 Sb. a vyhláška č. 277/2004 Sb.).
 * 9. Haberlová J. et al. Spinální svalové atrofie v dětském věku a celoplošný novorozenecký screening v ČR.
 */

const NEW_NEUROLOGY_MODULES_18_22 = [
  {
    "id": "k22-likvor-a-poruchy-cirkulace",
    "number": 22,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q22",
    "title": "Likvor a jeho význam v klinické neurologické praxi – interpretace základního biochemického nálezu a poruchy cirkulace",
    "shortDesc": "Fyziologie tvorby a resorpce likvoru, lumbální punkce (indikace a kontraindikace), základní cytochemické vyšetření (Qalb, Qgluk, laktát, Reiberův diagram, OCB, κFLC), likvorové syndromy a poruchy cirkulace (hydrocefalus, NPH, IIH, SIH).",
    "category": "likvor_cirkulace",
    "badge": "Likvor & Cirkulace MMM",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q22",
        "title": "Likvor a jeho význam v klinické neurologické praxi",
        "text": "Interpretace základního biochemického, cytologického a imunologického nálezu v mozkomíšním moku (Qalb, Qgluk, laktát, oligoklonální pásy, κFLC) a komplexní diferenciální diagnostika poruch cirkulace likvoru (obstrukční a komunikující hydrocefalus, NPH, idiopatická intrakraniální hypertenze a hypotenze)."
      },
      "sections": [
        {
          "title": "1. Fyziologie mozkomíšního moku a Technika lumbální punkce (LP)",
          "content": "<p><strong>Fyziologie tvorby, cirkulace a resorpce:</strong> Celkový objem likvoru u dospělého je <strong>120–150 ml</strong> (z toho 25–35 ml v komorovém systému). Denní produkce činí přibližně <strong>500 ml/den</strong> (0,35 ml/min), celý objem se tedy obmění 3–4× denně.</p>\n<ul>\n  <li><strong>Tvorba:</strong> ze 70–80 % aktivní sekrecí v <em>plexus choroideus</em> postranních, III. a IV. komory (klíčová role Na⁺/K⁺-ATPázy, akvaporinu-1 a karboanhydrázy), zbylých 20–30 % pochází z ependymu a intersticia mozku (glymfatický systém).</li>\n  <li><strong>Cirkulace:</strong> Postranní komory → <em>foramina interventricularia (Monroi)</em> → III. komora → <em>aqueductus mesencephali (Sylvii)</em> → IV. komora → <em>apertura mediana (foramen Magendii)</em> a <em>aperturae laterales (foramina Luschkae)</em> → bazální cisterny, subarachnoidální prostory konvexity a spinální subarachnoidální vak.</li>\n  <li><strong>Resorpce:</strong> tlakově závislý jednosměrný tok přes <em>granulationes arachnoideales (Pacchioniho granulace)</em> do nitrolebních žilních splavů (<em>sinus sagittalis superior</em>) a podél pochev hlavových a míšních nervů do cervikálních lymfatických cest.</li>\n</ul>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Technika odběru a Indikace LP</h4>\n    <ul>\n      <li><strong>Místo vpichu:</strong> meziobratlový prostor <strong>L3/L4 nebo L4/L5</strong> (Jacobyho linie spojující <em>cristae iliacae</em> protíná trn L4) – bezpečně pod <em>conus medullaris</em> (u dospělých končí v úrovni L1/L2, u novorozenců v L3).</li>\n      <li><strong>Atraumatické jehly (Sprotteho, Whitacreho):</strong> oddělují vlákna <em>dura mater</em> namísto jejich proříznutí a zásadně snižují výskyt postpunkční cefaley.</li>\n      <li><strong>Hlavní indikace:</strong> neuroinfekce (meningitida, encefalitida, neuroborelióza, neurosyfilis), demyelinizační a autoimunitní choroby CNS (RS, NMOSD, autoimunitní encefalitidy) a PNS (GBS, CIDP), subarachnoidální krvácení (SAK) při negativním CT, meningeální karcinomatóza, neurodegenerativní markery, <em>tap test</em> u NPH.</li>\n      <li><strong>Zásada paralelního odběru:</strong> vždy současně odebrat žilní krev (glykemie, sérový albumin a IgG) pro výpočet kvocientů a izoelektrickou fokusaci.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Kontraindikace LP (CAVE!)</h4>\n    <ul>\n      <li><strong>Absolutní kontraindikace – Intrakraniální expanze s rizikem herniace:</strong> ložiskový proces, obstrukční hydrocefalus nebo těžký edém mozku (riziko zaklínění temporálního unku nebo mozečkových tonzil do <em>foramen magnum</em>!).</li>\n      <li><strong>Kdy je nutno provést CT/MRI mozku PŘED LP:</strong> ložiskový neurologický deficit, kvantitativní či kvalitativní porucha vědomí, městnání na papile n. II, nově vzniklé epileptické záchvaty, těžký imunodeficit.</li>\n      <li><strong>Lokální infekce:</strong> pyodermie, flegmóna či dekubitus v místě vpichu.</li>\n      <li><strong>Koagulopatie a antikoagulace:</strong> trombocyty &lt; 50 × 10⁹/l, INR &gt; 1,4, terapeutické dávky LMWH či DOAC bez dodržení bezpečného časového odstupu (riziko spinálního epidurálního hematomu!).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "2. Interpretace základního biochemického a cytologického nálezu",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Parametr</th>\n      <th>Fyziologická hodnota</th>\n      <th>Klinická interpretace a patologie</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Vzhled a barva</strong></td>\n      <td>Čirý, bezbarvý („jako voda“)</td>\n      <td><strong>Zákal:</strong> pleocytóza (&gt; 200–500 buněk/µl). <strong>Erytrochromie:</strong> čerstvá krev. <strong>Xantochromie:</strong> nažloutlý supernatant po centrifugaci – bilirubin z rozpadlých erytrocytů (za 6–12 h po SAK), extrémní bílkovina (Froinův sy) nebo těžký ikterus.</td>\n    </tr>\n    <tr>\n      <td><strong>Otevírací tlak</strong></td>\n      <td>60–200 mm H₂O (0,6–2,0 kPa vleže)</td>\n      <td><strong>Zvýšený (&gt; 250 mm H₂O):</strong> IIH, meningitidy, SAK, trombóza splavů. <strong>Snížený (&lt; 60 mm H₂O):</strong> syndrom intrakraniální hypotenze (SIH).</td>\n    </tr>\n    <tr>\n      <td><strong>Elementy (buněčnost)</strong></td>\n      <td>≤ 5 buněk/µl (lymfocyty : monocyty ≈ 70 : 30)</td>\n      <td><strong>Granulocytární (neutrofilní) pleocytóza:</strong> akutní bakteriální meningitida (často &gt; 1000/µl), časná fáze virových meningitid. <strong>Lymfocytární pleocytóza:</strong> virové meningitidy/encefalitidy, neuroborelióza, TBC, neurosyfilis, RS.</td>\n    </tr>\n    <tr>\n      <td><strong>Celková bílkovina (CB)</strong></td>\n      <td>0,15–0,45 g/l</td>\n      <td>Zvýšení při poruše hematolikvorové bariéry, neuroinfekcích, polyradikuloneuritidách (GBS), nádorech či likvorovém bloku.</td>\n    </tr>\n    <tr>\n      <td><strong>Albuminový kvocient (Q<sub>alb</sub>)</strong></td>\n      <td>Q<sub>alb</sub> = Alb<sub>CSF</sub> / Alb<sub>S</sub> ≤ (4 + věk/15) × 10⁻³</td>\n      <td>Albumin se v CNS netvoří; <strong>Q<sub>alb</sub> je zlatým standardem integrity hematolikvorové bariéry</strong> a rychlosti obratu moku.</td>\n    </tr>\n    <tr>\n      <td><strong>Glukóza a Q<sub>gluk</sub></strong></td>\n      <td>2,2–3,9 mmol/l; Q<sub>gluk</sub> = Glu<sub>CSF</sub> / Glu<sub>S</sub> ≥ 0,6</td>\n      <td><strong>Hypoglykorachie (Q<sub>gluk</sub> &lt; 0,5, u hnisavých meningitid &lt; 0,3):</strong> bakteriální, TBC a mykotické meningitidy, meningeální karcinomatóza.</td>\n    </tr>\n    <tr>\n      <td><strong>Laktát</strong></td>\n      <td>1,2–2,1 mmol/l</td>\n      <td>Nezávislý na glykemii. Hodnota <strong>&gt; 3,5 mmol/l</strong> spolehlivě odlišuje bakteriální meningitidu od virové (anaerobní glykolýza bakterií a granulocytů).</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Speciální likvorová diagnostika (Intratékální syntéza, SAK a Neurodegenerace)</h4>\n  <ul>\n    <li><strong>Reiberův diagram a Linkův IgG index:</strong> Hyperbolický model (Reiber) dává do vztahu imunoglobulinové kvocienty (Q<sub>IgG</sub>, Q<sub>IgA</sub>, Q<sub>IgM</sub>) a Q<sub>alb</sub>, čímž přesně odliší pasivní přestup protilátek při poruše bariéry od aktivní <strong>intratékální syntézy</strong> v CNS. Orientační Linkův IgG index = Q<sub>IgG</sub> / Q<sub>alb</sub> (norma &lt; 0,7).</li>\n    <li><strong>Oligoklonální pásy (OCB) – izoelektrická fokusace (pár likvor + sérum):</strong>\n      <ul>\n        <li><em>Typ 1:</em> polyklonální obraz v moku i séru (norma).</li>\n        <li><em>Typ 2:</em> oligoklonální pásy <strong>pouze v likvoru</strong> → izolovaná intratékální syntéza IgG (typické pro roztroušenou sklerózu – pozitivní u &gt; 90 % pacientů).</li>\n        <li><em>Typ 3:</em> pásy v likvoru i séru + <strong>pásy navíc v likvoru</strong> → intratékální syntéza na pozadí systémového zánětu.</li>\n        <li><em>Typ 4:</em> identické pásy v likvoru i séru („zrcadlový obraz“) → pasivní přestup bez intratékální syntézy.</li>\n        <li><em>Typ 5:</em> monoklonální pruhy v likvoru i séru → paraproteinemie (myelom, MGUS).</li>\n      </ul>\n    </li>\n    <li><strong>Volné lehké řetězce kappa (κFLC index):</strong> Dle revize <strong>McDonaldových kritérií (2024)</strong> uznáno jako kvantitativní alternativa k OCB v diagnostice RS.</li>\n    <li><strong>Třízkumavkový test a Spektrofotometrie (odlišení SAK od artefaktu):</strong> U arteficiální příměsi krve se mok v 1.–3. zkumavce vyčeří a supernatant je čirý. U pravého SAK zůstává krev stejná ve všech zkumavkách a po 6–12 h spektrofotometrie prokáže vrchol oxyhemoglobinu (415 nm) a bilirubinu (450–460 nm).</li>\n    <li><strong>Neurodegenerativní markery:</strong> Alzheimerova nemoc (pokles Aβ<sub>1–42</sub>, vzestup p-tau a t-tau); Creutzfeldtova-Jakobova nemoc (pozitivita proteinu 14-3-3, vysoký t-tau, vysoce specifický test <strong>RT-QuIC</strong>).</li>\n  </ul>\n</div>"
        },
        {
          "title": "3. Přehled hlavních likvorových syndromů",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Klinická jednotka</th>\n      <th>Elementy a cytologie</th>\n      <th>Celková bílkovina / Q<sub>alb</sub></th>\n      <th>Q<sub>gluk</sub> a laktát</th>\n      <th>Specifický nález</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Akutní bakteriální meningitida</strong></td>\n      <td>↑↑↑ (1000–10 000/µl), <strong>neutrofily &gt; 80 %</strong></td>\n      <td>↑↑ (1,0–5,0 g/l), těžká porucha bariéry</td>\n      <td>Q<sub>gluk</sub> ↓↓ (&lt; 0,3), <strong>laktát &gt; 3,5 mmol/l</strong></td>\n      <td>Mikroskopie, kultivace, PCR panely</td>\n    </tr>\n    <tr>\n      <td><strong>Virová (serózní) meningitida</strong></td>\n      <td>↑ (10–500/µl), převaha <strong>lymfocytů</strong></td>\n      <td>N / mírně ↑ (0,5–1,0 g/l)</td>\n      <td>Q<sub>gluk</sub> N (≥ 0,5), laktát N (&lt; 2,5 mmol/l)</td>\n      <td>PCR (enteroviry, HSV, VZV), protilátky TBEV</td>\n    </tr>\n    <tr>\n      <td><strong>Neuroborelióza / TBC meningitida</strong></td>\n      <td>↑ (20–500/µl), lymfocyty, plazmatické buňky</td>\n      <td>↑ až ↑↑ (0,8–3,0 g/l)</td>\n      <td>Borelióza N; <strong>TBC Q<sub>gluk</sub> ↓↓, laktát ↑↑</strong></td>\n      <td>Intratékální index anti-<em>Borrelia</em>; PCR/kultivace TBC</td>\n    </tr>\n    <tr>\n      <td><strong>Guillainův-Barrého syndrom (GBS)</strong></td>\n      <td>N (≤ 5/µl) – <strong>albuminocytologická disociace</strong></td>\n      <td>↑ až ↑↑ (od 2. týdne nemoci)</td>\n      <td>N</td>\n      <td>Porucha bariéry v oblasti míšních kořenů</td>\n    </tr>\n    <tr>\n      <td><strong>Roztroušená skleróza (RS)</strong></td>\n      <td>N nebo lehká lymfocytóza (5–30/µl)</td>\n      <td>N nebo mírně ↑</td>\n      <td>N</td>\n      <td><strong>OCB typ 2 nebo 3</strong>, ↑ κFLC index, MRZ reakce</td>\n    </tr>\n    <tr>\n      <td><strong>Froinův syndrom (blokáda cest)</strong></td>\n      <td>N / mírně ↑</td>\n      <td>↑↑↑ (&gt; 5–10 g/l), xantochromie, spontánní koagulace</td>\n      <td>N</td>\n      <td>Míšní tumor, těžká spinální stenóza, arachnoiditida</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "4. Poruchy cirkulace likvoru (Hydrocefalus, NPH, IIH, SIH)",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Hydrocefalus a Normotenzní hydrocefalus (NPH)</h4>\n    <ul>\n      <li><strong>Obstrukční (nekomunikující):</strong> překážka v komorovém systému (stenóza <em>aqueductus Sylvii</em> s Parinaudovým syndromem, koloidní cysta III. komory, nádory zadní jámy, Chiariho malformace). <strong>LP je absolutně kontraindikována!</strong> Léčba: endoskopická ventrikulostomie III. komory (ETV).</li>\n      <li><strong>Komunikující (malresorpční):</strong> porucha resorpce v Pacchioniho granulacích (po SAK, meningitidě, traumatu). Léčba: ventrikuloperitoneální (VP) nebo VA zkrat.</li>\n      <li><strong>Hydrocefalus <em>e vacuo</em>:</strong> pasivní rozšíření komor při mozkové atrofii (Alzheimerova nemoc) při normálním tlaku.</li>\n      <li><strong>Normotenzní hydrocefalus (NPH, Hakimův-Adamsův sy):</strong>\n        <ul>\n          <li><em>Hakimova trias:</em> 1) <strong>magnetická apraxie chůze</strong> o široké bázi (nejčasnější a nejlépe ovlivnitelná), 2) subkortikální <strong>demence</strong>, 3) urgentní <strong>močová inkontinence</strong>.</li>\n          <li><em>Diagnostika:</em> MRI/CT (ventrikulomegalie – <strong>Evansův index &gt; 0,30</strong>, kalozální úhel &lt; 90°, obraz DESH) + <strong>likvorový tap test</strong> (odpuštění 30–50 ml likvoru se zlepšením chůze do 2–4 h).</li>\n          <li><em>Léčba:</em> implantace VP shuntu.</li>\n        </ul>\n      </li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Intrakraniální hypertenze (IIH) a Hypotenze (SIH)</h4>\n    <ul>\n      <li><strong>Idiopatická intrakraniální hypertenze (IIH / <em>pseudotumor cerebri</em>):</strong>\n        <ul>\n          <li>Zvýšený tlak likvoru (&gt; 250 mm H₂O) při normálním složení moku a bez expanze na MRI. Typicky <strong>obézní ženy ve fertilním věku (90 %)</strong>; sekundárně po tetracyklinech, retinoidech či vysazení kortikoidů.</li>\n          <li><em>Klinika:</em> bolesti hlavy horší vleže, pulzující tinitus, přechodná zatmění před očima, <strong>bilaterální edém papily n. II</strong> (riziko oslepnutí!), paréza n. VI.</li>\n          <li><em>Dif. dg. a léčba:</em> MRI + <strong>MR venografie (MRV)</strong> k vyloučení trombózy splavů! Léčba: redukce hmotnosti, <strong>acetazolamid</strong>; při hrozící ztrátě zraku fenestrace pochvy optiku nebo VP/LP zkrat.</li>\n        </ul>\n      </li>\n      <li><strong>Syndrom intrakraniální hypotenze (SIH) a Postpunkční syndrom:</strong>\n        <ul>\n          <li>Únik likvoru durálním defektem (iatrogenně po LP nebo spontánně v hrudní/krční páteři).</li>\n          <li><em>Klinika:</em> typická <strong>ortostatická cefalea</strong> (vzniká ve stoji/sedě, mizí vleže), nauzea, hypakuze, tinitus. MRI s k.l.: difuzní pachymeningeální sycení, <em>sagging brain</em>, subdurální hygromy.</li>\n          <li><em>Léčba:</em> klid na lůžku, hydratace, kofein, při selhání <strong>epidurální krevní zátka (epidural blood patch)</strong>.</li>\n        </ul>\n      </li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"highlight-box mt-3\">\n  <h4>CAVE & Posudková hlediska</h4>\n  <ul>\n    <li><strong>CAVE při LP:</strong> Nikdy neprovádět LP při ložiskovém deficitu, anizokorii či poruše vědomí bez předchozího vyloučení expanze na CT mozku!</li>\n    <li><strong>Posudková medicína (vyhláška č. 277/2004 Sb.):</strong> Dekompenzovaný hydrocefalus, IIH s výpadky zorného pole a NPH s výraznou poruchou chůze vylučují zdravotní způsobilost k řízení motorových vozidel a k práci ve výškách.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K22-1",
          "title": "Klinická kazuistika – Likvorologie a poruchy cirkulace moku",
          "question": "34letá obézní žena (BMI 36) přichází pro 3 týdny progredující difuzní bolesti hlavy horší ráno po probuzení, pulzující šelest v uších a krátkodobá několikasekundová zatmění před očima při předklonu. Objektivně: oboustranný edém papily n. opticus na očním pozadí a lehká paréza n. VI vlevo.\n\nKlinický úkol: Stanovte suspektní diagnózu, uveďte jakou závažnou vaskulární příčinu musíte vyloučit před lumbální punkcí a navrhněte terapii.",
          "answer": "• Diagnóza: Idiopatická intrakraniální hypertenze (IIH / pseudotumor cerebri) s hrozícím poškozením zrakového nervu.\n• Nutné vyšetření PŘED lumbální punkcí: MRI mozku doplněné o MR venografii (MRV) k bezpečnému vyloučení intrakraniální expanze a trombózy mozkových žilních splavů (která má identický klinický obraz, ale vyžaduje antikoagulaci).\n• Lumbální punkce: Po vyloučení expanze a trombózy splavů změření otevíracího tlaku (očekáváme > 250 mm H₂O) a odběr moku (cytochemický nález je u IIH normální).\n• Oftalmologické sledování: Vyšetření zorného pole (perimetr) a OCT k monitoraci edému papily.\n• Terapie: Redukce tělesné hmotnosti, nasazení acetazolamidu (inhibitor karboanhydrázy snižující tvorbu likvoru); při progresi výpadků zorného pole urgentní fenestrace pochvy n. opticus nebo zkratová operace.",
          "keyPoints": [
            "Suspektní diagnóza: Idiopatická intrakraniální hypertenze (IIH) s bilaterálním papiledémem a parézou n. VI.",
            "Zobrazovací vyšetření před LP: MRI mozku + MR venografie (MRV) k vyloučení expanze a trombózy splavů.",
            "LP: Průkaz zvýšeného otevíracího tlaku (> 250 mm H₂O) při normálním cytologickém a biochemickém složení likvoru.",
            "Terapie: Acetazolamid + redukce hmotnosti; při ohrožení zraku fenestrace pochvy optiku nebo VP/LP zkrat."
          ],
          "pearl": "U každého pacienta s obrazem pseudotumor cerebri musíte pomocí MRV nebo CTV nejprve vyloučit trombózu mozkových žilních splavů!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K22-1",
        "front": "Jaký parametr v likvoru hodnotí integritu hematolikvorové bariéry a proč se k tomu používá právě albumin?",
        "back": "Albuminový kvocient Qalb = Alb(CSF) / Alb(sérum). Albumin se v CNS vůbec netvoří (pochází výhradně z jater), proto jeho poměr v moku a séru přesně odráží propustnost hematolikvorové bariéry a rychlost obratu likvoru.",
        "hint": "Kvocient Qalb."
      },
      {
        "id": "fc-K22-2",
        "front": "Jak odlišíte purulentní bakteriální meningitidu od virové (serózní) meningitidy v základním biochemickém rozboru likvoru?",
        "back": "Bakteriální meningitida má vysoký laktát (> 3,5 mmol/l), těžkou hypoglykorachii (Qgluk < 0,3–0,4), vysokou bílkovinu a neutrofilní pleocytózu. Virová meningitida má normální laktát (< 2,5 mmol/l), normální Qgluk (≥ 0,5) a lymfocytární pleocytózu.",
        "hint": "Hladina laktátu a poměr glukózy Qgluk."
      },
      {
        "id": "fc-K22-3",
        "front": "Co znamená nález oligoklonálních IgG pásů (OCB) typu 2 a jakou novou alternativu uvádějí McDonaldova kritéria 2024?",
        "back": "OCB typ 2 znamená přítomnost oligoklonálních pásů IgG výhradně v likvoru (chybí v séru) – průkaz izolované intratékální syntézy u roztroušené sklerózy. Revize McDonaldových kritérií (2024) uznává jako rovnocennou alternativu kvantitativní stanovení indexu volných lehkých řetězců kappa (κFLC).",
        "hint": "Intratékální syntéza IgG a κFLC index."
      },
      {
        "id": "fc-K22-4",
        "front": "Jaká je klasická triáda normotenzního hydrocefalu (NPH) a jak se prokazuje indikace k VP zkratu?",
        "back": "Hakimova-Adamsova trias: 1) magnetická apraxie chůze (nejčasnější), 2) subkortikální demence, 3) urgentní močová inkontinence. Indikaci k VP shuntu potvrdí ventrikulomegalie (Evansův index > 0,30) a pozitivní likvorový tap test (zlepšení chůze po odpuštění 30–50 ml likvoru).",
        "hint": "Hakimova trias a tap test."
      },
      {
        "id": "fc-K22-5",
        "front": "Co je typickým projevem syndromu intrakraniální hypotenze (SIH) a jaká je kauzální léčba při selhání konzervativního postupu?",
        "back": "Ortostatická cefalea (bolest hlavy nastupuje po posazení/postavení a rychle mizí vleže). Při selhání klidu na lůžku, hydratace a kofeinu je vysoce účinná epidurální krevní zátka (epidural blood patch).",
        "hint": "Ortostatická bolest hlavy a epidural blood patch."
      }
    ],
    "quiz": [
      {
        "id": "pq-K22-1",
        "question": "U pacienta s podezřením na subarachnoidální krvácení (SAK) je nativní CT mozku negativní. Za jak dlouho od vzniku bolesti hlavy je optimální provést lumbální punkci k průkazu xantochromie?",
        "options": [
          "Okamžitě do 15 minut od vzniku bolesti",
          "S odstupem 6–12 hodin od začátku potíží",
          "Až za 7 dní",
          "Lumbální punkce je při negativním CT kontraindikována"
        ],
        "correctIndex": 1,
        "explanation": "Rozpad erytrocytů v likvoru a přeměna oxyhemoglobinu na bilirubin (podmiňující xantochromii prokazatelnou spektrofotometrií) vyžaduje přibližně 6–12 hodin."
      },
      {
        "id": "pq-K22-2",
        "question": "Který nález v likvoru označujeme jako albuminocytologickou disociaci a pro které onemocnění je charakteristický?",
        "options": [
          "Vysoký počet neutrofilů při normální bílkovině – virová meningitida",
          "Výrazně zvýšená celková bílkovina (Qalb) při normálním počtu buněk (≤ 5/µl) – Guillainův-Barrého syndrom",
          "Nízká glukóza při normálním laktátu – roztroušená skleróza",
          "Přítomnost oligoklonálních pásů pouze v séru – Alzheimerova nemoc"
        ],
        "correctIndex": 1,
        "explanation": "Albuminocytologická disociace (elevace celkové bílkoviny a Qalb při normálním počtu elementů) je typickým nálezem u Guillainova-Barrého syndromu (AIDP) od 2. týdne onemocnění."
      },
      {
        "id": "pq-K22-3",
        "question": "Který postup je metodou volby u obstrukčního (nekomunikujícího) hydrocefalu způsobeného stenózou aqueductus Sylvii?",
        "options": [
          "Opakované odlehčovací lumbální punkce",
          "Endoskopická ventrikulostomie III. komory (ETV)",
          "Podávání vysokých dávek mannitolu dlouhodobě",
          "Epidurální krevní zátka"
        ],
        "correctIndex": 1,
        "explanation": "Endoskopická ventrikulostomie III. komory (ETV) obchází obstrukci akveduktu vytvořením komunikace mezi III. komorou a interpedunkulární cisternou; lumbální punkce je u obstrukčního hydrocefalu kontraindikována."
      }
    ]
  },
  {
    "id": "k21-neurovyvojova-onemocneni",
    "number": 21,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q21",
    "title": "Neurovývojová onemocnění (DMO, ADHD, autismus, vývojové poruchy řeči, kongenitální hydrocefalus, spinální svalová atrofie)",
    "shortDesc": "Přehled dětské neurovývojové problematiky: dětská mozková obrna (SCPE klasifikace, GMFCS, dif. dg. regrese), ADHD, poruchy autistického spektra (M-CHAT, ADOS-2, Rettův sy), vývojová dysfázie (Landau-Kleffner), kongenitální hydrocefalus a spinální svalová atrofie (SMN1/SMN2, novorozenecký screening, genová terapie).",
    "category": "vrozene_vyvojove",
    "badge": "Neurovývojová onemocnění",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q21",
        "title": "Neurovývojová onemocnění v dětské neurologii",
        "text": "Dětská mozková obrna (DMO), hyperkinetická porucha (ADHD), poruchy autistického spektra (PAS), vývojové poruchy řeči (vývojová dysfázie), kongenitální hydrocefalus a spinální svalová atrofie (SMA) včetně novorozeneckého screeningu a moderní kauzální genové terapie."
      },
      "sections": [
        {
          "title": "1. Dětská mozková obrna (DMO / Cerebral Palsy)",
          "content": "<p><strong>Definice:</strong> Skupina trvalých, avšak v klinickém obrazu se vyvíjejících (<strong>neprogredujících</strong>) poruch vývoje pohybu a držení těla způsobujících omezení aktivity, které jsou důsledkem <strong>neprogresivního poškození nezralého mozku</strong> plodu nebo kojence. Často je provázena poruchami čití, percepce, kognice, komunikace, chování, epilepsií a sekundárními muskuloskeletálními deformitami.</p>\n<ul>\n  <li><strong>Etiologie:</strong> <em>prenatální (70–80 %)</em> – TORCH infekce (CMV, toxoplazmóza), vrozené malformace mozku, intrauterinní hypoxie/ischemie, perinatální iktus, vícečetná těhotenství; <em>perinatální (10–20 %)</em> – hypoxicko-ischemická encefalopatie (HIE) donošených, periventrikulární leukomalacie (PVL) a intraventrikulární krvácení (IVH) nedonošených, jádrový ikterus; <em>postnatální (do 2 let, cca 10 %)</em> – purulentní meningitidy, kraniotraumata, těžká hypoglykemie.</li>\n  <li><strong>Klasifikace dle SCPE (Surveillance of Cerebral Palsy in Europe):</strong>\n    <ul>\n      <li><strong>Spastická forma (75–80 %):</strong> léze kortikospinální dráhy (spasticita, hyperreflexie, Babinski+). Dělí se na <em>bilaterální spastickou DMO</em> (diparetická forma – typicky nedonošení s PVL, DK postiženy více než HK, nůžkovitá chůze, <em>pes equinovarus</em>; a kvadruparetická forma – těžké postižení všech 4 končetin i bulbárního svalstva, mentální retardace, epilepsie) a <em>unilaterální (hemiparetickou) spastickou DMO</em> (často po perinatální iCMP, HK postižena více než DK).</li>\n      <li><strong>Dyskinetická forma (10–15 %):</strong> léze bazálních ganglií a thalamu (po těžké perinatální asfyxii v termínu nebo jádrovém ikteru). Podtyp <em>dystonický</em> (kolísavý tonus, abnormální postury) a <em>choreoatetoidní</em>. Intelekt bývá často zachován!</li>\n      <li><strong>Ataktická forma (cca 5 %):</strong> léze mozečku; generalizovaná hypotonie v kojeneckém věku, později ataxie chůze o široké bázi, dysmetrie a intenční třes.</li>\n      <li>Funkční tíže hrubé motoriky se hodnotí škálou <strong>GMFCS (stupně I–V)</strong>.</li>\n    </ul>\n  </li>\n</ul>\n<div class=\"highlight-box mt-2\">\n  <h4>CAVE – Diferenciální diagnostika a Terapie DMO</h4>\n  <ul>\n    <li><strong>CAVE:</strong> DMO je <strong>neprogresivní</strong>! Jakákoli ztráta již nabytých dovedností (<strong>regrese</strong>), kolísání příznaků během dne nebo pozitivní rodinná anamnéza musí vést k vyloučení dědičných metabolických poruch, leukodystrofií, hereditární spastické paraparézy nebo dopa-responzivní dystonie (Segawova syndromu)!</li>\n    <li><strong>Terapie:</strong> Vojtova metoda reflexní lokomoce, Bobath koncept, ergoterapie, klinická logopedie, lokální aplikace <strong>botulotoxinu A</strong> do spastických svalů, baklofen p.o. nebo <strong>intratékální baklofenová pumpa (ITB)</strong>, selektivní dorzální rizotomie (SDR), ortopedická korekce kontraktur.</li>\n  </ul>\n</div>"
        },
        {
          "title": "2. ADHD, Poruchy autistického spektra (PAS) a Vývojové poruchy řeči",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>ADHD (Porucha pozornosti s hyperaktivitou)</h4>\n    <ul>\n      <li><strong>Charakteristika:</strong> nástup před 12. rokem věku s projevy ve ≥ 2 prostředích (doma, ve škole). Triáda: <strong>nepozornost, hyperaktivita a impulzivita</strong> (prezentace kombinovaná, převážně nepozorná nebo hyperaktivně-impulzivní).</li>\n      <li><strong>Patofyziologie:</strong> vysoká heritabilita (70–80 %), opožděné zrání prefrontálně-striatálních okruhů a dysregulace dopaminergní a noradrenergní transmise.</li>\n      <li><strong>Diagnostika a dif. dg.:</strong> vývojová a školní anamnéza, Connersové škály, psychologické vyšetření, neurologický nález (často <em>soft neurological signs</em>). Nutno vyloučit PAS, specifické poruchy učení, úzkosti, <strong>dětské absence (krátké zahledění imitující nepozornost → EEG!)</strong> a spánkovou apnoi (OSA) u dětí.</li>\n      <li><strong>Terapie:</strong> psychoedukace, behaviorální vedení, speciálněpedagogická podpora; farmakoterapie: stimulancia (<strong>metylfenidát</strong> – lék 1. volby) nebo nestimulancia (<strong>atomoxetin</strong> – SNRI).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Poruchy autistického spektra (PAS / Autismus)</h4>\n    <ul>\n      <li><strong>Dvě jádrové domény (MKN-11 / DSM-5):</strong> 1) perzistující deficity v sociální komunikaci a sociální interakci (chybějící oční kontakt, absence sdílené pozornosti a ukazování, narušená reciprocita), 2) omezené, repetitivní vzorce chování, zájmů a aktivit (motorické stereotypie, rigidní rituály, vyhraněné zájmy, senzorická hyper-/hyposenzitivita).</li>\n      <li><strong>Diagnostika:</strong> screening u PLDD v 18 měsících (dotazník <strong>M-CHAT</strong>), specializovaná diagnostika (<strong>ADOS-2, ADI-R</strong>). Neurologické došetření: vyšetření sluchu (OAE, BERA!), genetika (CGH array, fragilní X, tuberózní skleróza; u dívek s regresí řeči a stereotypním „mytím rukou“ vyloučit <strong>Rettův syndrom – gen MECP2</strong>) a EEG (epilepsie u 20–30 % PAS).</li>\n      <li><strong>Terapie:</strong> včasná strukturovaná a behaviorální terapie (TEACCH, ABA), logopedie a alternativní komunikace (VOKS); symptomaticky při těžké autoagresi/iritabilitě risperidon či aripiprazol.</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Vývojové poruchy řeči (Vývojová dysfázie / Developmental Language Disorder)</h4>\n  <ul>\n    <li>Specificky narušený vývoj řeči (expresivní, receptivní nebo smíšená forma), který není způsoben poruchou sluchu, mentální retardací, DMO, PAS ani sociální deprivací. Často sdružena s neobratností jemné motoriky a deficitem krátkodobé verbální paměti.</li>\n    <li><strong>Diagnostika a CAVE:</strong> Vždy nutné <strong>foniatrické/ORL vyšetření sluchu</strong>, psychologické vyšetření intelektu a klinická logopedie. <strong>CAVE:</strong> Při náhlé či subakutní ztrátě již osvojené řeči (sluchová agnozie) v předškolním/školním věku indikovat spánkové EEG k vyloučení <strong>Landauova-Kleffnerova syndromu</strong> (získaná epileptická afázie s ESES/CSWS)!</li>\n    <li><strong>Terapie:</strong> dlouhodobá intenzivní klinická logopedie a speciálněpedagogická péče.</li>\n  </ul>\n</div>"
        },
        {
          "title": "3. Kongenitální hydrocefalus a Spinální svalová atrofie (SMA)",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Kongenitální hydrocefalus</h4>\n    <ul>\n      <li><strong>Etiologie:</strong> <em>obstrukční</em> – vrozená stenóza <em>aqueductus Sylvii</em> (sporadická či X-vázaná mutace <em>L1CAM</em>), Dandyho-Walkerova malformace (atrézie foramina Magendii et Luschkae, hypoplazie vermis, cystická IV. komora), Arnoldova-Chiariho malformace II (sdružená s lumbosakrální myelomeningokélou); <em>komunikující</em> – TORCH infekce, posthemoragický hydrocefalus nedonošených po IVH.</li>\n      <li><strong>Klinický obraz:</strong> rychlý nárůst obvodu hlavy (křivka kříží percentilová pásma vzhůru), vyklenutá a napjatá velká fontanela v klidu, rozestup švů, dilatace žil skalpu, <strong>příznak zapadajícího slunce</strong> (paréza pohledu vzhůru tlakem III. komory na <em>lamina tecti</em>), dráždivost, zvracení.</li>\n      <li><strong>Diagnostika a terapie:</strong> prenatálně UZ a fetální MRI; postnatálně transfontanelární UZ a MRI mozku. Léčba neurochirurgická: <strong>ventrikuloperitoneální (VP) shunt</strong> nebo u obstrukčních forem <strong>endoskopická ventrikulostomie III. komory (ETV)</strong>.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Spinální svalová atrofie (SMA)</h4>\n    <ul>\n      <li><strong>Etiopatogeneze:</strong> autozomálně recesivní degenerace α-motoneuronů předních rohů míšních a motorických jader kmene. V 95 % homozygotní delece exonu 7 genu <strong>SMN1</strong> (5q13) → deficit proteinu SMN. Tíže nemoci nepřímo závisí na počtu kopií záložního genu <strong>SMN2</strong>.</li>\n      <li><strong>Klasifikace:</strong>\n        <ul>\n          <li><em>SMA typ 1 (Werdnig-Hoffmann):</em> nástup &lt; 6 měs., děti se nikdy neposadí (<em>non-sitters</em>). Těžký periferní hypotonický syndrom („floppy baby“), areflexie, zvonovitý hrudník, <strong>fascikulace jazyka</strong>, poruchy polykání, <strong>normální intelekt</strong>! Bez léčby úmrtí na respirační selhání do 2 let.</li>\n          <li><em>SMA typ 2:</em> nástup 6–18 měs., dosáhnou sedu (<em>sitters</em>), nechodí; skolióza, polyminimykloňus prstů.</li>\n          <li><em>SMA typ 3 (Kugelberg-Welander):</em> nástup &gt; 18 měs., chodí (<em>walkers</em>), proximální slabost (Gowersův příznak).</li>\n          <li><em>SMA typ 4:</em> adultní forma.</li>\n        </ul>\n      </li>\n      <li><strong>Novorozenecký screening a Kauzální léčba v ČR:</strong> SMA je součástí <strong>celoplošného novorozeneckého screeningu</strong> ze suché kapky krve (záchyt v presymptomatickém stadiu!). Kauzální léky: <strong>Nusinersen (Spinraza)</strong> – intratékální ASO modulující sestřih SMN2; <strong>Onasemnogen abeparvovek (Zolgensma)</strong> – jednorázová i.v. genová terapie (AAV9 vektor s genem SMN1); <strong>Risdiplam (Evrysdi)</strong> – perorální modulátor sestřihu SMN2.</li>\n    </ul>\n  </div>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K21-1",
          "title": "Klinická kazuistika – Neurovývojová onemocnění (SMA vs. DMO)",
          "question": "4měsíční kojenec je vyšetřován pro výraznou svalovou slabost a hypotonii ('hadrová panenka'). Na zádech zaujímá polohu žáby, při trakční zkoušce hlavička zcela přepadává dozadu, šlachookosticové reflexy jsou nevýbavné, hrudník má zvonovitý tvar s paradoxním bráničním dýcháním a na jazyku jsou patrné jemné fascikulace. Dítě má však živý oční kontakt a sociálně se usmívá.\n\nKlinický úkol: Stanovte suspektní diagnózu, odlište ji od centrální hypotonie (DMO), uveďte jak se v ČR včasně zachycuje a jaké jsou možnosti kauzální léčby.",
          "answer": "• Diagnóza: Spinální svalová atrofie 1. typu (SMA typ 1 – Werdnigova-Hoffmannova nemoc), periferní hypotonický syndrom z degenerace α-motoneuronů.\n• Odlišení od centrální hypotonie (DMO): Periferní typ má vyhaslé šlachookosticové reflexy (areflexii), fascikulace jazyka, těžkou svalovou slabost s paradoxním dýcháním a zcela zachovaný bystrý oční a sociální kontakt (u DMO jsou reflexy živé/zvýšené, přetrvávají primitivní reflexy a často je narušen kontakt).\n• Genetická diagnostika a screening: PCR průkaz homozygotní delece exonu 7 genu SMN1 (5q13) a stanovení počtu kopií SMN2. V ČR je SMA zařazena do celoplošného novorozeneckého laboratorního screeningu ze suché kapky krve.\n• Kauzální terapie (v neuromuskulárních centrech): Jednorázová intravenózní genová terapie onasemnogen abeparvovek (Zolgensma – vektor AAV9), intratékální antisense oligonukleotid nusinersen (Spinraza) nebo perorální risdiplam (Evrysdi) + multioborová dechová a nutriční péče.",
          "keyPoints": [
            "Suspektní diagnóza: Spinální svalová atrofie typ 1 (areflexie, fascikulace jazyka, floppy baby, zachovaný sociální kontakt).",
            "Dif. dg.: Periferní areflexie a fascikulace odlišují SMA od centrální hypotonie (DMO).",
            "Genetika a screening: Homozygotní delece exonu 7 SMN1; součást novorozeneckého screeningu v ČR.",
            "Kauzální léčba: Zolgensma (i.v. genová terapie AAV9), Spinraza (i.t. nusinersen), Evrysdi (p.o. risdiplam)."
          ],
          "pearl": "U DMO nesmí nikdy docházet k regresi již nabytých dovedností – pokud dítě ztrácí dovednosti, hledejte metabolickou vadu, leukodystrofii nebo Rettův syndrom (u dívek)!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K21-1",
        "front": "Jaký je hlavní klinický znak, který vylučuje diagnózu dětské mozkové obrny (DMO) a nutí pátrat po metabolické či genetické chorobě?",
        "back": "Regrese psychomotorického vývoje (ztráta již dříve nabytých dovedností), výrazné denní kolísání příznaků nebo progresivní zhoršování. DMO je definována jako neprogresivní poškození nezralého mozku.",
        "hint": "Neprogresivní vs. progresivní průběh."
      },
      {
        "id": "fc-K21-2",
        "front": "Jaká je genetická podstata spinální svalové atrofie (SMA) a jaké tři kauzální léky jsou dnes dostupné?",
        "back": "Autozomálně recesivní homozygotní delece exonu 7 genu SMN1 (5q13); závažnost modifikuje počet kopií záložního genu SMN2. Kauzální léčba: 1) nusinersen (Spinraza – intratékálně), 2) onasemnogen abeparvovek (Zolgensma – i.v. genová terapie AAV9), 3) risdiplam (Evrysdi – perorálně).",
        "hint": "Gen SMN1/SMN2 a tři moderní léčiva."
      },
      {
        "id": "fc-K21-3",
        "front": "Co je příznak zapadajícího slunce u kojence s kongenitálním hydrocefalem a jaký je jeho mechanismus?",
        "back": "Trvalá deviace očních bulbů směrem dolů (nad duhovkou je vidět pruh bělma). Vzniká tlakem dilatované III. mozkové komory na lamina tecti mezencefala s parézou vertikálního pohledu vzhůru (Parinaudův syndrom).",
        "hint": "Tlak III. komory na tectum mezencefala."
      },
      {
        "id": "fc-K21-4",
        "front": "Které vyšetření je nutné provést při náhlé ztrátě již osvojené řeči (sluchové agnozii) u předškolního dítěte?",
        "back": "Spánkové EEG k vyloučení Landauova-Kleffnerova syndromu (získané epileptické afázie s elektrickým statem epileptikem v pomalém spánku – ESES/CSWS) a ORL/foniatrické vyšetření sluchu.",
        "hint": "Landauův-Kleffnerův syndrom a spánkové EEG."
      },
      {
        "id": "fc-K21-5",
        "front": "Jak se v České republice provádí plošný screening poruch autistického spektra (PAS) a kterou genetickou poruchu je nutné vyloučit u dívek s regresí řeči a stereotypním mytím rukou?",
        "back": "Plošný screening PAS probíhá u praktického lékaře pro děti a dorost v 18 měsících věku pomocí dotazníku M-CHAT. U dívek s regresí řeči, ztrátou účelných pohybů rukou a stereotypním 'mytím rukou' je nutné vyloučit Rettův syndrom (mutace genu MECP2).",
        "hint": "M-CHAT v 18 měsících a Rettův syndrom (MECP2)."
      }
    ],
    "quiz": [
      {
        "id": "pq-K21-1",
        "question": "Která forma dětské mozkové obrny (DMO) je nejčastěji spojena s periventrikulární leukomalacií (PVL) u předčasně narozených dětí?",
        "options": [
          "Dyskinetická choreoatetoidní forma",
          "Bilaterální spastická DMO – diparetická forma (s převahou postižení dolních končetin a nůžkovitou chůzí)",
          "Ataktická forma",
          "Izolovaná kongenitální myopatie"
        ],
        "correctIndex": 1,
        "explanation": "Periventrikulární leukomalacie (PVL) postihuje mediálně uložená vlákna kortikospinální dráhy pro dolní končetiny kolem postranních komor, což vede k bilaterální spastické diparetické formě DMO."
      },
      {
        "id": "pq-K21-2",
        "question": "Jakým způsobem se aplikuje genová terapie onasemnogen abeparvovek (Zolgensma) u spinální svalové atrofie (SMA)?",
        "options": [
          "Pravidelně intratékálně lumbální punkcí každé 4 měsíce",
          "Jednorázovou intravenózní infuzí (virový vektor AAV9 nesoucí funkční kopii genu SMN1)",
          "Každodenně perorálně ve formě roztoku",
          "Intramuskulárně do m. quadriceps femoris"
        ],
        "correctIndex": 1,
        "explanation": "Zolgensma (onasemnogen abeparvovek) je jednorázová intravenózní genová terapie využívající adenovirový vektor AAV9 k dodání funkční kopie lidského genu SMN1 do motoneuronů."
      },
      {
        "id": "pq-K21-3",
        "question": "Který lék je lékem první volby ve farmakoterapii středně těžké až těžké formy ADHD u dětí školního věku?",
        "options": [
          "Metylfenidát (stimulancium)",
          "Karbamazepin",
          "Haloperidol",
          "Diazepam"
        ],
        "correctIndex": 0,
        "explanation": "Metylfenidát (inhibitor zpětného vychytávání dopaminu a noradrenalinu) je lékem 1. volby u středně těžkého až těžkého ADHD, pokud nepostačuje behaviorální a pedagogická intervence."
      }
    ]
  },
  {
    "id": "k20-vysetreni-kojence-novorozence-batole",
    "number": 20,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q20",
    "title": "Vyšetření kojence a novorozence, batole – klinické neurologické vyšetření, poruchy hybnosti centrálního a periferního typu, záchvaty s vazbou na věk",
    "shortDesc": "Pediatrické neurologické vyšetření (korigovaný věk, GMs dle Prechtla, pasivní tonus, Vojtovy polohové testy, primitivní reflexy a milníky PMV), odlišení centrálního a periferního hypotonického syndromu (porodní paréza plexus brachialis) a záchvaty s vazbou na věk (ILAE 2022 – novorozenecké, febrilní křeče, Westův sy, Dravetové sy, afektivní respirační záchvaty).",
    "category": "vrozene_vyvojove",
    "badge": "Vyšetření dítěte & Záchvaty",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q20",
        "title": "Neurologické vyšetření novorozence, kojence a batolete",
        "text": "Metodika vyšetření podle zralosti CNS (korigovaný věk, General Movements, pasivní tonus, Vojtovy polohové testy, primitivní reflexy a vývojové milníky), diferenciální diagnostika centrální a periferní poruchy hybnosti v raném věku a klasifikace záchvatů s vazbou na věk dle ILAE 2022."
      },
      "sections": [
        {
          "title": "1. Klinické neurologické vyšetření novorozence, kojence a batolete",
          "content": "<p>Vyšetření zohledňuje kraniokaudální a proximodistální zrání CNS; u předčasně narozených dětí se do 2 let věku vždy hodnotí podle <strong>korigovaného věku</strong>.</p>\n<ul>\n  <li><strong>Anamnéza a somatické vyšetření:</strong> pre-/peri-/postnatální anamnéza (gestační týden, Apgar skóre, pH pupečníkové krve, ikterus, sání). Měření obvodu hlavy (percentilový graf), vyšetření velké fontanely v klidu bez křiku, lebečních švů (odlišení kraniostenózy od polohové plagiocefalie), kůže (<em>café-au-lait</em> u NF1, hypopigmentované skvrny u TSC, <em>naevus flammeus</em> u Sturge-Weber) a páteře (sakrální sinus/lipom u dysrafismů).</li>\n  <li><strong>Spontánní hybnost – General Movements (GMs dle Prechtla):</strong> hodnocení plynulosti a variability celotělových pohybů – do 6.–9. týdne <em>writhing movements</em>, mezi 9. a 20. týdnem posttermínově <em>fidgety movements</em> (drobné krouživé pohyby v distálních segmentech; jejich absence v tomto okně vysoce predikuje rozvoj DMO).</li>\n  <li><strong>Svalový tonus a Vojtovy polohové testy:</strong> u donošeného novorozence je fyziologická <strong>flekční hypertonie</strong> končetin (ustupuje do 3.–4. měs.). Vyšetřujeme extenzibilitu (zkouška šály – <em>scarf sign</em>, adduktorový a popliteální úhel) a 7 Vojtových polohových reakcí (trakční test, Landauova reakce, axilární vis, Vojtova boční sklopná reakce, Collisova horizontální a vertikální reakce, Peiperova-Isbertova reakce).</li>\n  <li><strong>Primitivní (novorozenecké) reflexy (asymetrie nebo perzistence = patologie!):</strong>\n    <ul>\n      <li><strong>Moorův reflex (objímací):</strong> mizí do <strong>3.–4. měsíce</strong> (asymetrie = porodní paréza brachiálního plexu nebo fraktura klíčku; perzistence &gt; 6 měs. = léze CNS).</li>\n      <li><strong>Úchopový reflex:</strong> na rukou (<em>palmar grasp</em>) mizí do <strong>3.–4. měsíce</strong>; na nohou (<em>plantar grasp</em>) mizí kolem <strong>9.–12. měsíce</strong>.</li>\n      <li><strong>Asymetrický tonický šíjový reflex (ATŠR / „šermíř“):</strong> otočení hlavy vyvolá extenzi končetin na obličejové straně a flexi na straně záhlaví; mizí do <strong>4.–6. měsíce</strong>.</li>\n      <li><strong>Hledací (<em>rooting</em>) a sací reflex:</strong> mizí kolem <strong>3.–4. měsíce</strong>; <strong>reflex automatické chůze</strong> mizí kolem <strong>2. měsíce</strong>.</li>\n      <li><strong>Babinského příznak:</strong> v důsledku nezralé myelinizace pyramidové dráhy je u novorozenců a kojenců <strong>fyziologická extenční odpověď</strong>; fyziologická plantární flexe se ustaluje mezi <strong>12. a 18. měsícem</strong>.</li>\n    </ul>\n  </li>\n  <li><strong>Hlavní milníky psychomotorického vývoje (PMV):</strong> <em>3 měs. (I. trimestr):</em> na břiše „pase koníčky“ (opora o předloktí, hlava 45–90°), oční kontakt, sociální úsměv; <em>6 měs. (II. trimestr):</em> přetáčí se ze zad na břicho, opora o natažené HKK, cíleně uchopuje a přendává předměty z ruky do ruky; <em>9 měs. (III. trimestr):</em> leze po čtyřech, samostatně sedí, staví se u opory; <em>12 měs. (IV. trimestr):</em> obchází nábytek, první samostatné krůčky, pinzetový úchop, první smysluplná slova; <em>batole (18–36 měs.):</em> běh, chůze do schodů (2 roky), dvouslovné věty, symbolická hra.</li>\n</ul>"
        },
        {
          "title": "2. Poruchy hybnosti centrálního a periferního typu v časném věku",
          "content": "<p>V novorozeneckém a časném kojeneckém věku se i léze centrálního motoneuronu zpočátku projevuje svalovou hypotonií (<em>floppy baby syndrom</em>), proto je nutné oba typy pečlivě odlišit:</p>\n<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Klinický znak</th>\n      <th>Centrální hypotonický / paretický syndrom</th>\n      <th>Periferní hypotonický / paretický syndrom</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Svalová síla a postura</strong></td>\n      <td>Snížená antigravitační hybnost, patologické pohybové vzorce</td>\n      <td>Výrazná <strong>svalová slabost</strong> (poloha „žáby“ na zádech, přepadávání hlavy při trakci)</td>\n    </tr>\n    <tr>\n      <td><strong>Šlachookosticové reflexy</strong></td>\n      <td>Zachované, živé až zvýšené, rozšířená zóna</td>\n      <td><strong>Snížené až vyhaslé (areflexie)</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Primitivní reflexy</strong></td>\n      <td>Živé, perzistující nad věkovou normu (ATŠR, Moro)</td>\n      <td>Oslabené až vyhaslé</td>\n    </tr>\n    <tr>\n      <td><strong>Oční a sociální kontakt</strong></td>\n      <td>Často porucha kontaktu, strabismus, dysmorfie, mikrocefalie</td>\n      <td><strong>Živý oční kontakt</strong>, bystrý výraz (s výjimkou myopatií s faciální diparézou)</td>\n    </tr>\n    <tr>\n      <td><strong>Typická etiologie a vývoj</strong></td>\n      <td>HIE, PVL, IVH, malformace mozku, Downův sy; přechod do spasticity či dyskinezí (DMO)</td>\n      <td>SMA typ 1 (fascikulace jazyka), porodní paréza plexus brachialis, tranzitorní neonatální myastenie, kojenecký botulismus, kongenitální myotonická dystrofie (Steinert – „kapří ústa“), Pompeho nemoc</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Horní typ porodní parézy brachiálního plexu (Duchenneův-Erbův, C5–C6)</h4>\n    <ul>\n      <li>Nejčastější forma (~ 80 %; rizikové faktory: makrosomie plodu, dystokie ramének).</li>\n      <li><strong>Klinický obraz:</strong> paže visí v addukci a vnitřní rotaci, loket v extenzi, předloktí v pronaci, ruka ve flexi (<em>„poloha číšníka přijímajícího spropitné“</em>).</li>\n      <li><strong>Klíčový test:</strong> chybí Moorův reflex na postižené straně, ale <strong>úchopový reflex ruky je zachován</strong>!</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Dolní typ porodní parézy brachiálního plexu (Dejerineův-Klumpkeové, C8–Th1)</h4>\n    <ul>\n      <li>Vzácnější forma (tah za vzpaženou paži při porodu koncem pánevním).</li>\n      <li><strong>Klinický obraz:</strong> obrna drobných svalů ruky a flexorů prstů (drápovitá ruka), <strong>chybí úchopový reflex ruky</strong>.</li>\n      <li>Často sdružena s <strong>Hornerovým syndromem</strong> (mióza, ptóza, enoftalmus při avulzi sympatických vláken Th1).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Záchvaty s vazbou na věk (dle klasifikace ILAE 2022) a Dif. dg.",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Novorozenecké záchvaty a syndromy</h4>\n    <ul>\n      <li><strong>Akutní symptomatické (provokované, 80–85 %):</strong> nejčastěji <strong>HIE</strong> (nástup v 1. dni života), perinatální iCMP, intrakraniální krvácení, hypoglykemie, hypokalcemie, hypomagnezemie, purulentní meningitida/sepse, abstinenční sy novorozence.</li>\n      <li><strong>Semiologie:</strong> u novorozenců se <strong>nevyskytují generalizované tonicko-klonické záchvaty</strong> (nezralost myelinizace a komisurálních drah)! Jsou fokální klonické, tonické, subtilní (orofaciální automatismy, „plavání“) nebo čistě <strong>elektrografické</strong> (nutné kontinuální video-EEG / aEEG!).</li>\n      <li><strong>Věkově vázané syndromy:</strong> <em>Self-limited neonatal epilepsy</em> (mutace draslíkových kanálů <em>KCNQ2/3</em>, nástup 2.–7. den, dobrá prognóza) vs. <em>EIDEE</em> (dříve Ohtaharův syndrom – těžká encefalopatie s obrazem <em>burst-suppression</em> na EEG).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Kojenecké a batolecí záchvatové syndromy</h4>\n    <ul>\n      <li><strong>Febrilní křeče (6 měs. – 5 let, teplota &gt; 38 °C bez neuroinfekce):</strong> <em>jednoduché</em> (generalizované, &lt; 15 min, bez recidivy za 24 h a bez Toddovy parézy) vs. <em>komplikované</em> (fokální, &gt; 15 min, recidiva za 24 h nebo Toddova paréza). Akutně při trvání &gt; 3–5 min <strong>rektální diazepam</strong> (0,5 mg/kg) nebo <strong>bukální midazolam</strong>.</li>\n      <li><strong>Infantile Epileptic Spasms Syndrome (IESS / Westův syndrom, 3–12 měs.):</strong> triáda – 1) <strong>epileptické spasmy</strong> (bleskové křeče / <em>salaam spasms</em> v sériích po probuzení), 2) <strong>hypsarytmie na EEG</strong>, 3) zástava/regrese PMV. Léčba 1. volby: <strong>ACTH / kortikoidy</strong> nebo <strong>vigabatrin</strong> (lék 1. volby u tuberózní sklerózy!).</li>\n      <li><strong>Dravetové syndrom (4–8 měs.):</strong> mutace genu <strong>SCN1A</strong>; prolongované febrilní hemiklonické záchvaty a status epilepticus, od 2. roku myoklonie a opoždění PMV. <strong>CAVE: Blokátory Na⁺ kanálů (karbamazepin, lamotrigin, fenytoin) jsou KONTRAINDIKOVÁNY!</strong></li>\n      <li><strong>Batolecí a dětský věk:</strong> Lennoxův-Gastautův syndrom (tonické záchvaty a pády <em>drop attacks</em>, pomalé hrot–vlna &lt; 2,5 Hz), Dooseův syndrom, dětské absence (3 Hz hrot–vlna), rolandická epilepsie (SeLECTS).</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Neepileptické paroxysmální stavy (Klíčová diferenciální diagnostika)</h4>\n  <ul>\n    <li><strong>Afektivní respirační záchvaty (<em>breath-holding spells</em>, 6 měs. – 4 roky):</strong> po vzteku, bolesti či úleku dítě křičí, zadrží dech v exspiriu, zmodrá (<em>cyanotický typ</em>) nebo po úleku zbledne (<em>bledý typ</em> – kardiální inhibice vagovým reflexem), krátce ztratí vědomí a může mít i několik klonických záškubů. EEG je normální, stav je benigní a spontánně odezní.</li>\n    <li><strong>Další jednotky:</strong> Sandiferův syndrom (dystonické záklony hlavy při GERD), benigní spánkový myoklonus novorozenců (mizí ihned po probuzení!), <em>shuddering attacks</em>, noční děsy (<em>pavor nocturnus</em>).</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K20-1",
          "title": "Klinická kazuistika – Kojenecké záchvaty (Westův syndrom)",
          "question": "6měsíční kojenec je přivezen pro 2 týdny se opakující náhlé krátké záškuby (1–2 sekundy), při kterých prudce předkloní hlavičku a trup a rozhodí paže. Záškuby přicházejí v sériích po 10–15 opakováních vždy krátce po probuzení. Matka si všimla, že se dítě přestalo usmívat, nenavazuje oční kontakt a již se nepřetáčí na bříško. Na kůži trupu jsou patrné 4 hypopigmentované skvrny tvaru jasanového listu.\n\nKlinický úkol: Stanovte syndromologickou i etiologickou diagnózu, popište očekávaný nález na EEG a zvolte lék první volby.",
          "answer": "• Syndromologická diagnóza: Infantile Epileptic Spasms Syndrome (IESS / Westův syndrom) – klasická triáda: epileptické spasmy v sériích po probuzení + zástava a regrese psychomotorického vývoje + hypsarytmie na EEG.\n• Etiologická diagnóza: Tuberózní skleróza (TSC1/TSC2) – na kůži typické hypopigmentované skvrny tvaru jasanového listu (ash-leaf spots).\n• Očekávaný EEG nález: Hypsarytmie (chaotická, vysokovoltážní pomalá aktivita s multifokálními hroty a ostrými vlnami bez normální základní aktivity).\n• Terapie 1. volby: Okamžité nasazení vigabatrinu (Sabril), který je specifickým lékem 1. volby u Westova syndromu podmíněného tuberózní sklerózou (jinak ACTH nebo vysokodávkované kortikosteroidy) pro záchranu kognitivního vývoje dítěte.",
          "keyPoints": [
            "Diagnóza: Westův syndrom (IESS) na podkladě tuberózní sklerózy.",
            "Triáda Westova syndromu: Epileptické spasmy v sériích, hypsarytmie na EEG a regrese PMV.",
            "Léčba 1. volby u tuberózní sklerózy: Vigabatrin (jinak ACTH / kortikoidy) – nutno zahájit urgentně!"
          ],
          "pearl": "U každého kojence s epileptickými spasmy vyšetřete kůži (ideálně i Woodovou lampou) – hypopigmentované skvrny tvaru jasanového listu odhalí tuberózní sklerózu a určují vigabatrin jako lék 1. volby!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K20-1",
        "front": "Do jakého věku je u kojence fyziologický pozitivní Babinského reflex a kdy vyhasíná asymetrický tonický šíjový reflex (ATŠR)?",
        "back": "Babinského příznak je u novorozenců a kojenců fyziologicky extenční (nezralost pyramidové dráhy) a fyziologická plantární flexe se ustaluje mezi 12. a 18. měsícem. ATŠR ('šermířský reflex') vyhasíná do 4.–6. měsíce věku.",
        "hint": "Časové hranice vyhasínání primitivních reflexů."
      },
      {
        "id": "fc-K20-2",
        "front": "Jak klíčově odlišíte horní typ porodní parézy brachiálního plexu (Duchenne-Erb, C5–C6) od dolního typu (Klumpke, C8–Th1)?",
        "back": "U horního typu (C5–C6) je paže v addukci a vnitřní rotaci ('poloha číšníka'), chybí Moorův reflex, ale úchopový reflex ruky je zachován. U dolního typu (C8–Th1) je drápovitá ruka, chybí úchopový reflex ruky a často je přítomen Hornerův syndrom.",
        "hint": "Úchopový reflex ruky a Hornerův syndrom."
      },
      {
        "id": "fc-K20-3",
        "front": "Proč se u novorozenců nevyskytují generalizované tonicko-klonické epileptické záchvaty?",
        "back": "Z důvodu anatomické a funkční nezralosti myelinizace CNS, dendritických arborizací a komisurálních spojů (corpus callosum), které nedokážou synchronizovat bilaterální tonicko-klonický výboj.",
        "hint": "Nezralost myelinizace a komisurálních drah."
      },
      {
        "id": "fc-K20-4",
        "front": "Která skupina antiepileptik je přísně kontraindikována u Dravetové syndromu (mutace SCN1A) a proč?",
        "back": "Blokátory napěťově řízených sodíkových kanálů (karbamazepin, oxkarbazepin, lamotrigin, fenytoin). U Dravetové syndromu je mutací SCN1A poškozena funkce Na+ kanálů v inhibičních GABAergních interneuronech, takže blokátory Na+ kanálů záchvaty dramaticky zhoršují.",
        "hint": "Blokátory sodíkových kanálů u SCN1A mutace."
      },
      {
        "id": "fc-K20-5",
        "front": "Co jsou afektivní respirační záchvaty (breath-holding spells) a jak je odlišíte od epileptického záchvatu?",
        "back": "Benigní neepileptické paroxysmy ve věku 6 měs. až 4 roky vyvolané pláčem/vzteken (cyanotický typ) nebo úlekem/bolestí (bledý typ – vagová asystolie), kdy dítě zadrží dech v exspiriu a krátce ztratí vědomí. Na rozdíl od epilepsie předchází jasný emoční spouštěč s křikem a interiktální EEG je normální.",
        "hint": "Emoční spouštěč s křikem před ztrátou vědomí."
      }
    ],
    "quiz": [
      {
        "id": "pq-K20-1",
        "question": "Který nález při vyšetření 8měsíčního kojence svědčí jednoznačně pro centrální (nikoliv periferní) typ poruchy hybnosti?",
        "options": [
          "Vyhaslé šlachookosticové reflexy a fascikulace jazyka",
          "Perzistence asymetrického tonického šíjového reflexu (ATŠR), živé reflexy a časná asymetrická preference jedné ruky",
          "Chybějící úchopový reflex ruky s miózou a ptózou na stejné straně",
          "Paradoxní brániční dýchání se zvonovitým hrudníkem"
        ],
        "correctIndex": 1,
        "explanation": "Perzistence ATŠR po 6. měsíci, živé reflexy a časná lateralizace (preference jedné ruky před 1. rokem věku) jsou typickými známkami centrální léze CNS (např. DMO)."
      },
      {
        "id": "pq-K20-2",
        "question": "Jaká je doporučená akutní léčba první volby při trvání febrilních křečí u batolete déle než 5 minut?",
        "options": [
          "Rektální podání diazepamu (0,5 mg/kg) nebo bukální aplikace midazolamu",
          "Intravenózní podání fenytoinu",
          "Perorální podání karbamazepinu",
          "Okamžitá lumbální punkce během probíhajících křečí"
        ],
        "correctIndex": 0,
        "explanation": "K přerušení febrilních křečí trvajících > 3–5 minut se v první linii podává rektální diazepam nebo bukální midazolam současně s antipyretickou léčbou."
      },
      {
        "id": "pq-K20-3",
        "question": "Jaký je charakteristický EEG obraz u Infantile Epileptic Spasms Syndrome (Westova syndromu)?",
        "options": [
          "Generalizované komplexy hrot–vlna o frekvenci přesně 3 Hz",
          "Hypsarytmie (chaotická vysokovoltážní pomalá aktivita s multifokálními hroty)",
          "Centrotemporální rolandické hroty",
          "Normální alfa rytmus 10 Hz"
        ],
        "correctIndex": 1,
        "explanation": "Hypsarytmie na EEG spolu s epileptickými spasmy v sériích a regresí psychomotorického vývoje tvoří klasickou triádu Westova syndromu."
      }
    ]
  },
  {
    "id": "k19-poruchy-spanku",
    "number": 19,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q19",
    "title": "Poruchy spánku – anamnéza, etiologie, dif. dg., hlavní nosologické jednotky (Insomnie, dif. dg. hypersomnie a nadměrná denní spavost, sy spánkové apnoe – periferní a centrální)",
    "shortDesc": "Fyziologie spánku a klasifikace ICSD-3-TR, spánková anamnéza, škály (ESS, STOP-BANG) a metody (vPSG, MSLT, aktigrafie), insomnie (KBT-I), diferenciální diagnostika nadměrné denní spavosti a hypersomnií (narkolepsie 1. a 2. typu, idiopatická hypersomnie, Kleine-Levin), syndrom spánkové apnoe (OSA vs. CSA) a způsobilost k řízení vozidel.",
    "category": "hemisfery_vedomi_likvor",
    "badge": "Spánková medicína",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q19",
        "title": "Poruchy spánku a bdění",
        "text": "Spánková anamnéza, dotazníkové škály (ESS, STOP-BANG) a polysomnografie (vPSG, MSLT), insomnie a KBT-I, diferenciální diagnostika nadměrné denní spavosti a centrálních hypersomnií (narkolepsie s kataplexií, idiopatická hypersomnie), obstrukční vs. centrální spánková apnoe a posudková hlediska pro řízení motorových vozidel."
      },
      "sections": [
        {
          "title": "1. Fyziologie spánku, Klasifikace ICSD-3-TR a Diagnostické metody",
          "content": "<p><strong>Architektura spánku:</strong> Během noci se v ~90minutových cyklech (4–6×) střídá <strong>NREM spánek</strong> (stadia N1, N2 a hluboký delta spánek N3 s maximem v 1. třetině noci) a <strong>REM spánek</strong> (rychlé pohyby očí, desynchronizované EEG, svalová atonie, živé sny, maximum nad ránem). Regulace probíhá souhrou homeostatického procesu S (adenosin) a cirkadiánního procesu C (<em>nucleus suprachiasmaticus</em> hypotalamu, sekrece melatoninu v epifýze). Mezinárodní klasifikace <strong>ICSD-3-TR</strong> dělí poruchy do 7 skupin (insomnie, poruchy dýchání ve spánku, centrální poruchy s hypersomnolencí, poruchy cirkadiánního rytmu, parasomnie, poruchy pohybu ve spánku – např. syndrom neklidných nohou RLS, jiné poruchy).</p>\n<ul>\n  <li><strong>Spánková anamnéza (vždy i od partnera!):</strong> doba ulehání a vstávání, latence usnutí, noční probouzení, spánková hygiena, hlasité chrápání, pozorované zástavy dechu (apnoe), nykturie, ranní bolesti hlavy, nadměrná denní spavost (EDS), kataplexie, spánková obrna, hypnagogické halucinace, neklid nohou večer v klidu (RLS), abnormální pohyby ze sna (RBD – prodromální marker α-synukleinopatií!).</li>\n  <li><strong>Škály a dotazníky:</strong> <strong>Spánkový deník</strong> (min. 2 týdny); <strong>Epworthská škála spavosti (ESS)</strong> – 8 situací (0–24 bodů), skóre <strong>&gt; 10 bodů</strong> svědčí pro nadměrnou denní spavost (EDS); dotazník <strong>STOP-BANG</strong> (screening OSA).</li>\n  <li><strong>Přístrojová diagnostika:</strong> <em>Aktigrafie</em> (akcelerometr na zápěstí – cirkadiánní poruchy, insomnie); <em>limitovaná respirační polygrafie</em> (domácí screening OSA); <em>noční videopolysomnografie (vPSG)</em> – zlatý standard (EEG, EOG, EMG brady a bérce, EKG, proud vzduchu, dechové úsilí, SpO₂, video); <em>MSLT (Test mnohočetné latence usnutí)</em> – 5 dvacetiminutových pokusů o usnutí den po vPSG (měří latenci usnutí a záchyt časných REM period – <strong>SOREMP</strong>).</li>\n</ul>"
        },
        {
          "title": "2. Insomnie a Diferenciální diagnostika hypersomnie / EDS",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Insomnie (nespavost)</h4>\n    <ul>\n      <li><strong>Definice:</strong> potíže s usínáním, udržením spánku nebo předčasným ranním probouzením přes dostatečnou příležitost ke spánku, s denními důsledky (únava, porucha soustředění, podrážděnost). <em>Akutní</em> (&lt; 3 měs.) vs. <em>chronická</em> (<strong>≥ 3× týdně po dobu ≥ 3 měsíců</strong>).</li>\n      <li><strong>Etiologie a dif. dg.:</strong> primární psychofyziologická (podmíněný <em>hyperarousal</em>), sekundární/komorbidní (deprese s časným ranním probouzením, úzkosti, chronická bolest, hypertyreóza, OSA, RLS, abúzus kofeinu/alkoholu – alkohol fragmentuje 2. polovinu noci!, léky: kortikoidy, teofylin, SSRI). Dif. dg.: <strong>syndrom zpožděné fáze spánku (DSWPD)</strong> u adolescentů.</li>\n      <li><strong>Terapie:</strong> metodou 1. volby u chronické insomnie je <strong>kognitivně-behaviorální terapie insomnie (KBT-I)</strong> (spánková hygiena, kontrola stimulů, spánková restrikce, kognitivní restrukturalizace). Farmakoterapie jen krátkodobě (max. 4 týdny u akutní insomnie): Z-hypnotika (zolpidem, zopiklon), melatonin s prodlouženým uvolňováním (&gt; 55 let), daridorexant; při depresi sedativní antidepresiva (trazodon, mirtazapin).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Dif. dg. hypersomnie a nadměrné denní spavosti (EDS)</h4>\n    <ul>\n      <li><strong>Nejčastější příčiny EDS (vyloučit jako první!):</strong> 1) <em>syndrom nedostatečného spánku</em> (chronická spánková deprivace), 2) fragmentace spánku při <em>OSA či RLS</em>, 3) sedativní medikace a deprese.</li>\n      <li><strong>Narkolepsie 1. typu (NT1 – s kataplexií):</strong>\n        <ul>\n          <li><em>Patofyziologie:</em> autoimunitní destrukce <strong>hypokretinových (orexinových) neuronů</strong> v laterálním hypotalamu (98 % nosičů alely <strong>HLA-DQB1*06:02</strong>).</li>\n          <li><em>Tetráda:</em> 1) <strong>imperativní denní spavost</strong> (krátké 10–20min spánky jsou osvěžující), 2) <strong>kataplexie</strong> (patognomonická – náhlá ztráta svalového tonu při <strong>plném vědomí</strong> vyvolaná emocí, např. smíchem), 3) <strong>spánková obrna</strong>, 4) <strong>hypnagogické halucinace</strong>.</li>\n          <li><em>Diagnostika:</em> vPSG + MSLT (průměrná latence usnutí <strong>≤ 8 min a ≥ 2 SOREMP</strong>) a/nebo pokles <strong>hypokretinu-1 v likvoru (≤ 110 pg/ml)</strong>.</li>\n        </ul>\n      </li>\n      <li><strong>Narkolepsie 2. typu (NT2):</strong> EDS + pozitivní MSLT, ale <em>bez kataplexie</em> a s normálním hypokretinem v likvoru.</li>\n      <li><strong>Idiopatická hypersomnie (IH):</strong> těžká EDS, dlouhý noční spánek (&gt; 10–11 h), denní spánky jsou dlouhé a <strong>neosvěžující</strong>, výrazná <strong>spánková opilost (<em>sleep inertia</em>)</strong> po probuzení; &lt; 2 SOREMP.</li>\n      <li><strong>Kleineův-Levinův syndrom:</strong> rekurentní epizody těžké hypersomnie (16–20 h/den), hyperfagie a hypersexuality u adolescentních chlapců.</li>\n      <li><strong>Terapie narkolepsie:</strong> plánované krátké denní zdřímnutí; EDS: <strong>modafinil</strong>, pitolisant, solriamfetol, metylfenidát; kataplexie: <strong>natrium-oxybát</strong>, venlafaxin / SSRI.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Syndrom spánkové apnoe (SAS) – periferní (obstrukční) a centrální",
          "content": "<p><strong>Definice:</strong> <em>Apnoe</em> = pokles proudu vzduchu o ≥ 90 % po dobu ≥ 10 s; <em>Hypopnoe</em> = pokles o ≥ 30 % po dobu ≥ 10 s s desaturací SpO₂ ≥ 3 % nebo probouzecí reakcí (<em>arousal</em>). <strong>AHI (Apnoe-Hypopnoe Index)</strong> = průměrný počet apnoí a hypopnoí za 1 hodinu spánku (<strong>5–14 lehký</strong>, <strong>15–29 středně těžký</strong>, <strong>≥ 30 těžký SAS</strong>).</p>\n<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Parametr</th>\n      <th>Obstrukční spánková apnoe (OSA – „periferní“)</th>\n      <th>Centrální spánková apnoe (CSA)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Patofyziologie</strong></td>\n      <td>Opakovaný kolaps horních cest dýchacích (HCD) ve spánku při <strong>zachovaném až stupňovaném dechovém úsilí</strong> hrudníku a břicha</td>\n      <td>Přechodný výpadek dechového impulzu z respiračního centra v mozkovém kmeni → <strong>zástava proudu vzduchu BEZ dechového úsilí</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Rizikové faktory a etiologie</strong></td>\n      <td>Obezita (obvod krku &gt; 43 cm u mužů, &gt; 40 cm u žen), mužské pohlaví, věk, retrognatie, hypertrofie tonzil, alkohol a sedativa večer</td>\n      <td>Srdeční selhání (<strong>Cheyneovo-Stokesovo dýchání</strong>), léze mozkového kmene (CMP, tumor, RS), chronické užívání opioidů, vysoká nadmořská výška</td>\n    </tr>\n    <tr>\n      <td><strong>Klinický obraz a komplikace</strong></td>\n      <td>Hlasité nepravidelné chrápání s pauzami, fragmentace spánku, EDS, ranní cefalea, nykturie. <strong>Vysoké KVO riziko:</strong> rezistentní hypertenze, fibrilace síní, ICHS, iCMP</td>\n      <td>Nespavost nebo EDS, noční dušnost, fragmentace spánku; příznaky základního kardiálního či neurologického onemocnění</td>\n    </tr>\n    <tr>\n      <td><strong>Terapie</strong></td>\n      <td>Redukce hmotnosti, polohová léčba, mandibulární protraktory, ORL chirurgie; u AHI ≥ 15 zlatý standard <strong>přetlaková ventilace (CPAP / APAP)</strong></td>\n      <td>Léčba základního onemocnění (optimalizace léčby srdečního selhání!), vysazení opioidů, O₂, CPAP, BiPAP-ST nebo ASV (<strong>CAVE: ASV je kontraindikována u srdečního selhání s EF LK ≤ 45 %!</strong>)</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"highlight-box mt-3\">\n  <h4>CAVE & Posudkové hledisko – Řízení motorových vozidel</h4>\n  <p>Dle přílohy č. 3 vyhlášky č. 277/2004 Sb. a mezioborového konsenzu pacienti se <strong>středně těžkou nebo těžkou OSA (AHI ≥ 15) spojenou s nadměrnou denní spavostí (EDS)</strong> nebo s <strong>nekompenzovanou narkolepsií/kataplexií</strong> <strong>nejsou zdravotně způsobilí k řízení motorových vozidel</strong> (platí pro skupinu 1 i profesionální řidiče skupiny 2). Lékař má zákonnou oznamovací povinnost vůči obecnímu úřadu s rozšířenou působností (§ 89a zákona č. 361/2000 Sb.). Způsobilost lze obnovit až po zavedení účinné léčby (CPAP) s prokázanou adherencí a ústupem EDS.</p>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K19-1",
          "title": "Klinická kazuistika – Obstrukční spánková apnoe a způsobilost k řízení",
          "question": "48letý profesionální řidič kamionu (BMI 34, obvod krku 45 cm) přichází pro nadměrnou denní spavost (Epworthská škála spavosti ESS = 16 bodů) a mikrospánky při jízdě. Manželka udává extrémně hlasité chrápání s opakovanými 20–30sekundovými zástavami dechu. Noční videopolysomnografie prokazuje AHI = 38/hod při zachovaném dechovém úsilí hrudníku a břicha.\n\nKlinický úkol: Stanovte diagnózu a stupeň tíže, navrhněte léčbu a uveďte zákonný posudkový postup ohledně řidičského průkazu.",
          "answer": "• Diagnóza: Těžká obstrukční spánková apnoe (OSA, AHI ≥ 30/hod) spojená s výraznou nadměrnou denní spavostí (ESS 16 b.).\n• Terapie 1. volby: Zahájení noční přetlakové ventilace (CPAP / APAP), redukce tělesné hmotnosti, spánková hygiena a abstinence alkoholu a sedativ večer.\n• Posudková medicína (vyhláška č. 277/2004 Sb. a § 89a zákona č. 361/2000 Sb.): Pacient aktuálně NENÍ zdravotně způsobilý k řízení motorových vozidel (ani skupiny 1, ani profesionální skupiny 2) pro vysoké riziko dopravní nehody z mikrospánku. Lékař musí pacienta poučit, zapsat do dokumentace a splnit oznamovací povinnost vůči obecnímu úřadu s rozšířenou působností.\n• Obnovení způsobilosti: Po zavedení terapie CPAP, objektivním doložení adherence z paměťové karty přístroje (užívání ≥ 4 h/noc po ≥ 70 % nocí) a prokázaném ústupu EDS.",
          "keyPoints": [
            "Diagnóza: Těžká obstrukční spánková apnoe (AHI = 38/h) s nadměrnou denní spavostí (ESS = 16 b.).",
            "Terapie 1. volby: Noční přetlaková ventilace (CPAP/APAP) + redukce hmotnosti.",
            "Posudkové hledisko: Zdravotně nezpůsobilý k řízení motorových vozidel dle vyhlášky č. 277/2004 Sb.; zákonná oznamovací povinnost lékaře (§ 89a zákona č. 361/2000 Sb.)."
          ],
          "pearl": "Vždy se ptejte pacientů s OSA a narkolepsií na zaměstnání a řízení motorových vozidel – u AHI ≥ 15 s nadměrnou denní spavostí je řízení zakázáno až do úspěšné kompenzace léčbou CPAP!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K19-1",
        "front": "Jaká metoda je léčbou 1. volby u chronické insomnie a jaké jsou její hlavní součásti?",
        "back": "Kognitivně-behaviorální terapie insomnie (KBT-I): edukace spánkové hygieny, metoda kontroly stimulů (postel slouží jen ke spánku; při neusnutí do 20 min vstát), spánková restrikce a kognitivní restrukturalizace.",
        "hint": "Nefarmakologický postup 1. volby u chronické insomnie."
      },
      {
        "id": "fc-K19-2",
        "front": "Jaký je patofyziologický podklad narkolepsie 1. typu (NT1) a co je jejím patognomonickým příznakem?",
        "back": "Autoimunitní destrukce hypokretinových (orexinových) neuronů v laterálním hypotalamu (98 % asociace s HLA-DQB1*06:02). Patognomonickým příznakem je kataplexie – náhlá bilaterální ztráta svalového tonu při plně zachovaném vědomí vyvolaná silnou emocí (nejčastěji smíchem).",
        "hint": "Hypokretin a kataplexie."
      },
      {
        "id": "fc-K19-3",
        "front": "Jaká jsou diagnostická kritéria narkolepsie na testu mnohočetné latence usnutí (MSLT) a v likvoru?",
        "back": "Na MSLT průměrná latence usnutí ≤ 8 minut a přítomnost ≥ 2 časných REM period (SOREMP – nástup REM do 15 min od usnutí). V likvoru je snížená koncentrace hypokretinu-1 (≤ 110 pg/ml).",
        "hint": "MSLT prahové hodnoty a likvorový hypokretin-1."
      },
      {
        "id": "fc-K19-4",
        "front": "Jak polysomnograficky odlišíte obstrukční spánkovou apnoi (OSA) od centrální spánkové apnoe (CSA)?",
        "back": "U obou je zástava proudu vzduchu ≥ 90 % po dobu ≥ 10 sekund, ale u OSA je zachováno až stupňováno dechové úsilí hrudníku a břicha proti uzavřeným horním cestám dýchacím, zatímco u CSA dechové úsilí zcela chybí (výpadek impulzu z mozkového kmene).",
        "hint": "Přítomnost vs. absence dechového úsilí."
      },
      {
        "id": "fc-K19-5",
        "front": "Jaká jsou kritéria stupňů závažnosti syndromu spánkové apnoe podle indexu AHI?",
        "back": "Lehký SAS: AHI 5–14 událostí/hod; Středně těžký SAS: AHI 15–29 událostí/hod; Těžký SAS: AHI ≥ 30 událostí/hod.",
        "hint": "Prahové hodnoty AHI 5, 15 a 30."
      }
    ],
    "quiz": [
      {
        "id": "pq-K19-1",
        "question": "Který příznak je patognomonický pro narkolepsii 1. typu (NT1)?",
        "options": [
          "Ranní bolesti hlavy s nykturií",
          "Kataplexie (náhlá ztráta svalového tonu vyvolaná emocí při plně zachovaném vědomí)",
          "Dlouhé neosvěžující denní spánky s těžkou spánkovou opilostí",
          "Periodické Cheyneovo-Stokesovo dýchání ve spánku"
        ],
        "correctIndex": 1,
        "explanation": "Kataplexie je specifická pro narkolepsii 1. typu (s deficitem hypokretinu-1) a projevuje se náhlou oboustrannou ztrátou tonu posturálního svalstva při plném vědomí."
      },
      {
        "id": "pq-K19-2",
        "question": "U kterých pacientů s centrální spánkovou apnoí je kontraindikována adaptivní servoventilace (ASV)?",
        "options": [
          "U pacientů s chronickým srdečním selháním a sníženou ejekční frakcí levé komory (EF LK ≤ 45 %)",
          "U pacientů s mírnou obezitou",
          "U pacientů po vysazení opioidů",
          "U pacientů s idiopatickou insomnií"
        ],
        "correctIndex": 0,
        "explanation": "Studie SERVE-HF prokázala zvýšenou kardiovaskulární mortalitu při použití ASV u pacientů se symptomatickým chronickým srdečním selháním se sníženou ejekční frakcí (EF LK ≤ 45 %)."
      },
      {
        "id": "pq-K19-3",
        "question": "Jaká hodnota skóre v Epworthské škále spavosti (ESS) svědčí pro nadměrnou denní spavost (EDS)?",
        "options": [
          "Více než 3 body",
          "Více než 10 bodů (z maxima 24 bodů)",
          "Pouze 24 bodů",
          "Méně než 5 bodů"
        ],
        "correctIndex": 1,
        "explanation": "Epworthská škála spavosti hodnotí 8 běžných denních situací (0–3 body, max. 24); skóre > 10 bodů indikuje patologickou nadměrnou denní spavost."
      }
    ]
  },
  {
    "id": "k18-poruchy-stoje-a-chuze",
    "number": 18,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q18",
    "title": "Poruchy stoje a chůze – anamnéza, etiologie, dif. dg., hlavní nosologické jednotky",
    "shortDesc": "Neuroanatomie řízení lokomoce, anamnéza pádů a klinické vyšetření stoje a chůze (Stoj I–III, Rombergův příznak, pull test, TUG), přehled všech 12 patologických typů chůze (hemiparetická, nůžkovitá, mozečková, senzorická, parkinsonská, stepáž, myopatická, magnetická u NPH, neurogenní klaudikace) a prevence pádů.",
    "category": "vysetreni_systemy",
    "badge": "Poruchy stoje a chůze",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q18",
        "title": "Poruchy stoje a chůze",
        "text": "Integrace nervového a pohybového systému při lokomoci, cílená anamnéza pádů a vyšetření stoje a chůze (Rombergův test, pull test, chůze po patách/špičkách, Timed Up and Go), diferenciální diagnostika hlavních typů chůze a prevence pádů."
      },
      "sections": [
        {
          "title": "1. Neuroanatomický podklad, Anamnéza a Klinické vyšetření",
          "content": "<p><strong>Anatomicko-fyziologický základ:</strong> Bipediální stoj a chůze vyžadují součinnost frontálního kortexu a suplementární motorické oblasti (iniciace, plánování), bazálních ganglií (automatizace, délka kroku, posturální reflexy), mozečku (rovnováha, koordinace), mezencefalického lokomočního centra a vestibulárních drah, míšních generátorů lokomočních vzorců (CPG), pyramidové dráhy, zadních provazců míšních (propriocepce) a periferní motorické jednotky.</p>\n<ul>\n  <li><strong>Anamnéza:</strong> časový průběh (akutní CMP/trauma vs. subakutní GBS/karence vs. chronická progrese u neurodegenerací/myelopatie), frekvence a směr pádů (pády dozadu bez obranné reakce u PSP, tah ke straně u vestibulární/mozečkové léze), zhoršení stability ve tmě nebo při zavření očí (senzorická ataxie), klaudikační bolesti, farmaka (benzodiazepiny, antipsychotika, antihypertenziva).</li>\n  <li><strong>Vyšetření stoje (statika):</strong> Stoj I (o široké bázi), Stoj II (se spojenými patami i špičkami s otevřenýma a pak zavřenýma očima), Stoj III (tandemový stoj). <strong>Rombergův příznak</strong> je pozitivní tehdy, když pacient udrží stoj s otevřenýma očima, ale po zavření očí nastane výrazné kymácení až pád (výpadek zrakové kompenzace u <strong>senzorické ataxie</strong> nebo akutní <strong>vestibulární léze</strong>; u mozečkové léze je stoj nejistý již s otevřenýma očima!). <strong>Pull test</strong> (&gt; 2 korekční kroky vzad nebo pád = porucha posturálních reflexů u Parkinsonovy nemoci/PSP); <strong>Hautantova a Unterbergerova (Fukudova) zkouška</strong> (deviace o &gt; 45° ke straně periferní vestibulární léze).</li>\n  <li><strong>Vyšetření chůze (dynamika):</strong> iniciace, šířka báze, délka kroku, zdvih nohou, synkinézy HKK, způsob otáčení. Modifikace: <em>tandemová chůze</em> (citlivá na mozečkovou/vestibulární ataxii), <em>chůze po patách</em> (kořen L5, n. peroneus), <em>chůze po špičkách</em> (kořen S1, n. tibialis), <strong>Timed Up and Go test (TUG)</strong> – čas <strong>&gt; 13,5 s</strong> indikuje vysoké riziko pádů.</li>\n</ul>"
        },
        {
          "title": "2. Hlavní typy poruch stoje a chůze a jejich nosologické jednotky",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Typ chůze</th>\n      <th>Lokalizace léze</th>\n      <th>Charakteristický klinický obraz</th>\n      <th>Hlavní nosologické jednotky</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Hemiparetická (cirkumdukční)</strong></td>\n      <td>Jednostranná léze kortikospinální dráhy</td>\n      <td>DK v extenzi opisuje oblouk zevně (<strong>cirkumdukce</strong> – Wernickeovo-Mannovo držení), HK ve flexi</td>\n      <td>Stavy po iCMP/hCMP, mozkové tumory, kraniotraumata</td>\n    </tr>\n    <tr>\n      <td><strong>Spastická paraparetičká (nůžkovitá)</strong></td>\n      <td>Bilaterální léze kortikospinální dráhy</td>\n      <td>Ztuhlá chůze, addukce stehen se třením kolen („nůžkování“), chůze po špičkách</td>\n      <td>DMO (diparetická forma), RS, cervikální myelopatie, hereditární spastická paraparéza (HSP)</td>\n    </tr>\n    <tr>\n      <td><strong>Mozečková ataxie</strong></td>\n      <td>Mozeček a mozečkové dráhy</td>\n      <td>Široká báze, nepravidelné kroky, vrávorání („opilecká chůze“); <strong>nezhoršuje se výrazně zavřením očí</strong></td>\n      <td>CMP v zadní jámě, alkoholová atrofie vermis, intoxikace (fenytoin), RS, SCA</td>\n    </tr>\n    <tr>\n      <td><strong>Senzorická ataxie (tabetická)</strong></td>\n      <td>Zadní provazce míšní nebo silná myelinizovaná vlákna PNS</td>\n      <td>Zraková kontrola země, vysoké zvedání nohou a prudký dopad na paty („dupotavá“ chůze); <strong>dramatické zhoršení ve tmě a při zavření očí (Romberg +++)</strong></td>\n      <td><strong>Funikulární myelóza (deficit vit. B₁₂)</strong>, <em>tabes dorsalis</em>, těžká senzorická polyneuropatie (CIDP, anti-Hu), Friedreichova ataxie</td>\n    </tr>\n    <tr>\n      <td><strong>Vestibulární ataxie</strong></td>\n      <td>Periferní labyrint nebo vestibulární dráhy</td>\n      <td>Tah a deviace konstantně ke straně léze (hvězdicovitá chůze se zavřenýma očima), rotační vertigo, nystagmus</td>\n      <td>Vestibulární neuronitida, Menièrova choroba, labyrintitida, schwannom n. VIII</td>\n    </tr>\n    <tr>\n      <td><strong>Hypokineticko-rigidní (parkinsonská)</strong></td>\n      <td>Nigrostriatální systém / bazální ganglia</td>\n      <td>Flekční držení trupu, startovací hezitace, <strong>šouravé krátké krůčky</strong>, chybějící synkinézy HKK, otáčení <em>en bloc</em>, <strong>festinace, freezing</strong></td>\n      <td>Parkinsonova nemoc, atypické parkinsonismy (MSA, PSP, CBD), polékový parkinsonismus</td>\n    </tr>\n    <tr>\n      <td><strong>Stepáž (peroneální / „čapí“)</strong></td>\n      <td>Dolní motoneuron pro dorzální flexory nohy (L5, n. peroneus)</td>\n      <td>Přepadávání špičky (<em>foot drop</em>), vysoké zvedání kolena při kroku, dopad na špičku</td>\n      <td>Léze n. peroneus communis, radikulopatie L5, polyneuropatie (CMT, diabetická), ALS</td>\n    </tr>\n    <tr>\n      <td><strong>Myopatická (kolébavá / „kachní“)</strong></td>\n      <td>Pelvifemorální svalstvo (<em>m. gluteus medius</em>)</td>\n      <td>Pokles pánve na nepodpořené straně (<strong>Trendelenburgův příznak</strong>), kolébání trupu, hyperlordóza, <strong>Gowersův příznak</strong></td>\n      <td>Svalové dystrofie (DMD, BMD, LGMD), polymyozitida, dermatomyozitida, SMA typ 3</td>\n    </tr>\n    <tr>\n      <td><strong>Frontální („apraxie chůze“ / magnetická)</strong></td>\n      <td>Frontální laloky a frontostriatální okruhy</td>\n      <td>Široká báze, kroky „přilepené k podlaze“ (<strong>magnetická chůze</strong>), vázne iniciace a otáčení, ale <strong>vleže pohybuje nohama normálně</strong></td>\n      <td><strong>Normotenzní hydrocefalus (NPH)</strong>, subkortikální vaskulární encefalopatie (<em>lower body parkinsonism</em>), frontální tumory</td>\n    </tr>\n    <tr>\n      <td><strong>Neurogenní klaudikace</strong></td>\n      <td>Komprese <em>cauda equina</em> v lumbálním kanálu</td>\n      <td>Bolest, parestezie a slabost DK při chůzi a <strong>stoji v extenzi</strong>, úleva v <strong>předklonu</strong> (<em>shopping cart sign</em>), hmatné pulzace na DK</td>\n      <td>Lumbální spinální stenóza</td>\n    </tr>\n    <tr>\n      <td><strong>Hyperkinetická & Funkční</strong></td>\n      <td>Bazální ganglia / bez organické léze (FND)</td>\n      <td>„Taneční“ chůze u chorey; bizarní kroucení u dystonie; u FND nekonzistentní kymácení bez pádů (<em>astasia-abasia</em>), zlepšení při odvedení pozornosti</td>\n      <td>Huntingtonova nemoc, tardivní dyskineze, generalizovaná dystonie, funkční neurologická porucha</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Diferenciální diagnostika, Terapie a Prevence pádů",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Neurogenní vs. Cévní (ischemické) klaudikace</h4>\n    <ul>\n      <li><strong>Neurogenní klaudikace (lumbální spinální stenóza):</strong> vznikají při chůzi i prostém stání v extenzi (např. při mytí nádobí), <strong>ustupují až po předklonu nebo posazení</strong> (rozšíření páteřního kanálu – <em>shopping cart sign</em>), jízda na kole je dobře tolerována, pulzace na DK jsou dobře hmatné.</li>\n      <li><strong>Cévní klaudikace (ICHDK):</strong> vznikají po konstantní vzdálenosti chůze (klaudikační interval), <strong>ustupují prostým zastavením ve stoji</strong> během 1–3 minut, oslabené až nehmatné pulzace na <em>a. dorsalis pedis</em> a <em>a. tibialis posterior</em>, trofické kožní změny.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Indikace vyšetření a Kauzální terapie</h4>\n    <ul>\n      <li><strong>Laboratoř:</strong> vitamin B₁₂, kyselina listová, homocystein, glykemie/HbA1c, TSH, CK, sérologie boreliózy a syfilis.</li>\n      <li><strong>Zobrazení a elektrofyziologie:</strong> MRI mozku (CMP, RS, NPH, atrofie mozečku), MRI páteře (cervikální myelopatie, lumbální stenóza), DaTscan (odlišení PN od vaskulárního/polékového parkinsonismu), EMG a EP (SEP/MEP), likvorový <em>tap test</em> u NPH.</li>\n      <li><strong>Terapie:</strong> rekanalizace u iCMP; dopaminergní terapie + fyzioterapie s vizuálními/akustickými <em>cues</em> u PN; substituce B₁₂ u funikulární myelózy; VP shunt u NPH; dekompresní laminektomie u těžké lumbální stenózy či cervikální myelopatie.</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Prevence pádů (CAVE!) a Posudková hlediska</h4>\n  <ul>\n    <li><strong>Prevence pádů:</strong> Pády jsou zásadní příčinou morbidity a mortality seniorů (fraktury krčku femuru, subdurální hematomy). Nutná je revize medikace (vysazení benzodiazepinů a zbytečných sedativ), korekce zraku, úprava domácího prostředí, nácvik chůze s kompenzačními pomůckami (hole, chodítko) a silově-balanční rehabilitace.</li>\n    <li><strong>Posudková medicína (vyhláška č. 277/2004 Sb.):</strong> Těžká paréza dolních končetin, výrazná ataxie nebo pokročilý parkinsonismus s freezingem a zpomalenými reakcemi podmiňují (úprava vozu na ruční ovládání) nebo vylučují zdravotní způsobilost k řízení motorových vozidel a k práci ve výškách či u točivých strojů.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K18-1",
          "title": "Klinická kazuistika – Diferenciální diagnostika poruchy chůze",
          "question": "67letý muž přichází pro 8 měsíců progredující nejistotu při chůzi a pády, zejména za šera a v noci cestou na toaletu. Při chůzi se dívá pod nohy, zvedá kolena výše a dopadá tvrdě na paty. Při Rombergově zkoušce stojí se spojenými chodidly a otevřenýma očima klidně, ale okamžitě po zavření očí se prudce zakymácí a padá dozadu. Na dolních končetinách má vyhaslé vibrační čití a polohocit prstců, vyhaslý reflex Achillovy šlachy a oboustranně pozitivní Babinského příznak.\n\nKlinický úkol: Určete typ poruchy stoje a chůze, anatomickou lokalizaci léze, nejpravděpodobnější etiologii a kauzální terapii.",
          "answer": "• Typ poruchy stoje a chůze: Senzorická (zadněprovazcová / tabetická) ataxie kombinovaná s pyramidovou lézí.\n• Anatomická lokalizace: Zadní provazce míšní (fasciculus gracilis – porucha propriocepce a vibrace) a postranní provazce míšní (kortikospinální dráha – Babinski+) + periferní nervy (vyhaslý RŠA).\n• Nejpravděpodobnější etiologie: Subakutní kombinovaná degenerace míchy (funikulární myelóza) při těžkém deficitu vitaminu B₁₂ (v dif. dg. neurosyfilis – tabes dorsalis, deficit mědi).\n• Diagnostický postup: Stanovení sérové hladiny vitaminu B₁₂, kyseliny metylmalonové (MMA), homocysteinu, krevního obrazu (makrocytární anémie), sérologie syfilis a MRI krční a hrudní míchy (obraz obráceného písmene V v zadních provazcích).\n• Kauzální terapie: Okamžitá parenterální substituce vitaminu B₁₂ (kyanokobalamin / hydroxokobalamin 1000 µg i.m. denně po 1–2 týdny, poté 1× týdně a následně udržovací dávka 1× měsíčně celoživotně) + rehabilitace rovnováhy a prevence pádů.",
          "keyPoints": [
            "Typ chůze: Senzorická (zadněprovazcová) ataxie – dramatické zhoršení po zavření očí (pozitivní Romberg).",
            "Lokalizace a etiologie: Léze zadních a postranních provazců míšních – funikulární myelóza při deficitu vitaminu B₁₂.",
            "Terapie: Parenterální substituce vitaminu B₁₂ i.m. a prevence pádů."
          ],
          "pearl": "Pozitivní Rombergův příznak (stabilní stoj s otevřenýma očima, pád ihned po zavření očí) svědčí pro senzorickou (zadněprovazcovou) nebo akutní vestibulární ataxii – u mozečkové ataxie pacient vrávorá již s otevřenýma očima!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K18-1",
        "front": "Jak odlišíte mozečkovou ataxii od senzorické (zadněprovazcové) ataxie při vyšetření stoje (Rombergův test)?",
        "back": "U senzorické ataxie pacient udržuje stoj s otevřenýma očima pomocí zraku, ale po zavření očí nastává prudké kymácení až pád (pozitivní Romberg). U mozečkové ataxie je stoj nejistý a o široké bázi již s otevřenýma očima a zavření očí jej výrazně nezmění.",
        "hint": "Vliv zrakové kontroly na stabilitu stoje."
      },
      {
        "id": "fc-K18-2",
        "front": "Jak odlišíte neurogenní klaudikace (lumbální spinální stenózu) od cévních klaudikací (ICHDK)?",
        "back": "Neurogenní klaudikace vznikají i při prostém stání v extenzi a ustupují až po předklonu nebo posazení (shopping cart sign), přičemž pulzace na DK jsou hmatné. Cévní klaudikace ustupují prostým zastavením ve stoji během 1–3 minut a pulzace na DK jsou oslabené až nehmatné.",
        "hint": "Úleva v předklonu vs. pouhé zastavení."
      },
      {
        "id": "fc-K18-3",
        "front": "Jak se projevuje frontální apraxie chůze (magnetická chůze) a u jakého léčitelného onemocnění je typická?",
        "back": "Chůze o široké bázi s krátkými kroky 'přilepenými k podlaze' a váznoucí iniciací i otáčením, přičemž vleže pacient pohybuje dolními končetinami zcela normálně. Je typická pro normotenzní hydrocefalus (NPH).",
        "hint": "Rozpor mezi chůzí ve stoji a pohyby DK vleže."
      },
      {
        "id": "fc-K18-4",
        "front": "Co je Trendelenburgův příznak a u jakého typu poruchy chůze se vyskytuje?",
        "back": "Pokles pánve na straně nepodpořené (švihové) dolní končetiny při stoji na jedné noze v důsledku slabosti abduktorů kyčle (m. gluteus medius) na stojné straně. Vede k myopatické kolébavé ('kachní') chůzi.",
        "hint": "Slabost pelvifemorálního svalstva."
      },
      {
        "id": "fc-K18-5",
        "front": "Jak se hodnotí test Timed Up and Go (TUG) a jaká hodnota indikuje vysoké riziko pádů?",
        "back": "Pacient vstane ze židle, ujde 3 metry, otočí se, vrátí se zpět a posadí se. Čas delší než 13,5 sekundy indikuje vysoké riziko pádů.",
        "hint": "Časový limit v sekundách."
      }
    ],
    "quiz": [
      {
        "id": "pq-K18-1",
        "question": "Pacient při chůzi vysoko zvedá pravé koleno a špička pravé nohy mu přepadává dolů (stepáž / peroneální chůze). Která struktura je poškozena?",
        "options": [
          "Mozečkový vermis",
          "Dolní motoneuron pro dorzální flexory nohy (kořen L5 nebo n. peroneus communis)",
          "Zadní provazce míšní v krční oblasti",
          "Nucleus subthalamicus"
        ],
        "correctIndex": 1,
        "explanation": "Oslabení dorzální flexe nohy (m. tibialis anterior) při lézi kořene L5 nebo n. peroneus communis způsobuje přepadávání špičky (foot drop), které pacient kompenzuje vysokým zvedáním kolena (stepáž)."
      },
      {
        "id": "pq-K18-2",
        "question": "Který klinický nález je typický pro progresivní supranukleární paralýzu (PSP) při vyšetření stoje a chůze?",
        "options": [
          "Časné pády dozadu (retropulze) bez obranné reakce a pozitivní pull test již v prvním roce onemocnění",
          "Cirkumdukční chůze po cévní mozkové příhodě",
          "Úleva bolestí dolních končetin při opření o nákupní vozík v předklonu",
          "Zlepšení stability po zavření očí"
        ],
        "correctIndex": 0,
        "explanation": "Časná posturální instabilita s pády dozadu (retropulzí) v prvním roce nemoci spolu se supranukleární obrnou pohledu dolů je charakteristickým znakem PSP."
      },
      {
        "id": "pq-K18-3",
        "question": "Které opatření je zásadní v rámci prevence pádů u starších pacientů s poruchou chůze?",
        "options": [
          "Preventivní nasazení benzodiazepinů na noc",
          "Revize medikace (vysazení benzodiazepinů a zbytečných sedativ), silově-balanční rehabilitace, korekce zraku a úprava domácího prostředí",
          "Trvalé upoutání pacienta na lůžko bez rehabilitace",
          "Vysazení všech antihypertenziv bez kontroly TK"
        ],
        "correctIndex": 1,
        "explanation": "Multifaktoriální prevence pádů zahrnuje revizi farmakoterapie (vysazení léků zvyšujících riziko pádů – zejména benzodiazepinů), cílenou fyzioterapii, korekci zraku, vhodné kompenzační pomůcky a bezpečné domácí prostředí."
      }
    ]
  }
];

// Příklad vložení do existujícího pole modulů v data.js:
// NEUROLOGY_DATA.modules.push(...NEW_NEUROLOGY_MODULES_18_22);