// Autorské klinické otázky • ověřeno 8. 11. 2026.
const NEUROLOGY_ADVANCED = [
  {
    "id": "advanced-neuro-01",
    "modulePrefix": "q06-",
    "question": "Při pohledu doleva pravé oko neaddukuje a levé má abdukční nystagmus. Konvergence je zachována, ptóza ani mydriáza nejsou. Kam nejlépe lokalizujete lézi?",
    "options": [
      "Levý fasciculus longitudinalis medialis",
      "Pravý nervus oculomotorius",
      "Pravý fasciculus longitudinalis medialis",
      "Levý nervus abducens"
    ],
    "correctIndex": 2,
    "explanation": "Jde o pravostrannou internukleární oftalmoplegii. Stranu určuje oko s poruchou addukce. Zachovaná konvergence a chybějící další známky léze III. nervu podporují poruchu internukleárního spojení.",
    "source": "https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/internuclear-ophthalmoplegia"
  },
  {
    "id": "advanced-neuro-02",
    "modulePrefix": "q04-",
    "question": "Po penetrujícím poranění vpravo v úrovni Th8 vzniká vpravo pod lézí paréza a ztráta vibrací, vlevo o několik segmentů níže ztráta bolesti a tepla. Které postižení nejlépe odpovídá?",
    "options": [
      "Pravostranná hemiléze míchy",
      "Levostranná hemiléze míchy",
      "Izolovaná léze zadních provazců",
      "Izolovaná centrální míšní léze"
    ],
    "correctIndex": 0,
    "explanation": "Brownův-Séquardův syndrom kombinuje ipsilaterální motorický a zadněprovazcový deficit s kontralaterální poruchou termoalgezie. Spinothalamická vlákna se kříží v míše, proto může být její hranice níže.",
    "source": "https://www.msdmanuals.com/fr/professional/multimedia/table/syndromes-m%C3%A9dullaires"
  },
  {
    "id": "advanced-neuro-03",
    "modulePrefix": "s07-",
    "question": "Po operaci aorty náhle vznikne paraplegie a porucha bolesti a tepla. Vibrační čití a polohocit na nohou zůstávají zachovány. Které povodí je nejspíše postiženo?",
    "options": [
      "Arteriae spinales posteriores",
      "Arteria cerebri anterior vpravo",
      "Arteria cerebelli inferior posterior",
      "Arteria spinalis anterior"
    ],
    "correctIndex": 3,
    "explanation": "Přední míšní syndrom postihuje motorické dráhy a spinothalamický systém při relativním ušetření zadních provazců. Souvislost s aortálním výkonem podporuje ischemický mechanismus.",
    "source": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-infarction"
  },
  {
    "id": "advanced-neuro-04",
    "modulePrefix": "q10-",
    "question": "Pacient mluví plynule s fonemickými parafáziemi, rozumí složitým pokynům, ale opakování vět je nápadně horší než spontánní řeč. Který syndrom nejlépe odpovídá?",
    "options": [
      "Brocova afázie",
      "Kondukční afázie",
      "Wernickeova afázie",
      "Transkortikální senzorická afázie"
    ],
    "correctIndex": 1,
    "explanation": "Dominantní porucha opakování při relativně zachované plynulosti a porozumění ukazuje na kondukční afázii. Brocova je neplynulá, Wernickeova narušuje porozumění a transkortikální syndromy opakování relativně šetří.",
    "source": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia"
  },
  {
    "id": "advanced-neuro-05",
    "modulePrefix": "q10-",
    "question": "Pacient má neplynulou řeč a dobré porozumění. Na rozdíl od spontánního projevu dokáže přesně opakovat dlouhé věty. Která afázie je nejpravděpodobnější?",
    "options": [
      "Brocova motorická afázie",
      "Transkortikální motorická afázie",
      "Kondukční afázie",
      "Wernickeova senzorická afázie"
    ],
    "correctIndex": 1,
    "explanation": "Zachované opakování při neplynulé spontánní řeči odlišuje transkortikální motorickou afázii od typické Brocovy. Kondukční afázie má naopak disproporčně narušené opakování.",
    "source": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia"
  },
  {
    "id": "advanced-neuro-06",
    "modulePrefix": "s03-",
    "question": "Pacient má 90 minut náhle vzniklou afázii a pravostrannou hemiparézu. Nativní CT neukazuje krvácení ani jasný infarkt. Jaký závěr je správný?",
    "options": [
      "Ischemická CMP je normálním CT vyloučena",
      "Reperfuze vyžaduje nejprve vznik hypodenzity",
      "Normální CT potvrzuje funkční původ obtíží",
      "Časná ischemická CMP zůstává možná"
    ],
    "correctIndex": 3,
    "explanation": "Časná ischemie může mít normální nativní CT. Vyšetření vylučuje zejména krvácení; rozhodování o reperfuzi vychází z kliniky, času a dalších kritérií, nikoli z čekání na dokončený infarkt.",
    "source": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
  },
  {
    "id": "advanced-neuro-07",
    "modulePrefix": "s03-",
    "question": "Pacient se probudil s těžkou hemiparézou; naposledy byl bez příznaků před 9 hodinami. CTA prokáže uzávěr M1 a perfuzní CT malý core s významnou zachranitelnou tkání. Jaký další postup je nejvhodnější?",
    "options": [
      "Urgentně posoudit mechanickou trombektomii",
      "Vyloučit reperfuzi jen podle neznámého začátku",
      "Vyčkat na kontrolní nativní CT další den",
      "Považovat malý core za důvod pouze k observaci"
    ],
    "correctIndex": 0,
    "explanation": "Vybraní pacienti s okluzí velké tepny a příznivým zobrazovacím profilem mohou profitovat z trombektomie i v pozdním okně. Neznámý začátek sám není důvod ukončit urgentní posouzení.",
    "source": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
  },
  {
    "id": "advanced-neuro-08",
    "modulePrefix": "s03-",
    "question": "Pacientovi po podezření na akutní CMP chcete podat perorální léky. Je při vědomí a mluví, ale polykání ještě nebylo vyšetřeno. Co má přednost?",
    "options": [
      "Podání tablet s malým douškem vody",
      "Podání rozdrcených tablet v jogurtu",
      "Screening polykání",
      "Test polykání běžnou pevnou stravou"
    ],
    "correctIndex": 2,
    "explanation": "Zachovaná řeč a vědomí nezaručují bezpečné polykání. Screening má předcházet jídlu, tekutinám i perorálním lékům; konzistence bez vyšetření riziko aspirace spolehlivě neřeší.",
    "source": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
  },
  {
    "id": "advanced-neuro-09",
    "modulePrefix": "s05-",
    "question": "Pacient má náhle vzniklou nejhorší bolest hlavy v životě. Kvalitně popsané nativní CT po 10 hodinách je negativní. Podezření na SAK trvá. Který postup odpovídá NICE NG228?",
    "options": [
      "Vyloučit SAK pouze podle negativního nálezu na CT",
      "Uzavřít primární cefaleu po úlevě od analgetika",
      "Nahradit vyšetření likvoru běžným EEG záznamem",
      "Zvážit lumbální punkci nejdříve 12 hodin od začátku"
    ],
    "correctIndex": 3,
    "explanation": "Negativní CT po více než 6 hodinách SAK bezpečně nevylučuje. NICE doporučuje zvážit LP; pro průkaz bilirubinu se čeká alespoň 12 hodin od začátku obtíží. Posuzují se i kontraindikace punkce.",
    "source": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations"
  },
  {
    "id": "advanced-neuro-10",
    "modulePrefix": "s05-",
    "question": "Po negativním pozdním CT pro thunderclap headache je provedena LP 14 hodin od začátku. Který laboratorní nález nejlépe podporuje SAK podle NICE?",
    "options": [
      "Samotný pokles erytrocytů v postupných zkumavkách",
      "Izolovaná mírná proteinorachie bez dalších změn",
      "Zvýšený bilirubin při spektrofotometrii likvoru",
      "Normální počet leukocytů v poslední zkumavce"
    ],
    "correctIndex": 2,
    "explanation": "Bilirubinová xantochromie svědčí pro rozpad krve v likvoru. Samotný pokles erytrocytů mezi zkumavkami není spolehlivé vyloučení SAK a běžné hodnoty bílkoviny či leukocytů jej neřeší.",
    "source": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations"
  },
  {
    "id": "advanced-neuro-11",
    "modulePrefix": "s01-",
    "question": "Generalizované křeče trvají 7 minut a pacient se neprobírá. Glykemie je normální. Který krok má probíhat současně s podporou vitálních funkcí?",
    "options": [
      "Vyčkání na dosažení 30 minut křečí",
      "Podání benzodiazepinu",
      "Transport na CT před podáním antikonvulziva",
      "Vyčkání na EEG potvrzení před léčbou"
    ],
    "correctIndex": 1,
    "explanation": "Konvulzivní status se léčí od 5 minut trvání. Benzodiazepin je první linie; čekání na zobrazování, EEG či starší třicetiminutovou hranici léčbu nebezpečně odkládá.",
    "source": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
  },
  {
    "id": "advanced-neuro-12",
    "modulePrefix": "s01-",
    "question": "Konvulzivní status pokračuje po dvou adekvátních dávkách benzodiazepinu. Probíhá podpora ABC a je zajištěn i.v. vstup. Který postup odpovídá další linii NICE NG217?",
    "options": [
      "Podat i.v. levetiracetam",
      "Opakovat benzodiazepiny bez přechodu na další linii",
      "Podat perorální lamotrigin v běžné zahajovací dávce",
      "Odložit antikonvulziva do definitivního popisu CT"
    ],
    "correctIndex": 0,
    "explanation": "Po dvou dávkách benzodiazepinu se přechází na i.v. druhou linii: levetiracetam, fenytoin nebo valproát podle kontraindikací a protokolu. Při neúspěchu následuje expertní eskalace, ne neomezené opakování první linie.",
    "source": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
  }
];
for (const q of NEUROLOGY_ADVANCED) {
  const mod = NEUROLOGY_DATA.modules.find(m => m.id.startsWith(q.modulePrefix));
  const sourceLink = `<a href="${q.source}" target="_blank" rel="noopener noreferrer">Odborný zdroj</a>`;
  mod.quiz.push({...q, explanation: q.explanation + ' ' + sourceLink});
  mod.recall.scenarios.push({
    title: 'Klinická rozvaha ' + q.id.split('-').pop(), question: q.question,
    answer: q.options[q.correctIndex] + '. ' + q.explanation,
    pearl: sourceLink
  });
}
NEUROLOGY_DATA.meta.totalQuizQuestions = NEUROLOGY_DATA.modules.reduce((n, m) => n + m.quiz.length, 0);
NEUROLOGY_DATA.meta.totalRecallScenarios = NEUROLOGY_DATA.modules.reduce((n, m) => n + m.recall.scenarios.length, 0);
