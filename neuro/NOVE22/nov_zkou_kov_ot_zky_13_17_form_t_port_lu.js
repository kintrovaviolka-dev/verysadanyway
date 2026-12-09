/**
 * Nové zkouškové otázky z neurologie (KNP9NE1L) – 2. dávka (od konce: otázky 17–13)
 * Struktura odpovídá poli `NEUROLOGY_DATA.modules` v souboru `data.js`.
 *
 * Použité odborné zdroje:
 * 1. Bednařík J., Ambler Z., Růžička E. et al. Klinická neurologie – část obecná a část speciální I, II. Praha: Triton.
 * 2. Růžička E. et al. Neurologie. Praha: Triton, 2019. ISBN 978-80-7553-681-5.
 * 3. Ambler Z. Základy neurologie. 7. vyd. Praha: Galén, 2011. ISBN 978-80-7262-707-3.
 * 4. Hort J., Rusina R. et al. Paměť a její poruchy / Demence a podobné poruchy. Praha: Maxdorf / Galén.
 * 5. Ressner P., Bártová P., Školoudík D. et al. Diagnostika a léčba demencí – doporučené postupy ČNS ČLS JEP.
 * 6. Brázdil M., Hadač J., Marusič P. et al. Farmakorezistentní epilepsie a epileptochirurgie / Doporučené postupy EpiStop a ČLS JEP.
 * 7. Fisher R. S. et al. Operational classification of seizure types by the International League Against Epilepsy (ILAE). Epilepsia 2017 & 2022.
 * 8. Trinka E. et al. A definition and classification of status epilepticus – Report of the ILAE Task Force. Epilepsia 2015.
 * 9. Transplantační zákon č. 285/2002 Sb. a Vyhláška č. 277/2004 Sb. o stanovení zdravotní způsobilosti k řízení motorových vozidel.
 */

const NEW_NEUROLOGY_MODULES_13_17 = [
  {
    "id": "k17-poruchy-reci-symbolickych-funkci-polykani",
    "number": 17,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q17",
    "title": "Poruchy řeči a symbolických funkcí, poruchy polykání – anamnéza, etiologie, dif. dg. postup",
    "shortDesc": "Korová řečová centra a lateralizace, vyšetření fatických funkcí, klasifikace afázií (Brocova, Wernickeova, globální, kondukční, transkortikální, anomická, PPA), odlišení afázie od dysartrie, dysfonie a mutismu, apraxie a agnozie (Gerstmannův sy, neglect sy) a neurogenní dysfagie (bulbární vs. pseudobulbární syndrom, FEES/VFSS, PEG).",
    "category": "hemisfery_vedomi_likvor",
    "badge": "Řeč, Symbolické funkce & Polykání",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q17",
        "title": "Poruchy řeči, symbolických funkcí a polykání",
        "text": "Funkční neuroanatomie dominantní a nedominantní hemisféry, systematické vyšetření fatických funkcí, klasifikace kortikálních afázií, diferenciální diagnostika dysartrie, dysfonie a mutismu, poruchy gnozie a praxie a diagnosticko-terapeutický postup u neurogenní dysfagie."
      },
      "sections": [
        {
          "title": "1. Neuroanatomie řeči, Anamnéza a Vyšetření fatických funkcí",
          "content": "<p><strong>Hemisferální lateralizace:</strong> U &gt; 95 % praváků a přibližně 70 % leváků jsou řečové a symbolické funkce lokalizovány v <strong>levé (dominantní) mozkové hemisféře</strong>. Nedominantní (obvykle pravá) hemisféra řídí emoční zabarvení a melodii řeči (<em>prozódii</em>) a zrakově-prostorovou pozornost.</p>\n<ul>\n  <li><strong>Brocovo motorické centrum řeči:</strong> <em>pars opercularis et triangularis gyri frontalis inferioris</em> (Brodmannovy areje 44, 45) – plánování a programování artikulované řeči.</li>\n  <li><strong>Wernickeovo senzorické centrum řeči:</strong> zadní část <em>gyrus temporalis superior</em> (Brodmannova area 22) – dekódování a porozumění mluvenému slovu.</li>\n  <li><strong>Fasciculus arcuatus:</strong> mohutný asociační svazek bílé hmoty propojující Wernickeovu a Brocovu oblast (nezbytný pro opakování slov a fonologickou kontrolu).</li>\n  <li><strong>Gyrus angularis a supramarginalis (dolní parietální lalůček):</strong> integrace čtení, psaní, počítání a sémantických pojmů.</li>\n</ul>\n\n<div class=\"highlight-box mt-2\">\n  <h4>Anamnéza a 6 kroků vyšetření řeči u lůžka</h4>\n  <p>V anamnéze zjišťujeme <strong>dominantní ruku</strong>, <strong>časový profil vzniku</strong> (náhlý iktální u iCMP/hCMP vs. subakutní u tumoru/encefalitidy vs. plíživě progresivní u primární progresivní afázie) a doprovodné příznaky (pravostranná hemiparéza, hemianopsie, poruchy polykání).</p>\n  <ol>\n    <li><strong>Spontánní řeč (fluence):</strong> plynulost, délka frází, úsilí, prozódie, přítomnost agramatismů, <em>fonematických (literálních) parafázií</em> (záměna hlásek: „stůl“ → „spůl“), <em>sémantických (verbálních) parafázií</em> („vidlička“ místo „lžíce“) či <em>neologismů</em>.</li>\n    <li><strong>Porozumění řeči:</strong> plnění jednoduchých i vícekrokových výzev („zavřete oči“, „ukažte na strop a pak na dveře“), odpovědi na otázky typu ano/ne (pozor na nechtěné neverbální nápovědy vyšetřujícího!).</li>\n    <li><strong>Opakování slov a vět:</strong> opakování jednoduchých slov i složitých větných konstrukcí („Žádné kdyby, a nebo ale“).</li>\n    <li><strong>Pojmenování (konfrontační nominace):</strong> pojmenování předkládaných předmětů a jejich částí (hodinky, ručička, řemínek, tužka).</li>\n    <li><strong>Čtení (alexie):</strong> čtení nahlas a porozumění psanému textu.</li>\n    <li><strong>Psaní (agrafie):</strong> spontánní psaní, opis a diktát.</li>\n  </ol>\n</div>"
        },
        {
          "title": "2. Klasifikace afázií a Diferenciální diagnostika poruch řeči",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Typ afázie</th>\n      <th>Anatomická léze</th>\n      <th>Fluence (plynulost)</th>\n      <th>Porozumění</th>\n      <th>Opakování</th>\n      <th>Typický klinický obraz</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Brocova (motorická / expresivní)</strong></td>\n      <td>Gyrus frontalis inferior (BA 44, 45)</td>\n      <td><strong>Nefluentní</strong> (namáhavá, agramatická)</td>\n      <td><strong>Zachováno</strong></td>\n      <td>Porušeno</td>\n      <td>Telegrafický styl řeči, frustrace a uvědomování si deficitu, často pravostranná hemiparéza</td>\n    </tr>\n    <tr>\n      <td><strong>Wernickeova (senzorická / perceptivní)</strong></td>\n      <td>Zadní gyrus temporalis superior (BA 22)</td>\n      <td><strong>Fluentní</strong> (logorea)</td>\n      <td><strong>Těžce porušeno</strong></td>\n      <td>Těžce porušeno</td>\n      <td>„Slovní salát“ (žargonová afázie), hojné parafázie a neologismy, <strong>anosognózie</strong> poruchy</td>\n    </tr>\n    <tr>\n      <td><strong>Globální afázie</strong></td>\n      <td>Rozsáhlá perisylvijská léze (uzávěr M1 ACM)</td>\n      <td><strong>Nefluentní</strong> (téměř mutismus)</td>\n      <td><strong>Těžce porušeno</strong></td>\n      <td>Těžce porušeno</td>\n      <td>Těžký výpadek produkce i porozumění řeči (max. stereotypní slabika), těžká hemiplegie</td>\n    </tr>\n    <tr>\n      <td><strong>Kondukční afázie</strong></td>\n      <td>Fasciculus arcuatus</td>\n      <td>Fluentní</td>\n      <td>Zachováno</td>\n      <td><strong>Izolovaně těžce porušeno</strong></td>\n      <td>Při snaze zopakovat slovo pacient opakovaně opravuje své fonematické parafázie (<em>conduit d'approche</em>)</td>\n    </tr>\n    <tr>\n      <td><strong>Transkortikální (motorická / senzorická)</strong></td>\n      <td>Asociační kortex kolem řečových center (vododělné infarkty)</td>\n      <td>Nefluentní (TMA) / Fluentní (TSA)</td>\n      <td>Zachováno (TMA) / Porušeno (TSA)</td>\n      <td><strong>ZACHOVÁNO (echolálie)</strong></td>\n      <td>Řečová centra i <em>fasciculus arcuatus</em> jsou intaktní, ale izolovaná od zbytku kůry</td>\n    </tr>\n    <tr>\n      <td><strong>Anomická (amnestická)</strong></td>\n      <td>Temporoparietální rozhraní / gyrus angularis</td>\n      <td>Fluentní</td>\n      <td>Zachováno</td>\n      <td>Zachováno</td>\n      <td>Vázne vybavování jmen předmětů (opisuje funkci: „to, čím se krájí chleba“)</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"anatomy-grid mt-3\">\n  <div class=\"grid-item\">\n    <h4>Dif. dg.: Afázie vs. Dysartrie vs. Dysfonie</h4>\n    <ul>\n      <li><strong>Afázie:</strong> korová porucha jazykového kódu a symbolických funkcí; postižena je řeč, čtení (alexie) i psaní (agrafie).</li>\n      <li><strong>Dysartrie:</strong> čistě motorická porucha artikulace svalů mluvidel (jazyk, rty, měkké patro, hltan). Jazyková stavba, porozumění, čtení i psaní jsou <strong>zcela intaktní</strong>! Subtypy: <em>bulbární</em> (setřelá, nosová), <em>pseudobulbární</em> (spastická, tlačená), <em>mozečková</em> (skandovaná, explozivní), <em>parkinsonská</em> (hypokinetická, tichá monotónní hypofonie).</li>\n      <li><strong>Dysfonie / Afonie:</strong> porucha tvorby hlasu v hrtanu (chrapot, šepot) při paréze <em>n. laryngeus recurrens</em> (n. X) nebo lokální ORL patologii.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Mutismus a Primární progresivní afázie</h4>\n    <ul>\n      <li><strong>Akinetický mutismus:</strong> pacient bdí a sleduje okolí očima, ale nemluví ani se nepohybuje (bilaterální léze frontomediálního kortexu, <em>gyrus cinguli</em>, thalamu).</li>\n      <li><strong>Elektivní (selektivní) mutismus:</strong> psychiatrická úzkostná porucha v dětství (dítě mluví doma, ale nemluví ve škole).</li>\n      <li><strong>Primární progresivní afázie (PPA):</strong> neurodegenerativní syndrom (spektrum FTLD nebo atypická AD), kdy izolovaná porucha řeči plíživě progreduje po dobu ≥ 2 let před rozvojem dalších kognitivních deficitů (varianty: sémantická, nefluentní/agramatická, logopenická).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Poruchy symbolických funkcí (Apraxie, Agnozie, Neglect syndrom)",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Apraxie (Poruchy naučených účelných pohybů)</h4>\n    <p>Neschopnost vykonat naučený účelný pohyb při <strong>zachované svalové síle, citlivosti, koordinaci a porozumění</strong>:</p>\n    <ul>\n      <li><strong>Ideomotorická apraxie:</strong> pacient má motorický plán, ale nedokáže provést pohyb či gesto na výzvu (např. salutování, ukázání jak se čistí zuby), spontánně jej však provede. Léze dominantního parietálního laloku nebo <em>corpus callosum</em>.</li>\n      <li><strong>Ideoatorní apraxie:</strong> ztráta samotného konceptu a logické sekvence kroků při manipulaci s předměty (např. vloží neotevřený čajový sáček do prázdného hrnku a pokouší se ho zapálit sirkou). Léze dominantní temporoparietální kůry.</li>\n      <li><strong>Konstrukční apraxie:</strong> neschopnost nakreslit či poskládat 2D/3D tvary (krychle, ciferník hodin).</li>\n      <li><strong>Oblékací apraxie (<em>dressing apraxia</em>):</strong> léze nedominantního (pravého) parietálního laloku.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Agnozie, Gerstmannův syndrom a Neglect</h4>\n    <ul>\n      <li><strong>Agnozie:</strong> neschopnost rozpoznat a interpretovat podněty při intaktních primárních smyslových orgánech: <em>zraková agnozie</em> (včetně <strong>prozopagnozie</strong> – nerozpoznání známých tváří při bilaterální lézi <em>gyrus fusiformis</em>; po hlase osobu ihned pozná!), <em>sluchová agnozie</em> (včetně čisté slovní hluchoty), <em>taktilní agnozie (astereognozie)</em>.</li>\n      <li><strong>Gerstmannův syndrom (léze dominantního gyrus angularis):</strong> tetráda: 1) <strong>akalkulie</strong>, 2) <strong>agrafie</strong>, 3) <strong>prstová agnozie</strong>, 4) <strong>pravolevá dezorientace</strong>.</li>\n      <li><strong>Hemispatioální neglect syndrom (opomíjení):</strong> léze <strong>nedominantního (pravého) parietálního laloku</strong> – pacient ignoruje levou polovinu prostoru i vlastního těla (jí jen z pravé poloviny talíře, oholí si jen pravou tvář, při kresbě hodin napíše všechna čísla vpravo). Často spojen s <strong>anosognózií</strong> (popírání vlastní parézy) a <strong>asomatognózií</strong>.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "4. Poruchy polykání (Neurogenní dysfagie) a Diagnosticko-terapeutický postup",
          "content": "<p><strong>Fyziologie polykání:</strong> Skládá se z <em>orální přípravné a propulzivní fáze</em> (volní – n. V, VII, XII), <em>faryngeální fáze</em> (reflexní, trvá &lt; 1 s, řízena polykacím centrem v prodloužené míše a n. IX, X, XII – uzavření velofaryngeálního uzávěru a hrtanové příklopky k ochraně dýchacích cest) a <em>ezofageální fáze</em>. Nejčastějšími příčinami neurogenní dysfagie jsou <strong>akutní CMP</strong> (kmenové i hemisférické), <strong>neurodegenerace</strong> (ALS, Parkinsonova nemoc, PSP, MSA, pokročilá demence) a <strong>nervosvalové choroby</strong> (Myasthenia gravis, polymyozitida, GBS).</p>\n\n<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Znak</th>\n      <th>Bulbární syndrom (periferní – 2. motoneuron)</th>\n      <th>Pseudobulbární syndrom (centrální – supranukleární)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Anatomická léze</strong></td>\n      <td>Motorická jádra n. IX, X, XII v prodloužené míše nebo jejich kořeny</td>\n      <td>Oboustranná léze <em>tractus corticonuclearis</em> (nad jádry v prodloužené míše)</td>\n    </tr>\n    <tr>\n      <td><strong>Trofika a hybnost jazyka</strong></td>\n      <td><strong>Atrofie a fascikulace jazyka</strong> („hemžení červů“), slabost jazyka</td>\n      <td>Jazyk je <strong>bez atrofií a bez fascikulací</strong>, ale spastický a málo pohyblivý</td>\n    </tr>\n    <tr>\n      <td><strong>Dávivý a maseterový reflex</strong></td>\n      <td><strong>Vyhaslý dávivý a patrový reflex</strong></td>\n      <td><strong>Zvýšený (hyperaktivní) dávivý i maseterový reflex</strong>, axiální reflexy (labiální)</td>\n    </tr>\n    <tr>\n      <td><strong>Řeč a afektivita</strong></td>\n      <td>Bulbární dysartrie (setřelá, nosová – nazolálie), dysfonie; afektivita normální</td>\n      <td>Spastická dysartrie; <strong>spastický pláč a smích</strong> (emoční inkontinence / pseudobulbární afekt)</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Diagnostika, Terapie a CAVE u neurogenní dysfagie</h4>\n  <ul>\n    <li><strong>Klinický a přístrojový postup:</strong> Každý pacient po CMP musí před podáním jakýchkoli tekutin či léků <em>per os</em> projít screeningem polykání (např. <strong>GUSS test</strong> – <em>Gugging Swallowing Screen</em>)! Objektivní vyšetření: <strong>FEES</strong> (flexibilní endoskopické vyšetření polykání – odhalí i <strong>tichou aspiraci</strong> bez kašlacího reflexu!) a <strong>VFSS</strong> (videofluoroskopie polykání). Zobrazování CNS: MRI/CT mozku a kmene, EMG a anti-AChR/MuSK protilátky při podezření na myastenii.</li>\n    <li><strong>Terapie a prevence aspirace:</strong> Spolupráce s klinickým logopedem, úprava konzistence stravy (kašovitá strava, zahušťování tekutin), polohování při jídle (sed s mírnou anteflexí hlavy – <em>chin tuck</em>). Při těžké dysfagii s rizikem aspirační bronchopneumonie zavedení <strong>nazogastrické sondy (NGS)</strong>, při očekávaném trvání &gt; 4 týdny založení <strong>perkutánní endoskopické gastrostomie (PEG)</strong>.</li>\n    <li><strong>Posudková hlediska & CAVE:</strong> Těžká globální afázie, hemispatioální neglect syndrom nebo zraková agnozie vylučují zdravotní způsobilost k řízení motorových vozidel (vyhláška č. 277/2004 Sb.) a vedou k omezení svéprávnosti či pracovního uplatnění.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K17-1",
          "title": "Klinická kazuistika – Porucha řeči a polykání po kmenovém iktu",
          "question": "63letý hypertonik byl přivezen pro náhle vzniklou závrať, chrapot, neschopnost polknout vlastní sliny a škytavku. Při vyšetření má pokleslé pravé měkké patro s deviací uvuly doleva, vyhaslý dávivý reflex vpravo, Hornerův syndrom vpravo, ataxii pravostranných končetin a výpadek čití bolesti a teploty na levé polovině těla. Pacient mluví tiše a chraptivě, ale jeho věty jsou gramaticky správné a plně rozumí všem pokynům.\n\nKlinický úkol: Odlište poruchu řeči od afázie, stanovte topickou a etiologickou diagnózu a uveďte zásadní opatření ohledně polykání před podáním léků per os.",
          "answer": "• Charakteristika poruchy řeči: Nejde o afázii (jazyková stavba, porozumění i kognice jsou plně zachovány), ale o kombinaci bulbární dysartrie a dysfonie v důsledku léze n. IX a n. X (nucleus ambiguus) vpravo.\n• Topická a etiologická diagnóza: Dorzolaterální medulární syndrom (Wallenbergův syndrom) vpravo na podkladě akutní ischemické CMP při okluzi pravé arteria vertebralis nebo PICA (arteria cerebelli inferior posterior).\n• Management dysfagie (CAVE!): Pacient má těžkou neurogenní bulbární dysfagii s vysokým rizikem aspirace. Je STRIKTNĚ ZAKÁZÁNO podat tekutiny, jídlo nebo tablety per os (včetně ASA) před provedením bedside screeningu polykání (GUSS) a objektivního vyšetření polykání (FEES)! Výživu a medikaci zajišťujeme parenterálně nebo nazogastrickou sondou (NGS) pod vedením klinického logopeda.",
          "keyPoints": [
            "Porucha řeči: Bulbární dysartrie a dysfonie (léze n. IX/X), nikoliv korová afázie.",
            "Diagnóza: Wallenbergův syndrom vpravo při okluzi a. vertebralis / PICA.",
            "Klíčové opatření: Zákaz podání tekutin a léků p.o. bez screeningu polykání (GUSS) a FEES pro vysoké riziko aspirační bronchopneumonie."
          ],
          "pearl": "U pacientů po akutní CMP (zejména kmenové) nikdy nepodávejte léky ani vodu ústy bez provedení testu polykání – tichá aspirace bez kašlacího reflexu je častou příčinou fatální aspirační pneumonie!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K17-1",
        "front": "Jak se liší Brocova a Wernickeova afázie z hlediska plynulosti řeči, porozumění a náhledu pacienta?",
        "back": "Brocova (motorická) afázie je nefluentní (telegrafický styl), porozumění je relativně zachováno a pacient si svou poruchu frustrovaně uvědomuje. Wernickeova (senzorická) afázie je fluentní (logorea, parafázie, slovní salát), porozumění je těžce porušeno a pacient má anosognózii své poruchy.",
        "hint": "Fluence, porozumění a uvědomění si deficitu."
      },
      {
        "id": "fc-K17-2",
        "front": "Jaká je anatomická příčina a klíčový klinický znak kondukční afázie?",
        "back": "Příčinou je léze asociačního svazku fasciculus arcuatus propojujícího Wernickeovu a Brocovu oblast. Klinicky je zachována fluence i porozumění, ale je izolovaně těžce porušeno opakování slov a vět.",
        "hint": "Spojení mezi zadním a předním řečovým centrem."
      },
      {
        "id": "fc-K17-3",
        "front": "Z jakých 4 příznaků se skládá Gerstmannův syndrom a kde je lokalizována léze?",
        "back": "1) Akalkulie, 2) agrafie, 3) prstová agnozie, 4) pravolevá dezorientace. Lokalizace léze: gyrus angularis dominantní (obvykle levé) parietální hemisféry.",
        "hint": "Dominantní dolní parietální lalůček."
      },
      {
        "id": "fc-K17-4",
        "front": "Co je hemispatioální neglect syndrom (syndrom opomíjení) a kde je lokalizována léze?",
        "back": "Neschopnost vnímat, reagovat a orientovat se na podněty z levé poloviny prostoru i vlastního těla (např. pacient jí jen z pravé poloviny talíře), často spojená s anosognózií parézy. Léze je v nedominantním (pravém) parietálním laloku.",
        "hint": "Nedominantní parietální kortex."
      },
      {
        "id": "fc-K17-5",
        "front": "Jak odlišíte bulbární syndrom od pseudobulbárního syndromu na jazyku a reflexech?",
        "back": "U bulbárního syndromu (léze 2. motoneuronu n. IX, X, XII) jsou přítomny atrofie a fascikulace jazyka a vyhaslý dávivý reflex. U pseudobulbárního syndromu (oboustranná supranukleární léze tr. corticonuclearis) jazyk nemá atrofie ani fascikulace, dávivý a maseterový reflex jsou zvýšené a je přítomen spastický pláč a smích.",
        "hint": "Trofika jazyka, dávivý reflex a emoční inkontinence."
      }
    ],
    "quiz": [
      {
        "id": "pq-K17-1",
        "question": "Pacient po cévní mozkové příhodě plynule mluví, bez potíží rozumí mluvené řeči, ale nedokáže zopakovat po lékaři ani jednoduchou větu a při snaze o opravu produkuje fonematické parafázie. O jaký typ afázie jde?",
        "options": [
          "Globální afázie",
          "Kondukční afázie (léze fasciculus arcuatus)",
          "Transkortikální motorická afázie",
          "Brocova afázie"
        ],
        "correctIndex": 1,
        "explanation": "Kondukční afázie vzniká přerušením fasciculus arcuatus – spontánní řeč je plynulá a porozumění je dobré, ale opakování slov a vět je selektivně těžce narušeno."
      },
      {
        "id": "pq-K17-2",
        "question": "Který nález spolehlivě odlišuje dysartrii od afázie?",
        "options": [
          "U dysartrie pacient nerozumí mluvenému slovu",
          "U dysartrie je zachována jazyková stavba, porozumění, čtení i psaní; porušena je pouze motorická artikulace svalů mluvidel",
          "Dysartrie je vždy spojena s pravostrannou hemianopsií",
          "U dysartrie pacient vymýšlí neologismy"
        ],
        "correctIndex": 1,
        "explanation": "Dysartrie je čistě motorická porucha artikulace (např. při lézi kmene, mozečku, bazálních ganglií či ALS); symbolický jazykový kód včetně písemného projevu zůstává intaktní."
      },
      {
        "id": "pq-K17-3",
        "question": "Které přístrojové vyšetření dokáže u pacienta s neurogenní dysfagií spolehlivě odhalit tzv. tichou aspiraci bez kašlacího reflexu?",
        "options": [
          "Elektroencefalografie (EEG)",
          "Flexibilní endoskopické vyšetření polykání (FEES) nebo videofluoroskopie polykání (VFSS)",
          "Transkraniální dopplerovská sonografie (TCD)",
          "Evokované potenciály (VEP)"
        ],
        "correctIndex": 1,
        "explanation": "FEES (endoskopické hodnocení faryngeální fáze polykání) a VFSS (dynamické rentgenové vyšetření polykacího aktu) jsou zlatým standardem pro průkaz penetrace a tiché aspirace do dýchacích cest."
      }
    ]
  },
  {
    "id": "k16-poruchy-pameti-kognitivnich-funkci-demence-priony",
    "number": 16,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q16",
    "title": "Poruchy paměti a kognitivních funkcí – anamnéza, etiologie, dif. dg., hlavní nosologické jednotky. Demence. Priony.",
    "shortDesc": "Kognitivní domény a klasifikace paměti, anamnéza a kognitivní testy (MMSE, MoCA, CDT), diferenciální diagnostika (MCI vs. demence, delirium, depresivní pseudodemence, TGA, reverzibilní příčiny), hlavní nosologické jednotky (Alzheimerova nemoc, vaskulární demence, DLB, FTD) a prionová onemocnění (CJD – klinika, MRI, EEG, RT-QuIC).",
    "category": "neurodegenerace",
    "badge": "Kognice, Demence & Priony",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q16",
        "title": "Poruchy paměti, kognitivních funkcí, demence a prionová onemocnění",
        "text": "Klasifikace paměťových systémů, algoritmus vyšetření kognitivních funkcí (MMSE, MoCA, biomarkery AT(N)), diferenciální diagnostika amnestických stavů a demencí (AD, VaD, DLB, FTD, reverzibilní příčiny) a klinicko-diagnostický obraz prionových chorob (Creutzfeldtova-Jakobova nemoc)."
      },
      "sections": [
        {
          "title": "1. Paměťové systémy, Kognitivní domény a Diagnostický postup",
          "content": "<p><strong>Klasifikace paměti a kognitivních domén:</strong> Mezi základní kognitivní domény patří <em>pozornost a exekutivní funkce</em>, <em>paměť</em>, <em>řeč</em>, <em>zrakově-prostorové funkce</em> a <em>sociální kognice</em>. Paměť dělíme na <strong>pracovní (krátkodobou)</strong> a <strong>dlouhodobou</strong> – deklarativní (explicitní: <em>epizodická</em> vázaná na hipokampus a Papezův okruh vs. <em>sémantická</em> vázaná na neokortex) a nedeklarativní (implicitní/procedurální – motorické dovednosti vázané na bazální ganglia a mozeček). Podle časového vztahu k inzultu rozlišujeme <strong>anterográdní amnézii</strong> (neschopnost vštípit si nové informace) a <strong>retrográdní amnézii</strong> (ztráta dřívějších vzpomínek, řídí se Ribotovým zákonem – nejstarší vzpomínky jsou nejodolnější).</p>\n\n<div class=\"anatomy-grid mt-2\">\n  <div class=\"grid-item\">\n    <h4>Anamnéza a Kognitivní testy</h4>\n    <ul>\n      <li><strong>Objektivní anamnéza od rodiny/pečovatele:</strong> naprosto klíčová, protože pacient má často <em>anosognózii</em> (své výpadky si neuvědomuje nebo je bagatelizuje).</li>\n      <li><strong>Časový průběh:</strong> plíživě progresivní (AD, FTD), schodovitý (multi-infarktová VaD), fluktuující (DLB, delirium), <strong>rychle progredující během týdnů až měsíců</strong> (prionová onemocnění – CJD, autoimunitní encefalitidy!).</li>\n      <li><strong>Soběstačnost:</strong> hodnocení instrumentálních (<em>iADL</em> – finance, léky, nákupy, řízení) a základních denních aktivit (<em>bADL</em> – hygiena, oblékání, stravování).</li>\n      <li><strong>Screeningové testy:</strong> <strong>MMSE</strong> (max. 30 b.; demence &lt; 24 b.), <strong>MoCA</strong> (citlivější na MCI a frontální/vaskulární dysfunkci; norma ≥ 26 b.), <strong>Test kreslení hodin (CDT)</strong>.</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Laboratoř, Zobrazování a Likvorové biomarkery</h4>\n    <ul>\n      <li><strong>Laboratorní vyloučení sekundárních/reverzibilních příčin:</strong> KO, ionty, glykemie, urea/kreatinin, jaterní testy, <strong>TSH/fT4</strong> (hypotyreóza), <strong>vitamin B₁₂ a folát</strong>, homocystein, sérologie syfilis/HIV.</li>\n      <li><strong>MRI mozku (metoda volby):</strong> posouzení atrofie hipokampů dle <strong>Scheltensovy škály MTA</strong> (AD), rozsahu vaskulárních změn bílé hmoty dle <strong>Fazekasovy škály</strong> (VaD), asymetrické frontotemporální atrofie (FTD) a vyloučení NPH, chronického subdurálního hematomu či tumoru.</li>\n      <li><strong>Funkční zobrazení a likvor:</strong> 18F-FDG PET (parietotemporální hypometabolismus u AD), amyloidový a tau PET; v likvoru <strong>AT(N) profil</strong> (pokles Aβ₁₋₄₂, vzestup p-tau a t-tau u AD; protein 14-3-3 a RT-QuIC u CJD).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "2. Diferenciální diagnostika poruch paměti (MCI vs. Demence, TGA, Reverzibilní stavy)",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Klinická jednotka</th>\n      <th>Klíčová charakteristika a odlišení</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Mírná kognitivní porucha (MCI) vs. Demence</strong></td>\n      <td>U <strong>MCI</strong> je objektivní pokles kognice (&gt; 1,5 SD), ale je <strong>plně zachována soběstačnost v běžných denních aktivitách (ADL)</strong>. Jakmile kognitivní deficit naruší samostatnou soběstačnost (iADL/bADL) při jasném vědomí, jde o <strong>demenci</strong>.</td>\n    </tr>\n    <tr>\n      <td><strong>Delirium</strong></td>\n      <td>Akutní nástup (hodiny/dny), výrazná fluktuace během dne, porucha pozornosti a bdělosti, narušený cyklus spánek–bdění, halucinace.</td>\n    </tr>\n    <tr>\n      <td><strong>Depresivní pseudodemence</strong></td>\n      <td>Pacient si na výpadky paměti nápadně stěžuje („nic nevím, všechno jsem zapomněl“), v testech chybí snaha o kompenzaci; kognice se plně upraví po léčbě deprese (SSRI).</td>\n    </tr>\n    <tr>\n      <td><strong>Tranzitorní globální amnézie (TGA)</strong></td>\n      <td>Náhlá izolovaná těžká anterográdní amnézie u jinak zdravého jedince (často po fyzickém či emočním stresu, chladné vodě), trvající <strong>&lt; 24 hodin</strong> (typicky 4–8 h). Pacient opakovaně klade tytéž otázky („Kde jsem? Jak jsem se sem dostal?“), osobní identita i motorika jsou zachovány. Plná spontánní úprava!</td>\n    </tr>\n    <tr>\n      <td><strong>Korsakovův amnestický syndrom</strong></td>\n      <td>Chronický následek neléčené Wernickeovy encefalopatie (deficit thiaminu B₁, atrofie <em>corpora mamillaria</em>): těžká anterográdní a retrográdní amnézie s <strong>konfabulacemi</strong>.</td>\n    </tr>\n    <tr>\n      <td><strong>Potenciálně reverzibilní demence (&lt; 5 %)</strong></td>\n      <td><strong>Normotenzní hydrocefalus (NPH)</strong> (Hakimova trias), chronický subdurální hematom (cSDH), hypotyreóza, deficit vitaminu B₁₂, poléková kognitivní porucha (anticholinergika, benzodiazepiny).</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "3. Hlavní nosologické jednotky demencí",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Alzheimerova nemoc (AD – 60–70 % demencí)</h4>\n    <ul>\n      <li><strong>Patofyziologie:</strong> extracelulární senilní plaky z <strong>β-amyloidu (Aβ₄₂)</strong> + intracelulární neurofibrilární klubka (NFT) z <strong>hyperfosforylovaného tau proteinu</strong> + zánik cholinergních neuronů <em>nucleus basalis Meynerti</em>. Genetika: časné familiární formy (<em>APP, PSEN1, PSEN2</em>; trizomie 21), rizikový faktor pozdní formy <strong>ApoE4</strong>.</li>\n      <li><strong>Klinika:</strong> plíživý začátek poruchou epizodické novopaměti → prostorová dezorientace → amnesticko-afázicko-aprakticko-agnostický syndrom → imobilita a inkontinence.</li>\n      <li><strong>Terapie:</strong> lehká až střední AD: <strong>inhibitory acetylcholinesterázy</strong> (<em>donepezil, rivastigmin, galantamin</em>); střední až těžká AD: NMDA antagonista <strong>memantin</strong>. Moderní anti-amyloidní monoklonální protilátky (<em>lecanemab, donanemab</em>) pro časná stadia (MCI/lehká AD) – nutný 3T MRI monitoring komplikací <strong>ARIA</strong> (edém/mikrohemoragie)!</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Vaskulární demence, DLB a Frontotemporální demence</h4>\n    <ul>\n      <li><strong>Vaskulární demence (VaD, 15–20 %):</strong> multi-infarktová (schodovitá progrese), subkortikální ischemická (<em>Binswangerova choroba</em> – dysexekutivní sy, apraxie chůze, pseudobulbární sy), strategické infarkty (talamus), hereditární <strong>CADASIL</strong> (mutace <em>NOTCH3</em>). Hachinského skóre ≥ 7. Základem je kontrola hypertenze, diabetu, statiny a antiagregace.</li>\n      <li><strong>Demence s Lewyho tělísky (DLB, 10–15 %):</strong> α-synukleinopatie; <strong>pravidlo 1 roku</strong> (demence vzniká před nebo do 1 roku od nástupu parkinsonismu). Triáda: 1) výrazně <strong>fluktuující kognice a bdělost</strong>, 2) <strong>formované zrakové halucinace</strong>, 3) spontánní parkinsonismus + porucha chování v REM spánku (RBD). <strong>CAVE: Fatální neuroleptická hypersenzitivita (zákaz haloperidolu!)</strong>; lékem 1. volby jsou AChEI!</li>\n      <li><strong>Frontotemporální lobární degenerace (FTLD/FTD):</strong> preseniální nástup (45–65 let). <em>Behaviorální varianta (bvFTD)</em>: časná sociální disinhibice, ztráta empatie, apatie, stereotypie a hyperoralita při dlouho zachované paměti; <em>Primární progresivní afázie (PPA)</em>. MRI: „knife-blade“ atrofie. AChEI jsou neúčinné a zhoršují neklid; podávají se SSRI/trazodon.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "4. Prionová onemocnění (Transmisivní spongiformní encefalopatie – TSE)",
          "content": "<div class=\"highlight-box\">\n  <h4>Patofyziologie, Formy a Diagnostika Creutzfeldtovy-Jakobovy nemoci (CJD)</h4>\n  <ul>\n    <li><strong>Patofyziologie:</strong> Konverze fyziologického buněčného prionového proteinu (<strong>PrP<sup>C</sup></strong>) na patologickou, konformačně změněnou a vůči proteázám rezistentní izoformu (<strong>PrP<sup>Sc</sup></strong>), která indukuje autokatalytické řetězové přeměny dalších molekul. V mozku vzniká <strong>spongiformní vakuolizace šedé hmoty</strong>, zánik neuronů a astroglióza <em>bez zánětlivé reakce</em>.</li>\n    <li><strong>Klasifikace prionóz:</strong>\n      <ul>\n        <li><strong>Sporadická CJD (sCJD, ~85 %):</strong> nejčastější forma, manifestace kolem 60–70 let.</li>\n        <li><strong>Genetická / familiární formy (10–15 %):</strong> autozomálně dominantní mutace genu <em>PRNP</em> na chromozomu 20 (familiární CJD, Gerstmannův-Sträusslerův-Scheinkerův syndrom s dominantní ataxií, fatální familiární insomnie – FFI).</li>\n        <li><strong>Získané (přenosné) formy (&lt; 1 %):</strong> iatrogenní CJD (kontaminované štěpy <em>dura mater</em>, kadaverózní růstový hormon, rohovkové transplantáty, neurochirurgické nástroje) a <strong>nová varianta CJD (vCJD)</strong> spojená s bovinní spongiformní encefalopatií (BSE – postihuje mladší jedince, dominují časné psychiatrické příznaky a bolestivé parestezie).</li>\n      </ul>\n    </li>\n    <li><strong>Klinický obraz sCJD:</strong> <strong>Rychle progredující demence</strong> (dramatický úbytek kognice během týdnů až několika měsíců!), <strong>myoklonus</strong> (typicky úlekový – <em>startle myoclonus</em> vyvolaný zvukem či dotykem), mozečková ataxie, zrakové poruchy až korová slepota (<em>Heidenhainova varianta</em>), pyramidové a extrapyramidové příznaky → akinetický mutismus a exitus obvykle do <strong>6–12 měsíců</strong>.</li>\n    <li><strong>Zlaté diagnostické nálezy u CJD:</strong>\n      <ul>\n        <li><strong>MRI mozku (sekvence DWI a FLAIR):</strong> difuzní restrikce a hyperintenzita mozkové kůry (tzv. <strong>cortical ribboning</strong>) a bazálních ganglií (<em>nucleus caudatus</em>, <em>putamen</em>; u vCJD typický <em>pulvinar sign / hockey stick sign</em>).</li>\n        <li><strong>EEG:</strong> periodické generalizované bifázické či trifázické ostré komplexy (<strong>PSWC</strong>) o frekvenci 1–2 Hz.</li>\n        <li><strong>Likvor:</strong> vysoce senzitivní a specifický test <strong>RT-QuIC</strong> (<em>Real-Time Quaking-Induced Conversion</em> – přímý průkaz prionové agregační aktivity), pozitivita <strong>proteinu 14-3-3</strong> a extrémně vysoký celkový tau protein.</li>\n      </ul>\n    </li>\n    <li><strong>Terapie a Posudková hlediska:</strong> Kauzální léčba neexistuje, terapie je paliativní a symptomatická (klonazepam na myoklonus), nutná přísná antiepidemická opatření při manipulaci s tkáněmi a likvorem. U všech pacientů s demencí platí <strong>zákaz řízení motorových vozidel</strong> (vyhláška č. 277/2004 Sb., hlášení dle § 89a zákona č. 361/2000 Sb.) a nutnost posouzení svéprávnosti.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K16-1",
          "title": "Klinická kazuistika – Rychle progredující demence (CJD)",
          "question": "64letý muž bez významného předchorobí je přivezen rodinou pro 6 týdnů rychle postupující zmatenost, ztrátu paměti, nejistotu při chůzi a záškuby horních končetin, které se objevují zejména při náhlém zvuku (např. zaklepání na dveře). Při vyšetření je dezorientovaný, má těžkou mozečkovou ataxii a úlekový myoklonus. Základní biochemie i zánětlivé parametry jsou v normě.\n\nKlinický úkol: Vyslovte suspektní diagnózu, popište klíčové paraklinické nálezy na MRI, EEG a v likvoru a uveďte terapeutický a hygienický postup.",
          "answer": "• Suspektní diagnóza: Sporadická Creutzfeldtova-Jakobova nemoc (sCJD) – prionová encefalopatie (rychle progredující demence během týdnů spojená s mozečkovou ataxií a úlekovým startle myoklonem).\n• MRI mozku (DWI a FLAIR): Charakteristická hyperintenzita a restrikce difuze v mozkové kůře (tzv. cortical ribboning) a ve striatu (caput nuclei caudati a putamen).\n• EEG: Periodické generalizované bifázické až trifázické ostré komplexy (PSWC) s frekvencí 1–2 Hz.\n• Likvor: Pozitivní test RT-QuIC (přímý průkaz agregační aktivity patologického prionového proteinu PrPSc), pozitivní protein 14-3-3 a výrazně zvýšený celkový tau protein.\n• Postup a opatření: Onemocnění je fatální bez kauzální terapie – zajišťujeme paliativní a ošetřovatelskou péči, symptomaticky podáváme klonazepam na myoklonus, hlásíme onemocnění jako povinně hlášenou infekci a dodržujeme přísné dekontaminační protokoly při odběru likvoru a manipulaci s biologickým materiálem.",
          "keyPoints": [
            "Diagnóza: Sporadická Creutzfeldtova-Jakobova nemoc (sCJD) – rychle progredující demence + úlekový myoklonus + ataxie.",
            "MRI: Cortical ribboning a hyperintenzita striata na DWI/FLAIR.",
            "EEG a likvor: Periodické komplexy (PSWC) 1–2 Hz na EEG; pozitivita RT-QuIC a proteinu 14-3-3 v likvoru."
          ],
          "pearl": "Při jakékoli rychle progredující demenci (rozvoj během týdnů až měsíců) vždy myslete nejen na Creutzfeldtovu-Jakobovu nemoc, ale i na léčitelné autoimunitní encefalitidy (anti-NMDAR, anti-LGI1), které musíte vyloučit vyšetřením autoprotilátek v séru a likvoru!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K16-1",
        "front": "Jaký je hlavní rozdíl mezi mírnou kognitivní poruchou (MCI) a syndromem demence?",
        "back": "U MCI je objektivně prokázán kognitivní pokles v testech (> 1,5 SD), ale je plně zachována soběstačnost v běžných denních aktivitách (ADL). Jakmile kognitivní deficit naruší samostatnou soběstačnost (iADL/bADL) při jasném vědomí, jedná se o demenci.",
        "hint": "Dopad na soběstačnost v běžném životě (ADL)."
      },
      {
        "id": "fc-K16-2",
        "front": "Co je tranzitorní globální amnézie (TGA) a jak se klinicky projevuje?",
        "back": "Náhlá izolovaná těžká anterográdní amnézie u jinak zdravého jedince trvající méně než 24 hodin (obvykle 4–8 h). Pacient opakovaně klade tytéž otázky ('Kde jsem? Co tu dělám?'), má zachovanou osobní identitu i motoriku a stav se spontánně plně upraví.",
        "hint": "Přechodná izolovaná anterográdní amnézie do 24 hodin."
      },
      {
        "id": "fc-K16-3",
        "front": "Jak se liší léčba kognitivního deficitu u Alzheimerovy nemoci, Demence s Lewyho tělísky (DLB) a Frontotemporální demence (FTD)?",
        "back": "U AD i DLB jsou lékem 1. volby inhibitory acetylcholinesterázy (donepezil, rivastigmin; u AD v pokročilé fázi i memantin) – u DLB navíc tlumí zrakové halucinace. U FTD jsou AChEI neúčinné a zhoršují neklid; na behaviorální projevy se podávají SSRI nebo trazodon.",
        "hint": "AChEI u AD a DLB vs. neúčinnost u FTD."
      },
      {
        "id": "fc-K16-4",
        "front": "Jaká je molekulární podstata prionových onemocnění a jaké 3 diagnostické nálezy potvrzují Creutzfeldtovu-Jakobovu nemoc (CJD)?",
        "back": "Konverze fyziologického prionového proteinu PrPC na patologickou izoformu PrPSc. Diagnózu CJD potvrzují: 1) MRI DWI/FLAIR (cortical ribboning a hyperintenzita striata), 2) EEG (periodické ostré komplexy PSWC 1–2 Hz), 3) likvor (pozitivní test RT-QuIC a protein 14-3-3).",
        "hint": "PrPC -> PrPSc; MRI, EEG a likvor (RT-QuIC)."
      },
      {
        "id": "fc-K16-5",
        "front": "Proč jsou u pacientů s Demencí s Lewyho tělísky (DLB) přísně kontraindikována klasická neuroleptika (např. haloperidol)?",
        "back": "Vyvolávají těžkou, často fatální neuroleptickou hypersenzitivitu s ireverzibilní rigiditou, stuporem, autonomním selháním a obrazem maligního neuroleptického syndromu.",
        "hint": "Fatální neuroleptická přecitlivělost u synukleinopatie."
      }
    ],
    "quiz": [
      {
        "id": "pq-K16-1",
        "question": "Který nález na MRI mozku je nejcharakterističtější pro sporadickou Creutzfeldtovu-Jakobovu nemoc (sCJD)?",
        "options": [
          "Izolovaná symetrická atrofie hipokampů",
          "Hyperintenzita mozkové kůry (tzv. cortical ribboning) a bazálních ganglií (ncl. caudatus, putamen) v sekvencích DWI a FLAIR",
          "Mnohočetné periventrikulární plaky orientované kolmo na komory (Dawsonovy prsty)",
          "Oboustranný chronický subdurální hematom"
        ],
        "correctIndex": 1,
        "explanation": "Sekvence DWI a FLAIR na MRI mozku odhalují u CJD typické pásovité zvýšení signálu v mozkové kůře (cortical ribboning) a ve striatu (nucleus caudatus a putamen)."
      },
      {
        "id": "pq-K16-2",
        "question": "Která z následujících příčin poruchy paměti a kognice patří mezi potenciálně reverzibilní (kauzálně léčitelné) demence?",
        "options": [
          "Sporadická Creutzfeldtova-Jakobova nemoc",
          "Normotenzní hydrocefalus (NPH), hypotyreóza a deficit vitaminu B12",
          "Pokročilá Alzheimerova nemoc",
          "Behaviorální varianta frontotemporální demence"
        ],
        "correctIndex": 1,
        "explanation": "Normotenzní hydrocefalus (VP shunt), chronický subdurální hematom, hypotyreóza a deficit vitaminu B12 jsou klasickými příčinami potenciálně reverzibilních demencí, které musíme vždy vyloučit."
      },
      {
        "id": "pq-K16-3",
        "question": "Které vyšetření likvoru má nejvyšší specificitu pro přímý průkaz prionové patologie u Creutzfeldtovy-Jakobovy nemoci?",
        "options": [
          "Izoelektrická fokusace oligoklonálních IgG pásů",
          "RT-QuIC (Real-Time Quaking-Induced Conversion)",
          "Stanovení laktátu a glukózy",
          "Gramovo barvení likvoru"
        ],
        "correctIndex": 1,
        "explanation": "Test RT-QuIC detekuje přímo schopnost patologického prionového proteinu PrPSc indukovat agregaci rekombinantního PrP in vitro a dosahuje specificity téměř 99–100 %."
      }
    ]
  },
  {
    "id": "k15-porucha-vedomi-delirium-mozkova-smrt",
    "number": 15,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q15",
    "title": "Porucha vědomí – kvantitativní a kvalitativní, anamnéza, škála, etiologie, dif. dg., návrh diagnostického postupu. Delirium. Mozková smrt.",
    "shortDesc": "Fyziologie vědomí (ARAS a mozková kůra), kvantitativní poruchy (somnolence, sopor, kóma), Glasgow Coma Scale (GCS) a FOUR score, kvalitativní poruchy a delirium (hyper-/hypoaktivní, delirium tremens, CAM-ICU), dif. dg. (locked-in syndrom, apalický syndrom, synkopa), vyšetřovací postup u pacienta v kómatu a diagnostika mozkové smrti (Transplantační zákon č. 285/2002 Sb.).",
    "category": "hemisfery_vedomi_likvor",
    "badge": "Poruchy vědomí, Delirium & Smrt mozku",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q15",
        "title": "Poruchy vědomí, delirium a stanovení mozkové smrti",
        "text": "Kvantitativní a kvalitativní poruchy vědomí, hodnocení pomocí Glasgow Coma Scale (GCS) a FOUR score, etiologie a diagnostický algoritmus u pacienta v bezvědomí, odlišení locked-in a apalického syndromu, komplexní management deliria a legislativní i klinický protokol stanovení mozkové smrti."
      },
      "sections": [
        {
          "title": "1. Fyziologie vědomí, Kvantitativní poruchy a Škály (GCS, FOUR)",
          "content": "<p><strong>Dvě složky vědomí:</strong> 1) <strong>Bdělost (vigilita)</strong> – udržována ascendentním retikulárním aktivačním systémem (<strong>ARAS</strong>) v mozkovém kmeni a nespecifickými jádry thalamu; 2) <strong>Obsah vědomí (lucidita)</strong> – kognitivní, afektivní a exekutivní funkce integrované v mozkové kůře obou hemisfér. Kvantitativní bezvědomí (kóma) vzniká buď přímou lézí kmenového ARAS, nebo difuzním/oboustranným postižením obou mozkových hemisfér.</p>\n<ul>\n  <li><strong>Somnolence:</strong> patologická spavost; pacient je probuditelný oslovením či lehkým dotykem, po probuzení adekvátně komunikuje, ale bez stimulace znovu usíná.</li>\n  <li><strong>Sopor:</strong> hlubší porucha bdělosti; pacienta lze probudit pouze silným bolestivým podnětem, reakce jsou krátké, necílené či obranné, slovní kontakt chybí.</li>\n  <li><strong>Kóma:</strong> neprobuditelné bezvědomí ani na maximální bolestivý podnět (lehké, střední, hluboké atonické areflexní kóma).</li>\n</ul>\n\n<div class=\"anatomy-grid mt-2\">\n  <div class=\"grid-item\">\n    <h4>Glasgow Coma Scale (GCS, 3–15 bodů)</h4>\n    <ul>\n      <li><strong>Otevírání očí (E):</strong> 4 spontánní, 3 na oslovení, 2 na bolest, 1 žádné.</li>\n      <li><strong>Slovní odpověď (V):</strong> 5 orientovaná, 4 zmatená/dezorientovaná, 3 nepřiléhavá slova, 2 nesrozumitelné zvuky (steny), 1 žádná.</li>\n      <li><strong>Motorická odpověď (M):</strong> 6 vyhoví výzvě, 5 cílená lokalizace bolesti, 4 úniková flexe, 3 <strong>dekortikační flexe</strong> (léze nad ncl. ruber), 2 <strong>decerebrační extenze</strong> (léze v mezencefalu/pontu), 1 žádná (atonie).</li>\n      <li><strong>Klinické hranice:</strong> GCS 15 = plné vědomí; <strong>GCS ≤ 8 = definice kómatu a indikace k orotracheální intubaci!</strong></li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>FOUR score & Dif. dg. zvláštních stavů</h4>\n    <ul>\n      <li><strong>FOUR score (0–16 b.):</strong> hodnotí 4 domény po 0–4 bodech (oční odpověď, motorika, <strong>kmenové reflexy</strong>, dýchání) – na rozdíl od GCS je spolehlivě použitelné i u intubovaných pacientů!</li>\n      <li><strong>Locked-in syndrom (syndrom uzamčení):</strong> léze ventrálního pontu (trombóza <em>a. basilaris</em>). Pacient je <strong>plně při vědomí a lucidní</strong>, ale kompletně kvadruplegický s anartrií; komunikuje pouze <strong>vertikálními pohyby očí a mrkáním</strong>!</li>\n      <li><strong>Vegetativní stav (apalický syndrom / UWS):</strong> zachován cyklus spánek–bdění a otevřené oči (funkční kmen), ale úplná ztráta vědomí sebe sama a kontaktu s okolím (difuzní nekróza kůry po anoxii).</li>\n      <li><strong>Synkopa:</strong> krátkodobá přechodná ztráta vědomí z globální mozkové hypoperfuze s rychlým spontánním zotavením.</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "2. Kvalitativní poruchy vědomí a Delirium",
          "content": "<p>Mezi kvalitativní poruchy vědomí (narušení obsahu a integrace vědomí při zachované či kolísající bdělosti) patří <strong>obnubilace</strong> (mrákotný stav – náhlý začátek i konec, automatismy, následná amnézie; např. po epileptickém záchvatu či hypoglykemii), <strong>amence</strong> (zmatenost) a <strong>delirium</strong>.</p>\n<div class=\"highlight-box mt-2\">\n  <h4>Delirium – Etiologie, Formy, Diagnostika (CAM-ICU) a Terapie</h4>\n  <ul>\n    <li><strong>Definice a formy:</strong> Akutně vzniklý a <strong>výrazně fluktuující</strong> syndrom poruchy pozornosti, vědomí a kognitivních funkcí s narušením cirkadiánního cyklu spánek–bdění a iluzemi či halucinacemi. Rozlišujeme formu <em>hyperaktivní</em> (neklid, agitovanost, agresivita), <em>hypoaktivní</em> (útlum, apatie, ospalost – často přehlédnuto a spojeno s horší prognózou!) a <em>smíšenou</em>.</li>\n    <li><strong>Etiologie (multifaktoriální):</strong> infekce (uroinfekce, pneumonie, sepse), metabolické a iontové rozvraty (hyponatrémie, hypoglykemie, urémie, jaterní selhání), hypoxie, akutní CMP, bolest, retence moči, léky (anticholinergika, benzodiazepiny, opioidy), odnětí návykových látek (<strong>delirium tremens</strong> při alkoholismu – třes, vegetativní bouře, zrakové mikrohalucinace/zoopsie).</li>\n    <li><strong>Diagnostika a léčba:</strong> Validovaný screeningový nástroj <strong>CAM / CAM-ICU</strong> (akutní začátek a fluktuace + nepozornost + dezorganizované myšlení nebo změna úrovně vědomí). <strong>Základem terapie je kauzální léčba vyvolávající příčiny</strong> (ATB u infekce, rehydratace, korekce iontů, vysazení delirogenních léků) + nefarmakologická orientace (klidné prostředí, brýle, naslouchátko). Při nebezpečné agitovanosti nízké dávky antipsychotik: haloperidol (<strong>CAVE: zakázán u Parkinsonovy nemoci a DLB, kde podáváme tiaprid nebo quetiapin!</strong>). U <em>delirium tremens</em> je lékem volby <strong>klomethiazol (Heminevrin)</strong> nebo diazepam i.v. + <strong>thiamin i.v.</strong></li>\n  </ul>\n</div>"
        },
        {
          "title": "3. Etiologie kómatu a Algoritmus vyšetření pacienta v bezvědomí",
          "content": "<p><strong>Etiologie bezvědomí:</strong> 1) <em>Supratentoriální strukturální léze</em> (masivní iCMP/hCMP, epidurální/subdurální hematom, tumor, absces – působí kóma tlakem na diencefalon a uncinální herniací); 2) <em>Infratentoriální strukturální léze</em> (trombóza <em>a. basilaris</em>, pontinní či mozečkové krvácení, kmenová kontuze); 3) <em>Difuzní toxicko-metabolické a infekční příčiny</em> (hypoglykemie, DKA, urémie, jaterní kóma, hypotermie/hypertermie, intoxikace opioidy/benzodiazepiny/CO, meningitida/encefalitida, nekonvulzivní status epilepticus).</p>\n<ol>\n  <li><strong>Zajištění ABCDE + Statim glykemie:</strong> zajištění dýchacích cest (intubace při GCS ≤ 8), oxygenace, krevní tlak, okamžité změření glykemie glukometrem (u malnutričních pacientů podat <strong>thiamin 200–500 mg i.v. PŘED glukózou</strong>!).</li>\n  <li><strong>Anamnéza od svědků / RZP:</strong> okolnosti nálezu, lékovky, úraz hlavy, diabetes, abúzus, prodělané křeče.</li>\n  <li><strong>Cílené neurologické vyšetření v bezvědomí:</strong>\n    <ul>\n      <li><strong>Zornice:</strong> <em>jednostranná mydriáza bez fotoreakce</em> = komprese n. III při uncinální herniaci; <em>špendlíkovité zornice (pinpoint)</em> = pontinní krvácení nebo intoxikace opioidy (antidotum naloxon!); <em>oboustranná mydriáza</em> = těžká anoxie, atropin, smrt mozku.</li>\n      <li><strong>Kmenové reflexy a pohyby očí:</strong> korneální reflex, okulocefalický reflex (fenomén panenčích očí – provádět až po vyloučení traumatu C-páteře!), okulovestibulární kalorický test.</li>\n      <li><strong>Typ dýchání:</strong> Cheyneovo-Stokesovo (diencefalon/hemisféry), centrální neurogenní hyperventilace (mezencefalon), apneustické (pons), ataktické Biotovo dýchání (prodloužená mícha – předzvěst zástavy dechu!).</li>\n      <li><strong>Motorika a meningeální jevy:</strong> stranová asymetrie (hemiparéza), dekortikační vs. decerebrační rigidita, opozice šíje.</li>\n    </ul>\n  </li>\n  <li><strong>Pomocná vyšetření:</strong> statimové <strong>CT mozku + CTA</strong> (vyloučení krvácení, herniace a okluze <em>a. basilaris</em>), laboratoř (ABR, ionty, glykemie, urea, kreatinin, amoniak, jaterní testy, CRP/PCT, toxikologie, karboxyhemoglobin), <strong>statimové EEG</strong> (k vyloučení nekonvulzivního status epilepticus!) a lumbální punkce (až po vyloučení expanze na CT).</li>\n</ol>"
        },
        {
          "title": "4. Stanovení mozkové smrti (Transplantační zákon č. 285/2002 Sb.)",
          "content": "<div class=\"highlight-box\">\n  <h4>Klinický a legislativní protokol smrti mozku v ČR</h4>\n  <p><strong>Definice:</strong> Mozková smrt je <strong>ireverzibilní ztráta všech funkcí celého mozku včetně mozkového kmene</strong> a je ekvivalentem biologické smrti jedince.</p>\n  <ol>\n    <li><strong>Vstupní podmínky (musí být splněny všechny):</strong> prokázaná ireverzibilní strukturální příčina poškození mozku; vyloučení vlivu sedativ, analgetik a myorelaxancií (TOF 4/4, dostatečný odstup či toxikologický screening); vyloučení hypotermie (centrální teplota <strong>≥ 35–36 °C</strong>), těžké hypotenze a těžkého metabolického či endokrinního rozvratu.</li>\n    <li><strong>Klinické potvrzení kmenové areflexie (2 nezávislí atestovaní lékaři):</strong> hluboké nereaktivní kóma (GCS 3) a úplné vyhasnutí všech 5 kmenových reflexů: 1) <em>fotoreakce</em>, 2) <em>korneální reflex</em>, 3) <em>okulocefalický reflex</em>, 4) <em>okulovestibulární (kalorický) reflex</em>, 5) <em>faryngeální a tracheální (kašlací) reflex</em> + absence reakce na bolest v oblasti n. V.</li>\n    <li><strong>Apnoický test:</strong> po preoxygenaci 100% O₂ odpojení od ventilátoru s insuflací O₂ do kanyly (6 l/min); pozitivní (potvrzující smrt) při úplné absenci spontánního nádechu po vzestupu <strong>pCO₂ ≥ 8,0 kPa (60 mmHg)</strong> a poklesu pH ≤ 7,25.</li>\n    <li><strong>Obligátní konfirmační instrumentální vyšetření zástavy mozkové perfuze:</strong> <strong>CT angiografie (CTA)</strong>, digitální subtrakční panangiografie 4 tepen (DSA), transkraniální dopplerovská sonografie (TCD – oscilující tok) nebo perfuzní scintigrafie mozku (⁹⁹ᵐTc-HMPAO SPECT – „prázdná kalva“).</li>\n  </ol>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K15-1",
          "title": "Klinická kazuistika – Locked-in syndrom vs. Kóma",
          "question": "59letý hypertonik byl přijat na neuroJIP po trombóze arteria basilaris. Při vizitě leží nehybně na lůžku, nereaguje na oslovení pohybem končetin ani slovem a působí dojmem hlubokého kómatu. Lékař jej však vyzve, aby se podíval vzhůru a dvakrát mrkl – pacient výzvě přesně a opakovaně vyhoví.\n\nKlinický úkol: Stanovte přesnou diagnózu tohoto stavu, anatomickou lokalizaci léze a vysvětlete, proč jsou vertikální pohyby očí a mrkání zachovány.",
          "answer": "• Diagnóza: Locked-in syndrom (syndrom uzamčení / pseudokóma) – pacient NENÍ v kómatu, ale je plně při vědomí a lucidní!\n• Anatomická lokalizace léze: Ventrální část pontu (baze pontu) při okluzi arteria basilaris, která přeruší descendentní kortikospinální dráhy (kvadruplegie) i kortikonukleární dráhy pro dolní hlavové nervy (anartrie a obrna horizontálního pohledu).\n• Vysvětlení zachování vertikálního pohledu a vědomí: Tegmentum pontu obsahující ascendentní retikulární aktivační systém (ARAS) zůstává ušetřeno (proto je plně zachováno vědomí) a centra pro vertikální pohled (rostrální intersticiální jádro MLF) i jádra n. III (inervace zvedání víček a vertikálních pohybů bulbů) leží kraniálněji v mezencefalu nad úrovní léze.\n• Komunikace a péče: Okamžité zavedení komunikačního systému pomocí mrkání a vertikálního pohledu (abecední tabulky, Eye-Tracker), plná informovanost pacienta u lůžka (nikdy nemluvit před pacientem o jeho stavu jako o beznadějném!).",
          "keyPoints": [
            "Diagnóza: Locked-in syndrom (pacient je plně při vědomí, nikoliv v kómatu!).",
            "Lokalizace: Ventrální část pontu při trombóze a. basilaris; ARAS v tegmentu a mezencefalická centra pro vertikální pohled a mrkání jsou ušetřena.",
            "Zásada u lůžka: U každého zdánlivě komatózního pacienta po kmenové příhodě vždy vyzkoušejte výzvu k mrknutí a pohledu vzhůru!"
          ],
          "pearl": "U každého pacienta v zdánlivém bezvědomí po příhodě v zadní jámě lební vždy vyzkoušejte příkaz 'mrkněte a podívejte se nahoru', abyste nepřehlédli Locked-in syndrom!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K15-1",
        "front": "Jak se vypočítá Glasgow Coma Scale (GCS) a jaká hodnota definuje kóma s nutností intubace?",
        "back": "GCS = E (otevírání očí 1–4) + V (slovní odpověď 1–5) + M (motorická odpověď 1–6), rozmezí 3–15 bodů. Skóre GCS ≤ 8 bodů definuje kóma a je indikací k okamžité orotracheální intubaci.",
        "hint": "Tři složky GCS a hranice 8 bodů."
      },
      {
        "id": "fc-K15-2",
        "front": "Jak se liší dekortikační a decerebrační postura při motorické odpovědi na bolest u pacienta v kómatu?",
        "back": "Dekortikační rigidita (GCS M3) = patologická flexe horních končetin a extenze dolních končetin (léze mozkových hemisfér / diencefala nad nucleus ruber). Decerebrační rigidita (GCS M2) = patologická extenze, addukce a vnitřní rotace horních i dolních končetin (hlubší a závažnější léze v mezencefalu či pontu).",
        "hint": "Flexe HKK vs. extenze všech končetin."
      },
      {
        "id": "fc-K15-3",
        "front": "Jaký je rozdíl mezi Locked-in syndromem a apalickým syndromem (vegetativním stavem)?",
        "back": "U Locked-in syndromu (léze ventrálního pontu) je pacient plně při vědomí, ale kvadruplegický s anartrií a komunikuje vertikálními pohyby očí a mrkáním. U apalického syndromu (difuzní nekróza kůry) má pacient otevřené oči a cyklus spánek–bdění, ale zcela chybí obsah vědomí a kontakt s okolím.",
        "hint": "Zachované vědomí vs. zachovaná vigilita bez obsahu vědomí."
      },
      {
        "id": "fc-K15-4",
        "front": "Jaké léky jsou lékem volby u delirium tremens a jakým antipsychotikům se musíme vyhnout u deliria při Parkinsonově nemoci či DLB?",
        "back": "U delirium tremens jsou lékem volby klomethiazol (Heminevrin) nebo benzodiazepiny (diazepam i.v.) + thiamin i.v. U deliria při Parkinsonově nemoci a DLB jsou kontraindikována klasická neuroleptika (haloperidol) pro fatální extrapyramidovou přecitlivělost – volíme tiaprid nebo quetiapin.",
        "hint": "Klomethiazol/benzodiazepiny vs. zákaz haloperidolu u synukleinopatií."
      },
      {
        "id": "fc-K15-5",
        "front": "Která 4 podmínka předpokladů a konfirmační metody jsou nutné ke stanovení mozkové smrti v ČR?",
        "back": "Předpoklady: prokázaná ireverzibilní strukturální příčina, vyloučení sedativ/myorelaxancií, hypotermie (T ≥ 35–36 °C) a metabolického rozvratu. Klinicky: GCS 3 + zánik všech 5 kmenových reflexů + pozitivní apnoický test (pCO2 ≥ 8,0 kPa). Konfirmace: CTA, panangiografie (DSA), TCD nebo perfuzní scintigrafie.",
        "hint": "Transplantační zákon č. 285/2002 Sb."
      }
    ],
    "quiz": [
      {
        "id": "pq-K15-1",
        "question": "Pacient v bezvědomí otevírá oči pouze na bolestivý podnět (E2), vydává nesrozumitelné steny (V2) a na bolest reaguje decerebrační extenzí končetin (M2). Jaké je jeho skóre GCS?",
        "options": [
          "8 bodů",
          "6 bodů",
          "10 bodů",
          "4 body"
        ],
        "correctIndex": 1,
        "explanation": "E2 + V2 + M2 = 6 bodů. Skóre GCS ≤ 8 znamená těžké kóma vyžadující okamžitou orotracheální intubaci a umělou plicní ventilaci."
      },
      {
        "id": "pq-K15-2",
        "question": "Která z následujících příčin kómatu se typicky projevuje oboustrannými špendlíkovitými zornicemi (pinpoint pupils)?",
        "options": [
          "Uncinální herniace při epidurálním hematomu",
          "Pontinní krvácení nebo intoxikace opioidy",
          "Intoxikace atropinem",
          "Aneurysma arteria communicans posterior"
        ],
        "correctIndex": 1,
        "explanation": "Extrémně úzké špendlíkovité zornice (pinpoint pupils) vznikají při lézi sestupných sympatických drah v pontu (pontinní krvácení) nebo při stimulaci parasympatiku u intoxikace opioidy."
      },
      {
        "id": "pq-K15-3",
        "question": "Který nález na CT angiografii (CTA) potvrzuje diagnózu mozkové smrti?",
        "options": [
          "Zúžení arteria cerebri media o 50 %",
          "Úplné vymizení intrakraniální perfuze (zástava plnění magistrálních mozkových tepen a žilních splavů nad bází lební)",
          "Rozšíření postranních komor mozkových",
          "Přítomnost subdurálního hygromu"
        ],
        "correctIndex": 1,
        "explanation": "Vzestup nitrolebního tlaku nad hodnotu středního arteriálního tlaku vede k zástavě intrakraniálního průtoku krve, což CTA spolehlivě prokáže jako absolutní absenci kontrastní náplně intrakraniálních tepen a splavů."
      }
    ]
  },
  {
    "id": "k14-zachvat-dif-dg-diagnostika-nozologie",
    "number": 14,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q14",
    "title": "Záchvat – anamnéza, etiologie, návrh dif. dg., návrh diagnostického postupu, hlavní nozologické jednotky",
    "shortDesc": "Definice epileptického záchvatu, epilepsie a akutního symptomatického záchvatu (ILAE), strukturovaná anamnéza od svědků, klasifikace záchvatů (fokální vs. generalizované), široká diferenciální diagnostika paroxysmálních stavů (synkopa, PNES, hypoglykemie, TIA, migréna, parasomnie), diagnostický algoritmus (laktát, EEG, MRI), hlavní epileptické syndromy, status epilepticus a způsobilost k řízení vozidel.",
    "category": "epilepsie_vedomi",
    "badge": "Záchvatové stavy & Epilepsie",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q14",
        "title": "Diferenciální diagnostika a management záchvatových stavů",
        "text": "Definice epileptického záchvatu, epilepsie a provokovaného záchvatu (ILAE), podrobná objektivní anamnéza, klasifikace záchvatů, diferenciální diagnóza neepileptických paroxysmů (synkopa, psychogenní neepileptické záchvaty, metabolické a cévní stavy), indikace EEG a MRI, hlavní nozologické jednotky a léčba status epilepticus."
      },
      "sections": [
        {
          "title": "1. Definice (ILAE), Etiologie a Anamnéza záchvatového stavu",
          "content": "<p><strong>Základní pojmy (ILAE):</strong> <strong>Epileptický záchvat</strong> je přechodný klinický projev abnormální, excesivní a hypersynchronní neuronální aktivity v mozku. <strong>Epilepsie</strong> je chronické onemocnění mozku definované splněním alespoň 1 kritéria: 1) ≥ 2 nevyprovokované záchvaty s odstupem &gt; 24 hodin, 2) 1 nevyprovokovaný záchvat s rizikem rekurence &gt; 60 % v dalších 10 letech (strukturální léze na MRI nebo epileptiformní výboje v EEG), 3) diagnóza definovaného epileptického syndromu. <strong>Akutní symptomatický (vyprovokovaný) záchvat</strong> vzniká v těsné časové souvislosti s akutním inzultem (iCMP/hCMP, kraniotrauma, neuroinfekce, hypoglykemie, hyponatrémie, hypomagnezemie, odnětí alkoholu – <em>rumové křeče</em>) – <strong>neklasifikuje se jako epilepsie</strong> a nevyžaduje chronickou antiepileptickou léčbu!</p>\n<ul>\n  <li><strong>Anamnéza (klíčová je výpověď očitých svědků + videozáznam na mobilní telefon!):</strong>\n    <ul>\n      <li><em>Okolnosti a provokační faktory:</em> spánková deprivace, konzumace alkoholu, blikající světlo (fotostimulace), horečka, poloha při vzniku (dlouhé stání v horku u synkopy), fyzická námaha (kardiogenní synkopa!).</li>\n      <li><em>Prodromy a aura:</em> epigastrická aura (stoupající pocit od žaludku), čichové/chuťové halucinace (uncinátní krize), <em>déjà vu</em>, zrakové fosfény vs. presynkopální zatmění před očima, bledost a studený pot.</li>\n      <li><em>Iktální fáze:</em> ztráta vědomí, pád, <strong>otevřené vs. pevně zavřené oči</strong>, symetrie vs. fokální začátek (klonické záškuby, stáčení hlavy a bulbů, oroalimentární automatismy – mlaskání, polykání), cyanóza, <strong>pokousání laterálního okraje jazyka</strong>, enuréza.</li>\n      <li><em>Postiktální fáze:</em> trvání dezorientace a spánku (&gt; 15 min u GTCS vs. okamžitá orientace do 30–60 s u synkopy), <strong>Toddova paréza</strong> (přechodná chabá paréza po fokálním motorickém záchvatu), myalgie.</li>\n    </ul>\n  </li>\n</ul>"
        },
        {
          "title": "2. Diferenciální diagnostika paroxysmálních stavů",
          "content": "<table class=\"data-table\">\n  <thead>\n    <tr>\n      <th>Kritérium</th>\n      <th>Epileptický záchvat (GTCS)</th>\n      <th>Synkopa (včetně konvulzivní)</th>\n      <th>Psychogenní neepileptický záchvat (PNES / FND)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Spouštěč a prodromy</strong></td>\n      <td>Spánková deprivace, alkohol; aura (epigastrická, čichová) nebo bez varování</td>\n      <td>Stoj, bolest, emoční podnět (vazovagální), námaha (kardiogenní); bledost, pocení, nauzea</td>\n      <td>Emoční stres, konflikt, přítomnost obecenstva; postupná gradace</td>\n    </tr>\n    <tr>\n      <td><strong>Trvání a motorika</strong></td>\n      <td><strong>1–2 minuty</strong>; synchronní tonická a následně klonická fáze</td>\n      <td><strong>&lt; 15–30 sekund</strong>; atonický pád, max. několik nepravidelných záškubů z hypoxie</td>\n      <td><strong>Desítky minut</strong> (kolísavá intenzita); kývání hlavou ze strany na stranu („no-no“), opistotonus, pánevní pohyby</td>\n    </tr>\n    <tr>\n      <td><strong>Oči během záchvatu</strong></td>\n      <td>Otevřené, bulby stočené vzhůru či stranou</td>\n      <td>Otevřené, bulby stočené vzhůru</td>\n      <td><strong>Pevně zavřené</strong> s aktivním odporem proti otevření vyšetřujícím!</td>\n    </tr>\n    <tr>\n      <td><strong>Pokousání jazyka</strong></td>\n      <td><strong>Laterální okraj jazyka</strong> (vysoce specifické)</td>\n      <td>Výjimečně špička jazyka</td>\n      <td>Chybí nebo špička jazyka/rty</td>\n    </tr>\n    <tr>\n      <td><strong>Postiktální stav</strong></td>\n      <td>Zmatenost, terminální spánek, amnézie (&gt; 15 min)</td>\n      <td><strong>Rychlá plná orientace do 30–60 s</strong></td>\n      <td>Pláč, emoční ventilace, rychlá reorientace</td>\n    </tr>\n    <tr>\n      <td><strong>Laboratoř po atace</strong></td>\n      <td><strong>Přechodná laktátová acidóza</strong>, vzestup CK</td>\n      <td>Normální laktát i CK</td>\n      <td><strong>Normální laktát</strong> i CK</td>\n    </tr>\n  </tbody>\n</table>\n<p class=\"mt-2\"><strong>Další jednotky v široké dif. dg. záchvatů:</strong> <em>metabolické stavy</em> (hypoglykemie!), <em>cévní příhody</em> (TIA – okamžitý nástup negativních výpadkových příznaků bez šíření), <em>migréna s aurou</em> (pozvolný vývoj aury 5–60 min), <em>tranzitorní globální amnézie (TGA)</em>, <em>narkolepsie s kataplexií</em> a <em>parasomnie</em> (noční děsy v NREM spánku vs. RBD v REM spánku).</p>"
        },
        {
          "title": "3. Diagnostický postup, Hlavní nozologické jednotky a Terapie",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Diagnostický algoritmus</h4>\n    <ul>\n      <li><strong>1. Laboratorní vyšetření:</strong> glykemie (statim glukometrem!), ionty (Na⁺, Ca²⁺, Mg²⁺), renální a jaterní funkce, toxikologie, <strong>sérový laktát</strong> (odběr do 1–2 h od příhody spolehlivě odliší GTCS od PNES!) a kreatinkináza (CK).</li>\n      <li><strong>2. Elektroencefalografie (EEG):</strong> standardní interiktální EEG s fotostimulací a hyperventilací (<em>CAVE: normální interiktální EEG nevylučuje epilepsii – až 50 % záznamů po 1. záchvatu je v normě!</em>), EEG po spánkové deprivaci, <strong>video-EEG monitorace (LTM)</strong> jako zlatý standard.</li>\n      <li><strong>3. Neurozobrazování:</strong> akutně nativní <strong>CT mozku</strong> (vyloučení krvácení/expanze); elektivně <strong>MRI mozku dle epileptologického protokolu</strong> (tenké řezy kolmo na osu hipokampu – průkaz hipokampální sklerózy, fokální kortikální dysplazie, kavernomu, low-grade tumoru).</li>\n      <li><strong>4. Kardiologické došetření (při suspekci na synkopu):</strong> 12svodové EKG (QTc, Brugada, WPW!), Holter EKG, echokardiografie, test na nakloněné rovině (HUTT).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Hlavní nozologické jednotky a Léčba</h4>\n    <ul>\n      <li><strong>Temporální epilepsie (TLE – nejčastější u dospělých):</strong> mesiotemporální skleróza (MTS), epigastrická aura, <em>déjà vu</em>, oroalimentární automatismy (mlaskání, žvýkání), postiktální zmatenost.</li>\n      <li><strong>Frontální epilepsie (FLE):</strong> krátké noční hypermotorické záchvaty (kopání, bicyklování), Jacksonův pochod, Toddova paréza.</li>\n      <li><strong>Dětské absence (CAE):</strong> 5–15 s západky vědomí bez pádu, provokace hyperventilací, 3 Hz komplexy hrot–vlna, lék volby etosuximid / valproát.</li>\n      <li><strong>Juvenilní myoklonická epilepsie (JME):</strong> ranní myoklonie paží po probuzení + GTCS po spánkové deprivaci a alkoholu; 4–6 Hz polyspike-wave; levetiracetam / lamotrigin / valproát (<strong>CAVE: karbamazepin je kontraindikován!</strong>).</li>\n      <li><strong>Terapie ASM:</strong> monoterapie dle typu záchvatů (fokální: levetiracetam, lamotrigin, lakosamid, karbamazepin; generalizované: valproát – <strong>CAVE: teratogenita u žen fertilního věku!</strong>, lamotrigin, levetiracetam). Při farmakorezistenci (selhání ≥ 2 ASM) epileptochirurgie nebo VNS.</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"highlight-box mt-3\">\n  <h4>Status epilepticus (SE) a Posudková hlediska</h4>\n  <ul>\n    <li><strong>Status epilepticus (čas t₁ = 5 min pro GTCS):</strong> 1) <em>0–5 min:</em> ochrana hlavy, kyslík, glykemie, <strong>nikdy nic nevkládat do úst!</strong>; 2) <em>5–10 min (1. linie):</em> <strong>diazepam 10 mg i.v.</strong> nebo <strong>clonazepam 1 mg i.v.</strong> (bez i.v. vstupu <strong>midazolam 10 mg bukálně/i.m.</strong>); 3) <em>10–30 min (2. linie):</em> <strong>levetiracetam 60 mg/kg i.v.</strong> (max. 4500 mg), <strong>valproát 40 mg/kg i.v.</strong> nebo <strong>lakosamid 200–400 mg i.v.</strong>; 4) <em>&gt; 30 min (refrakterní SE, t₂):</em> ARO/neuroJIP, intubace a celková anestezie (<strong>propofol, midazolam, thiopental</strong>) do vzorce <em>burst-suppression</em> na EEG.</li>\n    <li><strong>Posudková hlediska (vyhláška č. 277/2004 Sb.):</strong> Řízení motorových vozidel skupiny 1 je možné nejdříve po <strong>12 měsících bezzáchvatového období</strong> (u skupiny 2 – profesionálové – platí mnohem přísnější kritéria, zpravidla 10 let bez záchvatů a bez léčby). Zákaz práce ve výškách, u točivých strojů a zákaz plavání o samotě.</li>\n  </ul>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K14-1",
          "title": "Klinická kazuistika – Odlišení GTCS od psychogenního záchvatu a synkopy",
          "question": "25letá žena byla přivezena na urgentní příjem po 20minutovém záchvatu 'křečí všech končetin' na pracovišti po hádce s nadřízeným. Svědci uvádějí, že během záchvatu měla pevně zavřené oči, kývala hlavou ze strany na stranu, prohýbala se v zádech a přítomný lékař RZP zaznamenal aktivní odpor víček při pokusu o vyšetření zornic. Po odeznění záchvatu se rozplakala a byla ihned plně orientovaná. Sérový laktát odebraný 20 minut po příhodě je 1,3 mmol/l.\n\nKlinický úkol: Stanovte nejpravděpodobnější diagnózu, vyjmenujte 4 klinické a laboratorní argumenty svědčící proti epileptickému záchvatu a navrhněte další postup.",
          "answer": "• Diagnóza: Psychogenní neepileptický záchvat (PNES / disociativní křeče v rámci funkční neurologické poruchy – FND).\n• Argumenty proti epileptickému GTCS: 1) Pevně zavřené oči s aktivním odporem proti otevření (u epilepsie jsou oči otevřené), 2) pohyb hlavy ze strany na stranu ('no-no') a opistotonus s dlouhým trváním (20 min vs. 1–2 min u GTCS), 3) absence postiktální zmatenosti (okamžitá orientace), 4) normální hladina sérového laktátu bezprostředně po záchvatu (po 20minutových epileptických křečích by byla těžká laktátová acidóza).\n• Diagnostické ověření a postup: Provedení video-EEG monitorace (zlatý standard pro zachycení typické ataky bez korelátu epileptiformních výbojů v EEG), nenasazovat antiepileptika (jsou neúčinná a zatěžují nežádoucími účinky), citlivé sdělení diagnózy pacientce a zahájení cílené psychoterapie (KBT) ve spolupráci s psychologem a psychiatrem.",
          "keyPoints": [
            "Diagnóza: Psychogenní neepileptický záchvat (PNES / FND).",
            "Klíčové znaky PNES: Pevně zavřené oči s odporem, kývání hlavou ze strany na stranu, trvání 20 min, rychlá reorientace a normální sérový laktát.",
            "Postup: Video-EEG monitorace, vyhnout se zbytečnému nasazení antiepileptik, cílená psychoterapie (KBT)."
          ],
          "pearl": "Odběr sérového laktátu do 1–2 hodin po paroxysmu křečí je vynikajícím biochemickým vodítkem: výrazná hyperlaktatemie svědčí pro generalizovaný tonicko-klonický epileptický záchvat, zatímco normální laktát ukazuje na PNES nebo synkopu!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K14-1",
        "front": "Jak se liší akutní symptomatický (provokovaný) záchvat od diagnózy epilepsie?",
        "back": "Akutní symptomatický záchvat vzniká v těsné souvislosti s přechodným akutním inzultem (hypoglykemie, hyponatrémie, akutní CMP, trauma, odnětí alkoholu). Neklasifikuje se jako epilepsie a po odstranění příčiny nevyžaduje dlouhodobou léčbu antiepileptiky.",
        "hint": "Vztah k akutnímu metabolickému či strukturálnímu inzultu."
      },
      {
        "id": "fc-K14-2",
        "front": "Které klinické znaky odlišují konvulzivní synkopu od epileptického GTCS?",
        "back": "U konvulzivní synkopy předcházejí presynkopální prodromy (bledost, studený pot, zatmění před očima), záškuby z hypoxie jsou krátké (< 15 s) a arytmické, chybí pokousání laterálního okraje jazyka a vědomí i plná orientace se vrací velmi rychle (do 30–60 s) bez postiktální zmatenosti.",
        "hint": "Prodromy, délka křečí a rychlost návratu orientace."
      },
      {
        "id": "fc-K14-3",
        "front": "Vylučuje normální standardní interiktální EEG diagnózu epilepsie?",
        "back": "Ne! Až 50 % pacientů s epilepsií má první standardní interiktální EEG záznam zcela normální. Záchyt zvyšuje EEG po spánkové deprivaci a zlatým standardem je dlouhodobá video-EEG monitorace.",
        "hint": "Senzitivita prvního standardního interiktálního EEG."
      },
      {
        "id": "fc-K14-4",
        "front": "Jaké jsou časové milníky t1 a t2 u konvulzivního status epilepticus a léky 1. a 2. linie?",
        "back": "Čas t1 = 5 minut (zahájení léčby 1. linie: diazepam 10 mg i.v. nebo midazolam 10 mg bukálně/i.m.). Při selhání nastupuje 2. linie (levetiracetam 60 mg/kg i.v., valproát 40 mg/kg i.v. nebo lakosamid i.v.). Čas t2 = 30 minut (riziko ireverzibilního poškození neuronů – indikace k celkové anestezii propofolem/midazolamem na ARO).",
        "hint": "t1 = 5 min, t2 = 30 min; benzodiazepiny -> ASM i.v. -> anestezie."
      },
      {
        "id": "fc-K14-5",
        "front": "Jak dlouho musí být řidič skupiny 1 (amatér) v ČR bez záchvatu, aby mohl řídit motorové vozidlo?",
        "back": "Dle vyhlášky č. 277/2004 Sb. je podmínkou zdravotní způsobilosti řidičů skupiny 1 minimálně 12 měsíců trvající bezzáchvatové období potvrzené neurologem (u profesionálních řidičů skupiny 2 jsou podmínky podstatně přísnější – zpravidla 10 let bez záchvatů a bez léčby).",
        "hint": "Vyhláška č. 277/2004 Sb. – počet měsíců bez záchvatu."
      }
    ],
    "quiz": [
      {
        "id": "pq-K14-1",
        "question": "Který nález je nejtypičtější pro fokální záchvat vycházející z mediálního temporálního laloku (TLE)?",
        "options": [
          "Epigastrická aura (stoupající pocit ze žaludku), déjà vu a oroalimentární automatismy (mlaskání, žvýkání) s postiktální zmateností",
          "Izolovaná ztráta sluchu bez poruchy vědomí",
          "Pád na zem po postavení z postele s bledostí a okamžitým zotavením do 20 sekund",
          "Symetrická 3 Hz aktivita hrot–vlna na EEG bez aury"
        ],
        "correctIndex": 0,
        "explanation": "Temporální epilepsie (nejčastěji na podkladě mesiotemporální hipokampální sklerózy) se typicky projevuje epigastrickou aurou, snovými stavy (déjà vu), zástavou pohybu, oroalimentárními automatismy a pozvolnou postiktální reorientací."
      },
      {
        "id": "pq-K14-2",
        "question": "Který z následujících postupů je při probíhajícím generalizovaném tonicko-klonickém záchvatu (GTCS) přísně zakázán?",
        "options": [
          "Podložení hlavy a odstranění ostrých předmětů z okolí",
          "Násilné rozevírání čelistí a vkládání lžíce, roubíku či prstů do úst pacienta",
          "Uložení pacienta do stabilizované polohy na boku po odeznění klonické fáze",
          "Sledování délky trvání záchvatu na hodinkách"
        ],
        "correctIndex": 1,
        "explanation": "Nikdy se nesmí vkládat žádné předměty ani prsty do úst – hrozí vylomení zubů, jejich aspirace a těžké poranění pacienta i zachránce."
      },
      {
        "id": "pq-K14-3",
        "question": "22letá žena s juvenilní myoklonickou epilepsií (JME) plánuje těhotenství. Které antiepileptikum je u ní pro vysoké teratogenní riziko (rozštěpy neurální trubice, pokles IQ dítěte) nevhodné a nahrazuje se lamotriginem či levetiracetamem?",
        "options": [
          "Valproát sodný",
          "Levetiracetam",
          "Lamotrigin",
          "Kyselina listová"
        ],
        "correctIndex": 0,
        "explanation": "Valproát sodný má nejvyšší teratogenní potenciál ze všech antiepileptik (malformace i neurovývojové poruchy u dětí) a u žen ve fertilním věku je kontraindikován, pokud existuje jiná účinná alternativa."
      }
    ]
  },
  {
    "id": "k13-porucha-zraku-diplopie-okohybnost",
    "number": 13,
    "section": "specialni",
    "sectionLabel": "Nové otázky • KNP9NE1L",
    "badgePrefix": "Q13",
    "title": "Porucha zraku v neurologii, včetně diplopie (okohybnost) – anamnéza, etiologie, dif. dg. postup",
    "shortDesc": "Topická diagnostika zrakové dráhy (prechiazmatické, chiazmatické a retrochiazmatické léze, korová slepota, Antonův syndrom), klinické vyšetření zraku a zornic (RAPD), diferenciální diagnostika monokulární vs. binokulární diplopie, parézy n. III (s mydriázou vs. pupil-sparing), n. IV a n. VI, internukleární oftalmoplegie (INO), supranukleární poruchy pohledu a posudková hlediska.",
    "category": "hlavove_nervy",
    "badge": "Neurooftalmologie & Okohybnost",
    "badgeColor": "teal",
    "theory": {
      "banner": {
        "tag": "Zkoušková otázka • Q13",
        "title": "Poruchy zraku a okohybnosti (diplopie) v neurologii",
        "text": "Anatomie a topická diagnostika lézí zrakové dráhy, vyšetření zornic a očního pozadí, rozlišení monokulární a binokulární diplopie, parézy okohybných nervů (n. III, IV, VI), internukleární a supranukleární oftalmoplegie, nervosvalové příčiny a zdravotní způsobilost k řízení motorových vozidel."
      },
      "sections": [
        {
          "title": "1. Topická diagnostika lézí zrakové dráhy a Vyšetření zraku",
          "content": "<p><strong>Anatomie zrakové dráhy:</strong> Sítnice → <em>nervus opticus</em> (n. II) → <em>chiasma opticum</em> (kříží se vlákna z nazálních polovin sítnice, tj. temporálních zorných polí!) → <em>tractus opticus</em> → <em>corpus geniculatum laterale</em> → <em>radiatio optica</em> (temporální Meyerova klička pro horní kvadrant zorného pole; parietální vlákna pro dolní kvadrant) → primární zrakový kortex (<em>area striata</em>, BA 17 kolem <em>sulcus calcarinus</em>; makulární pól má duální zásobení z ACP i ACM).</p>\n<ul>\n  <li><strong>Anamnéza a vyšetření:</strong> rychlost vzniku (náhlá vaskulární vs. subakutní zánětlivá vs. chronická kompresivní), bolest při pohybu oka (optická neuritida), přechodné výpadky zraku (<em>amaurosis fugax</em> – embolie z <em>a. carotis interna</em> vs. sekundové zatmění u městnavé papily). Vyšetřujeme zrakovou ostrost, barvocit (porucha červené barvy u optické neuritidy), konfrontační perimetr, oční pozadí a zornicové reakce včetně <em>swinging flashlight testu</em> k průkazu <strong>RAPD (relativní aferentní pupilární defekt / Marcus-Gunnova zornice)</strong>.</li>\n</ul>\n\n<table class=\"data-table mt-2\">\n  <thead>\n    <tr>\n      <th>Lokalizace léze</th>\n      <th>Typ výpadku zorného pole</th>\n      <th>Zornice / Oční pozadí</th>\n      <th>Nejčastější etiologie</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>1. N. opticus (prechiazmatická)</strong></td>\n      <td>Monokulární slepota (amauróza) nebo centrální skotom na postiženém oku</td>\n      <td><strong>Přítomen RAPD</strong>; papila normální (retrobulbární neuritida) nebo edém/atrofie</td>\n      <td><strong>Optická neuritida</strong> (RS, NMOSD, MOGAD), <strong>AION</strong> (Hortonova temporální arteriitida – urgentní kortikoidy! vs. nearteriitická), tumor (meningeom, gliom), metanol</td>\n    </tr>\n    <tr>\n      <td><strong>2. Střed chiasma opticum</strong></td>\n      <td><strong>Bitemporální heteronymní hemianopsie</strong></td>\n      <td>Bilaterální temporální bledost papil (pozdně)</td>\n      <td><strong>Adenom hypofýzy</strong>, kraniofaryngeom, meningeom <em>tuberculum sellae</em>, aneuryzma</td>\n    </tr>\n    <tr>\n      <td><strong>3. Tractus opticus / Radiatio optica</strong></td>\n      <td><strong>Kontralaterální homonymní hemianopsie</strong> (temporální léze = horní kvadrantanopsie „pie in the sky“; parietální = dolní)</td>\n      <td>Bez RAPD (u tractus opticus vzácně kontralaterální RAPD)</td>\n      <td>Ischemická či hemoragická CMP (ACM/ACP), gliomy, metastázy, demyelinizace</td>\n    </tr>\n    <tr>\n      <td><strong>4. Okcipitální kůra (sulcus calcarinus)</strong></td>\n      <td>Kontralaterální homonymní hemianopsie s <strong>makulárním šetřením</strong>; bilaterálně <strong>korová slepota</strong></td>\n      <td><strong>Fotoreakce zornic je PLNĚ ZACHOVÁNA!</strong> Normální oční pozadí</td>\n      <td>Okluze <em>a. cerebri posterior</em> (ACP); při bilaterální lézi <strong>Antonův syndrom</strong> (anosognózie slepoty s konfabulacemi)</td>\n    </tr>\n  </tbody>\n</table>"
        },
        {
          "title": "2. Diplopie (dvojité vidění) a Parézy okohybných nervů (n. III, IV, VI)",
          "content": "<p><strong>Základní diagnostický krok v anamnéze:</strong> Zakrytí jednoho a poté druhého oka!<br>• <strong>Monokulární diplopie</strong> (přetrvává i při pohledu pouze jedním okem): téměř vždy <strong>oftalmologická příčina</strong> (astigmatismus, katarakta, subluxace čočky, patologie rohovky).<br>• <strong>Binokulární diplopie</strong> (mizí při zakrytí kteréhokoli oka): porucha souhry očních bulbů v důsledku léze okohybných nervů, kmene, nervosvalové ploténky nebo okohybných svalů!</p>\n\n<div class=\"anatomy-grid mt-2\">\n  <div class=\"grid-item\">\n    <h4>N. oculomotorius (n. III) – Kritické rozlišení zornice!</h4>\n    <ul>\n      <li><strong>Inervace:</strong> <em>m. rectus superior, inferior, medialis, m. obliquus inferior, m. levator palpebrae superioris</em> + parasympatikus z Edingerova-Westphalova jádra (<em>m. sphincter pupillae, m. ciliaris</em>).</li>\n      <li><strong>Klinický obraz:</strong> těžká ptóza víčka, divergentní strabismus (oko stočeno zevně a dolů převahou n. VI a IV), šikmá/horizontální diplopie.</li>\n      <li><strong>Zásadní diferenciální rozvaha (Zkouškový šlágr!):</strong>\n        <ul>\n          <li><strong>Paréza n. III s MYDRIÁZOU a vyhaslou fotoreakcí:</strong> komprese povrchových parasympatických vláken zvenčí – <strong>aneuryzma <em>a. communicans posterior</em> (PCoA)</strong> (akutní bolest za okem – hrozí ruptura a SAB → <strong>statim CTA!</strong>), uncinální herniace, tumor!</li>\n          <li><strong>Paréza n. III se ZACHOVANOU ZORNICÍ (<em>pupil-sparing</em>):</strong> mikrovaskulární ischemická mononeuropatie (diabetes mellitus, hypertenze – infarkt centra nervu šetří povrchová vlákna).</li>\n        </ul>\n      </li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>N. trochlearis (n. IV) a N. abducens (n. VI)</h4>\n    <ul>\n      <li><strong>N. trochlearis (n. IV):</strong> inervuje <em>m. obliquus superior</em> (stáčí oko dolů a dovnitř). Jediný nerv vystupující dorzálně z kmene a křížící se. Klinika: vertikální/šikmá diplopie při pohledu dolů a dovnitř (chůze ze schodů, čtení), kompenzační <strong>úklon hlavy na zdravou stranu (Bielschowského znamení)</strong>. Etiologie: kraniotrauma, ischemie.</li>\n      <li><strong>N. abducens (n. VI):</strong> inervuje <em>m. rectus lateralis</em> (abdukce). Klinika: vázne abdukce oka, konvergentní strabismus, horizontální diplopie horší při pohledu ke straně léze. Etiologie: mikrovaskulární ischemie (DM/HT), <strong>nitrolební hypertenze</strong> (falešně lokalizující příznak pro nejdelší intrakraniální průběh v Dorellově kanálu), tumory klivu/baze, kmenové léze (Millardův-Gublerův syndrom).</li>\n    </ul>\n  </div>\n</div>"
        },
        {
          "title": "3. Internukleární, Supranukleární a Neuromuskulární poruchy okohybnosti",
          "content": "<div class=\"anatomy-grid\">\n  <div class=\"grid-item\">\n    <h4>Internukleární a Supranukleární poruchy pohledu</h4>\n    <ul>\n      <li><strong>Internukleární oftalmoplegie (INO):</strong> léze <strong>fasciculus longitudinalis medialis (FLM)</strong> propojujícího jádro n. VI v pontu s kontralaterálním jádrem n. III v mezencefalu. Klinika: při pohledu na zdravou stranu <strong>vázne addukce ipsilaterálního oka</strong> a na abdukujícím oku je přítomen <strong>disociovaný monokulární nystagmus</strong>; <strong>konvergence je zachována</strong>! U mladých (často bilaterální INO) vysoce svědčí pro <strong>roztroušenou sklerózu</strong>, u starších pro kmenovou iCMP.</li>\n      <li><strong>Supranukleární obrny pohledu:</strong> postižení konjugovaného pohledu <em>bez diplopie</em> (oči zůstávají v paralelním postavení): léze frontálního pohledového pole FEF (deviace očí k lézi), léze pontinní PPRF (deviace od léze), <strong>Parinaudův syndrom</strong> (obrna pohledu vzhůru – pinealom, hydrocefalus), <strong>PSP</strong> (obrna pohledu dolů).</li>\n    </ul>\n  </div>\n  <div class=\"grid-item\">\n    <h4>Nervosvalové, Orbitální příčiny a Posudková hlediska</h4>\n    <ul>\n      <li><strong>Myasthenia gravis:</strong> kolísavá diplopie a asymetrická ptóza víček bez postižení zornic, zhoršuje se večer a při únavě (Simpsonův test, ledový test, anti-AChR/MuSK protilátky, RNS na EMG).</li>\n      <li><strong>Endokrinní orbitopatie (Gravesova-Basedowova choroba):</strong> restrikční myopatie okohybných svalů (zejména <em>m. rectus inferior et medialis</em>), exoftalmus, retrakce horního víčka.</li>\n      <li><strong>Diagnostický postup:</strong> akutní CTA/MRA u n. III s mydriázou; MRI mozku a orbit s k.l. (RS, kmen, tumory); FW + CRP + UZ temporálních tepen u AION; sérologie myastenie a štítné žlázy.</li>\n      <li><strong>Posudkové hledisko (vyhláška č. 277/2004 Sb.):</strong> Nekorigovaná binokulární diplopie nebo výpadky zorného pole (homonymní či bitemporální hemianopsie) <strong>vylučují zdravotní způsobilost k řízení motorových vozidel</strong> (nutná okluze jednoho oka nebo prizmatická korekce po adaptaci dle vyjádření oftalmologa/neurologa).</li>\n    </ul>\n  </div>\n</div>"
        }
      ]
    },
    "recall": {
      "scenarios": [
        {
          "id": "sc-K13-1",
          "title": "Klinická kazuistika – Akutní paréza n. oculomotorius s mydriázou",
          "question": "49letá žena přichází na urgentní příjem pro několik hodin trvající prudkou bolest za pravým okem a dvojité vidění. Při vyšetření má kompletní ptózu pravého horního víčka; po pasivním zvednutí víčka je pravý bulbus stočen zevně a mírně dolů a pravá zornice je široká (6 mm, mydriáza) bez přímé i nepřímé fotoreakce.\n\nKlinický úkol: Stanovte topickou diagnózu, vysvětlete význam mydriázy, určete nejpravděpodobnější život ohrožující etiologii a okamžitý diagnostický krok.",
          "answer": "• Topická diagnóza: Kompletní periferní paréza pravého nervus oculomotorius (n. III) včetně postižení jeho parasympatických pupilomotorických vláken.\n• Význam mydriázy: Parasympatická vlákna pro m. sphincter pupillae probíhají po povrchu kmene n. III, proto jsou jako první poškozena vnější mechanickou kompresí (na rozdíl od diabetické mikrovaskulární ischemie, která postihuje centrum nervu a zornici šetří).\n• Nejpravděpodobnější etiologie: Expanzivně rostoucí aneuryzma pravé arteria communicans posterior (PCoA) v oblasti Willisova okruhu, které bezprostředně utlačuje n. III a hrozí fatální rupturou se subarachnoidálním krvácením (SAB)!\n• Okamžitý postup: Statimové nativní CT mozku a CT angiografie (CTA) mozkových tepen a okamžitá konzultace neurochirurga / intervenčního neuroradiologa k urgentnímu ošetření aneuryzmatu (endovaskulární coiling nebo chirurgický clipping).",
          "keyPoints": [
            "Diagnóza: Kompletní paréza pravého n. III s postižením parasympatiku (mydriáza).",
            "Etiologie: Expanzivní aneuryzma a. communicans posterior (PCoA) s hrozící rupturou a SAB.",
            "Okamžitý krok: Statim CTA mozku a urgentní neurochirurgická / endovaskulární intervence."
          ],
          "pearl": "Akutní bolestivá paréza n. III s mydriázou je aneuryzma arteria communicans posterior (PCoA), dokud CTA nebo DSA neprokáže opak!"
        }
      ]
    },
    "cards": [
      {
        "id": "fc-K13-1",
        "front": "Jaký výpadek zorného pole vzniká při kompresi středu chiasma opticum (např. adenomem hypofýzy) a proč?",
        "back": "Bitemporální heteronymní hemianopsie (výpadek zevních/temporálních polovin zorného pole obou očí), protože ve středu chiasmatu se kříží nervová vlákna přicházející z nazálních polovin obou sítnic.",
        "hint": "Křížení vláken v chiasma opticum."
      },
      {
        "id": "fc-K13-2",
        "front": "Co je to korová slepota a Antonův syndrom?",
        "back": "Korová slepota vzniká oboustrannou lézí primární zrakové kůry v okcipitálních lalocích (např. bilaterální infarkt ACP) a vyznačuje se ztrátou zraku při plně zachované fotoreakci zornic. Antonův syndrom je vizuální anosognózie – pacient svou slepotu popírá a konfabuluje zrakové vjemy.",
        "hint": "Zachovaná fotoreakce zornic a popírání slepoty."
      },
      {
        "id": "fc-K13-3",
        "front": "Jak odlišíte kompresivní parézu n. III (aneuryzma PCoA) od diabetické ischemické parézy n. III?",
        "back": "U kompresivní léze (aneuryzma a. communicans posterior) je přítomna mydriáza s vyhaslou fotoreakcí (tlak na povrchová parasympatická vlákna). U diabetické mikrovaskulární ischemie je zornice ušetřena (pupil-sparing), protože infarkt postihuje centrální část nervu.",
        "hint": "Stav zornice a fotoreakce (pupil-sparing)."
      },
      {
        "id": "fc-K13-4",
        "front": "Jak se klinicky projevuje levostranná internukleární oftalmoplegie (INO) a jaká je její nejčastější příčina u mladých dospělých?",
        "back": "Léze levého fasciculus longitudinalis medialis (FLM): při pohledu doprava levé oko neaddukuje (vázne addukce na straně léze) a na pravém abdukujícím oku je přítomen disociovaný nystagmus; konvergence na blízko je zachována. U mladých (často bilaterálně) svědčí pro roztroušenou sklerózu.",
        "hint": "Porucha addukce ipsilaterálně + nystagmus kontralaterálně při zachované konvergenci."
      },
      {
        "id": "fc-K13-5",
        "front": "Co je Bielschowského znamení a pro parézu kterého hlavového nervu je typické?",
        "back": "Kompenzační úklon hlavy na zdravou stranu (k protilehlému rameni) ke zmírnění vertikální a torzní diplopie u parézy nervus trochlearis (n. IV – m. obliquus superior). Při úklonu hlavy na postiženou stranu se diplopie naopak zhoršuje.",
        "hint": "M. obliquus superior a kompenzační držení hlavy."
      }
    ],
    "quiz": [
      {
        "id": "pq-K13-1",
        "question": "62letý pacient udává vertikální dvojité vidění zejména při chůzi ze schodů a při čtení a drží hlavu ukloněnou k levému rameni. Který hlavový nerv a na které straně je postižen?",
        "options": [
          "Pravý nervus trochlearis (n. IV)",
          "Levý nervus abducens (n. VI)",
          "Pravý nervus opticus (n. II)",
          "Levý nervus oculomotorius (n. III)"
        ],
        "correctIndex": 0,
        "explanation": "N. trochlearis (n. IV) inervuje m. obliquus superior, který stáčí bulbus dolů a dovnitř (potřebné při pohledu dolů při čtení a chůzi ze schodů). Při obrně pravého n. IV pacient kompenzačně uklání hlavu na zdravou (levou) stranu (Bielschowského znamení)."
      },
      {
        "id": "pq-K13-2",
        "question": "U pacienta s nově vzniklou dvojitou viditelností zmizí druhý obraz okamžitě po zakrytí levého oka (a stejně tak po zakrytí pravého oka). O jaký typ diplopie jde a jaké příčiny zvažujeme?",
        "options": [
          "Monokulární diplopie – příčinou je katarakta nebo astigmatismus",
          "Binokulární diplopie – příčinou je porucha okohybných nervů (III, IV, VI), kmene, nervosvalové ploténky nebo okohybných svalů",
          "Fyziologický jev bez klinického významu",
          "Izolovaná léze zrakové kůry v okcipitálním laloku"
        ],
        "correctIndex": 1,
        "explanation": "Diplopie, která vymizí po zakrytí kteréhokoli z očí, je binokulární diplopie způsobená nesouosým postavením očních bulbů (neurogenní, neuromuskulární nebo myogenní etiologie)."
      },
      {
        "id": "pq-K13-3",
        "question": "76letá žena přichází pro náhlou nebolestivou ztrátu zraku na pravém oku, pulzující bolest pravého spánku a bolest žvýkacích svalů při kousání (čelistní klaudikace). Sedimentace erytrocytů (FW) je 92 mm/h. Jaký je okamžitý léčebný krok?",
        "options": [
          "Vyčkat na výsledek histologické biopsie temporální tepny za 14 dní",
          "Okamžité zahájení vysokodávkované kortikoterapie (methylprednisolon i.v.) k prevenci oslepnutí i druhého oka",
          "Podání sumatriptanu 6 mg s.c.",
          "Aplikace očních kapek s antibiotiky"
        ],
        "correctIndex": 1,
        "explanation": "Jde o arteriitickou přední ischemickou neuropatii optiku (AION) při obrovskobuněčné (Hortonově) temporální arteriitidě – okamžité podání vysokých dávek kortikoidů je urgentním výkonem zachraňujícím zrak druhého oka!"
      }
    ]
  }
];

// Příklad vložení do existujícího pole modulů v data.js:
// NEUROLOGY_DATA.modules.push(...NEW_NEUROLOGY_MODULES_13_17);