(() => {
  'use strict';
  const {photos} = window.DERMA_MODULE;
  const cards = window.DERMA_MODULE.cards.map(c => ({...c, ...window.DERMA_LESSONS[c.number]}));
  const practice = window.DERMA_PRACTICE;
  const references = {
    6:[['DermNet · Terminology in dermatology','https://dermnetnz.org/topics/terminology']],
    8:[['DermNet · Topical formulations','https://dermnetnz.org/topics/topical-formulations']],
    16:[['DermNet · Scabies','https://dermnetnz.org/topics/scabies']],
    17:[['DermNet · Tinea corporis','https://dermnetnz.org/topics/tinea-corporis']],
    18:[['DermNet · Cutaneous candidiasis','https://dermnetnz.org/topics/candidiasis-of-the-skin-folds']],
    21:[['DermNet · Erysipelas','https://dermnetnz.org/topics/erysipelas']],
    24:[['DermNet · Lyme disease','https://dermnetnz.org/topics/lyme-disease']],
    25:[['DermNet · Herpes simplex','https://dermnetnz.org/topics/herpes-simplex']],
    26:[['DermNet · Herpes zoster','https://dermnetnz.org/topics/herpes-zoster']],
    28:[['DermNet · Urticaria','https://dermnetnz.org/topics/urticaria-an-overview']],
    29:[['DermNet · Stevens–Johnson syndrome / TEN','https://dermnetnz.org/topics/stevens-johnson-syndrome-toxic-epidermal-necrolysis']],
    30:[['DermNet · Patch tests','https://dermnetnz.org/topics/patch-tests']],
    31:[['DermNet · Patch tests','https://dermnetnz.org/topics/patch-tests']],
    33:[['DermNet · Atopic dermatitis','https://dermnetnz.org/topics/atopic-dermatitis']],
    38:[['DermNet · Psoriasis','https://dermnetnz.org/topics/psoriasis']],
    40:[['DermNet · Pemphigus vulgaris pathology','https://dermnetnz.org/topics/pemphigus-vulgaris-pathology']],
    41:[['DermNet · Bullous pemphigoid','https://dermnetnz.org/topics/bullous-pemphigoid']],
    42:[['DermNet · Dermatitis herpetiformis','https://dermnetnz.org/topics/dermatitis-herpetiformis']],
    48:[['DermNet · Acne vulgaris','https://dermnetnz.org/topics/acne-vulgaris']],
    51:[['DermNet · Venous leg ulcer','https://dermnetnz.org/topics/venous-leg-ulcer']],
    57:[['DermNet · Basal cell carcinoma','https://dermnetnz.org/topics/basal-cell-carcinoma']],
    58:[['DermNet · Melanoma','https://dermnetnz.org/topics/melanoma']],
    62:[['CDC · Syphilis guidelines','https://www.cdc.gov/std/treatment-guidelines/syphilis.htm']],
    63:[['CDC · Syphilis guidelines','https://www.cdc.gov/std/treatment-guidelines/syphilis.htm']],
    69:[['CDC · Gonococcal infections','https://www.cdc.gov/std/treatment-guidelines/gonorrhea.htm']],
    70:[['CDC · Gonococcal infections','https://www.cdc.gov/std/treatment-guidelines/gonorrhea.htm']],
    71:[['CDC · Chlamydial infections','https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm']],
    74:[['DermNet · Linear IgA disease','https://dermnetnz.org/topics/linear-iga-bullous-disease']],
    83:[['DermNet · Direct immunofluorescence','https://dermnetnz.org/topics/direct-immunofluorescence']]
  };
  const comparisons = c => practice.comparisons.filter(x=>x.topics.includes(c.number));
  const caseQuestions = c => practice.cases.filter(x=>x.topics.includes(c.number)).map((x,i)=>({id:c.id+'-case'+i,question:x.q,answer:x.a,section:'Klinický případ'}));
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const richInline = s => esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  function rich(raw){
    const lines = String(raw ?? '').split('\n');
    const out = [];
    let bullets = [];
    const flushBullets = () => {
      if(bullets.length){
        out.push('<ul class="rich-list">' + bullets.map(b => '<li>' + richInline(b) + '</li>').join('') + '</ul>');
        bullets = [];
      }
    };
    for(const line of lines){
      const trimmed = line.trim();
      if(/^[-•]\s+/.test(trimmed)){
        bullets.push(trimmed.replace(/^[-•]\s+/, ''));
      } else if(!trimmed){
        flushBullets();
      } else {
        flushBullets();
        out.push('<p>' + richInline(trimmed) + '</p>');
      }
    }
    flushBullets();
    return out.join('') || '<p></p>';
  }
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const key = 'derma-study-module-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) {}
  const state = {learned:saved.learned || {}, reviews:saved.reviews || {}, topic:cards.some(c=>c.id===saved.topic)?saved.topic:null, tab:'theory', index:0, answer:false, selected:null, mixed:null, mixedIndex:0};
  const save = () => {try {localStorage.setItem(key,JSON.stringify({learned:state.learned,reviews:state.reviews,topic:state.topic}));} catch (_) {}};
  const slideCards = cards.filter(c=>c.sources.length);
  const current = () => cards.find(c=>c.id===state.topic);
  const photo = id => photos.find(p=>p.id===id);
  const imagePath = id => 'images/'+String(id).padStart(3,'0')+'.jpg';
  const displayName = p => cards.find(c=>c.number===p.topic)?.title || 'Nezařazený snímek';
  const questions = c => [
    ...c.quiz.map((q,i)=>({...q,id:c.id+'-v2q'+i,section:'Otázka k zápočtu'}))
  ];
  const activeQuestions = c => state.tab==='cases' ? caseQuestions(c) : questions(c);
  const allQuestions = () => cards.flatMap(c=>[...questions(c),...caseQuestions(c)].map(q=>({...q,topic:c.id})));
  const due = q => !state.reviews[q.id] || state.reviews[q.id].next <= Date.now();
  function visibleCards(){
    const scope = $('scope').value, term = norm($('search').value.trim());
    return cards.filter(c=>(scope==='all' || (scope==='slides'?c.sources.length>0:c.sources.length===0)) && (!term || norm([c.title,c.section,...c.keywords,...Object.values(c.content)].join(' ')).includes(term)));
  }
  function progress(){
    const n = cards.filter(c=>state.learned[c.id]).length;
    const percent = Math.round(n/cards.length*100);
    $('percent').textContent=percent+' %'; $('bar').style.width=percent+'%';
    $('progress-label').textContent=n+' z '+cards.length+' témat zvládnuto';
  }
  function list(){
    const items=visibleCards(), groups=new Map();
    items.forEach(c=>{if(!groups.has(c.section))groups.set(c.section,[]);groups.get(c.section).push(c);});
    $('topic-list').innerHTML=items.length ? [...groups].map(([section,cs])=>
      '<div class="group-title">'+esc(section)+'</div>'+cs.map(c=>'<button class="topic '+(c.id===state.topic&&!state.mixed?'selected':'')+'" data-topic="'+esc(c.id)+'"><span class="dot '+(state.learned[c.id]?'done':'')+'"></span><span>'+esc(c.title)+'</span></button>').join('')
    ).join('') : '<p class="empty">Žádné téma neodpovídá hledání.</p>';
  }
  function selectTopic(id){
    if(!cards.some(c=>c.id===id))return;
    state.topic=id;state.tab='theory';state.index=0;state.answer=false;state.selected=null;state.mixed=null;
    $('side-content').classList.remove('open');save();render();
    if(innerWidth<=640)$('main').scrollIntoView({behavior:'smooth'});
  }
  function thumb(id){
    return '<button class="thumb" data-photo="'+id+'"><img loading="lazy" src="'+imagePath(id)+'" alt="Snímek '+id+'">Snímek '+id+'</button>';
  }
  function comparisonTables(c){
    return comparisons(c).map(t=>'<section class="section comparison"><h3>'+esc(t.title)+'</h3><div class="table-wrap"><table><thead><tr>'+t.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>').join('');
  }
  function theory(c){
    const sectionClass = label => label==='Zkoušková past'?'pitfall':(label==='Princip léčby a význam'?'treatment':'');
    return Object.entries(c.content).map(([label,value])=>'<section class="section '+sectionClass(label)+'"><h3>'+esc(label)+'</h3>'+rich(value)+'</section>').join('')+
      comparisonTables(c)+
      (references[c.number]?'<section class="section"><h3>Ověření vybraných údajů</h3>'+references[c.number].map(([label,url])=>'<p><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a></p>').join('')+'</section>':'')+
      (c.sources.length?'<section class="section"><h3>Snímky z přednášky</h3><p class="muted">Otevři si obrazový materiál. Přiřazení snímků je orientační.</p><div class="source-row">'+c.sources.filter(id=>!photo(id)?.duplicateOf).map(thumb).join('')+'</div></section>':'<p class="muted">Doplňkové téma.</p>');
  }
  function summary(c){
    return '<p class="muted">Rychlé zopakování hlavních bodů. Podrobnosti najdeš v teorii.</p><ul class="summary-list">'+c.summary.map(x=>'<li><strong>'+esc(x.label)+'</strong><br>'+richInline(x.text)+'</li>').join('')+'</ul>'+
      (c.sources.length?'<button class="outline" data-sources="'+c.number+'">Prohlédnout snímky</button>':'');
  }
  function recall(c){
    const qs=state.mixed || activeQuestions(c);
    const i=state.mixed?state.mixedIndex:state.index;
    const q=qs[i];
    if(!q)return '<p>Žádné otázky k procvičení.</p>';
    let options='';
    if(q.options?.length){
      options=q.options.map((o,n)=>'<button class="option '+(state.answer?(n===q.correct?'correct':n===state.selected?'wrong':''):'')+'" data-option="'+n+'" '+(state.answer?'disabled':'')+'>'+esc(o)+'</button>').join('');
    }
    const previous=state.reviews[q.id];
    return '<div class="question"><div class="kicker">Otázka '+(i+1)+' z '+qs.length+(q.section?' · '+esc(q.section):'')+'</div>'+
      (state.mixed?'<p class="muted">'+esc(cards.find(x=>x.id===q.topic)?.title || '')+'</p>':'')+
      '<h3>'+esc(q.question)+'</h3><p class="muted">Nejprve si odpověď vybav vlastními slovy.</p>'+options+
      (state.answer?'<div class="answer"><strong>Odpověď</strong>'+rich(q.answer)+'</div><p class="muted">Jak dobře sis odpověď vybavil/a?</p><div class="ratings"><button class="outline" data-rate="0">Ještě neumím</button><button class="outline" data-rate="1">Částečně</button><button class="primary" data-rate="2">Umím</button></div>':
      (!q.options?.length?'<button class="primary" data-reveal>Odhalit odpověď</button>':'<p class="muted">Vyber možnost pro zobrazení vysvětlení.</p>'))+
      (previous?'<p class="muted">Poslední hodnocení · '+['Ještě neumím','Částečně','Umím'][previous.rating]+'</p>':'')+'</div>'+
      '<div class="nav"><button class="outline" data-prev-q '+(i===0?'disabled':'')+'>← Předchozí</button><button class="outline" data-next-q '+(i===qs.length-1?'disabled':'')+'>Další →</button></div>';
  }
  function render(){
    progress();list();
    const c=current();
    if(state.mixed){
      $('workspace').innerHTML='<article class="lesson"><div class="kicker">Smíšené procvičování</div><h2>Opakování splatných otázek</h2>'+recall(c)+'<div class="topic-actions"><button class="outline" data-end-mixed>Ukončit opakování</button></div></article>';return;
    }
    if(!c){$('workspace').innerHTML='<article class="lesson"><h2>Vyber si téma</h2><p>Začni v seznamu okruhů nebo vyhledej pojem.</p></article>';return;}
    const tabs=[['theory','1 · Teorie'],['recall','2 · Active recall'],...(caseQuestions(c).length?[['cases','Případy']]:[]),['summary','3 · Shrnutí']];
    const order=visibleCards(), pos=order.findIndex(x=>x.id===c.id);
    $('workspace').innerHTML='<article class="lesson"><div class="kicker">'+esc(c.section)+'</div><h2>'+esc(c.title)+'</h2>'+
      '<div class="tabs" role="tablist">'+tabs.map(([id,label])=>'<button role="tab" aria-selected="'+(state.tab===id)+'" class="tab '+(state.tab===id?'active':'')+'" data-tab="'+id+'">'+label+'</button>').join('')+'</div>'+
      (state.tab==='theory'?theory(c):state.tab==='summary'?summary(c):recall(c))+
      '<div class="topic-actions"><button class="'+(state.learned[c.id]?'outline':'primary')+'" data-learn>'+(state.learned[c.id]?'✓ Téma zvládnuto':'Označit téma jako zvládnuté')+'</button>'+
      (state.tab==='theory'||state.tab==='summary'?'<button class="outline" data-start-recall>Procvičit téma →</button>':'')+'</div>'+
      '<div class="nav"><button class="outline" data-adj="-1" '+(pos<=0?'disabled':'')+'>← Téma</button><span class="muted">'+(pos>=0?(pos+1)+' / '+order.length:'')+'</span><button class="outline" data-adj="1" '+(pos<0||pos>=order.length-1?'disabled':'')+'>Téma →</button></div></article>';
  }
  function modal(title,html){
    $('modal-title').textContent=title;$('modal-body').innerHTML=html;
    if(!$('modal').open)$('modal').showModal();
  }
  function showPhoto(id){
    const p=photo(id);if(!p)return;
    const c=cards.find(x=>x.number===p.topic);
    modal('Snímek '+id,'<img class="full-image" src="'+imagePath(id)+'" alt="Původní přednáškový snímek">'+
      (p.note?'<details><summary>Pracovní poznámka ke snímku</summary><p class="answer">'+esc(p.note)+'</p></details>':'')+
      '<p class="muted">Původní soubor '+esc(p.name)+'</p><div class="topic-actions">'+
      (c?'<button class="primary" data-open-topic="'+esc(c.id)+'">Otevřít téma</button>':'')+
      '<button class="outline" data-photo="'+Math.max(1,id-1)+'" '+(id===1?'disabled':'')+'>←</button><button class="outline" data-photo="'+Math.min(photos.length,id+1)+'" '+(id===photos.length?'disabled':'')+'>→</button>'+
      '<button class="outline" data-gallery>Galerie</button></div>');
  }
  function gallery(){
    const visiblePhotos = photos.filter(p => !p.duplicateOf);
    modal('Galerie přednáškových snímků','<p class="muted">'+visiblePhotos.length+' unikátních snímků ze složky prezentace_prednasky (duplicity skryty).</p><div class="gallery-grid">'+visiblePhotos.map(p=>'<button class="thumb" data-photo="'+p.id+'"><img loading="lazy" src="'+imagePath(p.id)+'" alt="Snímek '+p.id+'">'+p.id+' · '+esc(displayName(p))+'</button>').join('')+'</div>');
  }
  function resetQuestion(){state.answer=false;state.selected=null;}
  function changeQuestion(delta){
    const max=(state.mixed || activeQuestions(current())).length-1;
    if(state.mixed)state.mixedIndex=Math.max(0,Math.min(max,state.mixedIndex+delta));
    else state.index=Math.max(0,Math.min(max,state.index+delta));
    resetQuestion();render();
  }
  function startMixed(){
    const seen=new Set();
    const pool=allQuestions().filter(q=>due(q) && !seen.has(q.question) && seen.add(q.question));
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    if(!pool.length){modal('Opakování','<p>Žádná otázka teď nečeká na opakování.</p>');return;}
    state.mixed=pool.slice(0,20);state.mixedIndex=0;resetQuestion();render();$('workspace').scrollIntoView({behavior:'smooth'});
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    const d=b.dataset;
    if(d.topic)selectTopic(d.topic);
    else if(d.tab){state.tab=d.tab;state.index=0;resetQuestion();render();}
    else if('startRecall' in d){state.tab='recall';state.index=0;resetQuestion();render();}
    else if('learn' in d){if(state.learned[state.topic])delete state.learned[state.topic];else state.learned[state.topic]=true;save();render();}
    else if(d.adj){const list=visibleCards(),i=list.findIndex(c=>c.id===state.topic);if(list[i+Number(d.adj)])selectTopic(list[i+Number(d.adj)].id);}
    else if('reveal' in d){state.answer=true;render();}
    else if(d.option!==undefined&&!state.answer){state.selected=Number(d.option);state.answer=true;render();}
    else if(d.rate!==undefined){
      const qs=state.mixed || activeQuestions(current()),q=qs[state.mixed?state.mixedIndex:state.index],rating=Number(d.rate);
      state.reviews[q.id]={rating,next:Date.now()+[0,86400000,259200000][rating]};save();
      const i=state.mixed?state.mixedIndex:state.index;
      if(i<qs.length-1)changeQuestion(1);
      else if(state.mixed){state.mixed=null;state.tab='summary';resetQuestion();render();modal('Opakování dokončeno','<p>Hodnocení je uloženo v tomto prohlížeči.</p>');}
      else {state.tab='summary';state.index=0;resetQuestion();render();}
    }
    else if('prevQ' in d)changeQuestion(-1);
    else if('nextQ' in d)changeQuestion(1);
    else if('endMixed' in d){state.mixed=null;state.tab='theory';resetQuestion();render();}
    else if(d.photo)showPhoto(Number(d.photo));
    else if('gallery' in d)gallery();
    else if(d.sources){const c=cards.find(x=>x.number===Number(d.sources));if(c)modal('Snímky · '+c.title,'<div class="source-row">'+c.sources.map(thumb).join('')+'</div>');}
    else if(d.openTopic){$('modal').close();if(!slideCards.some(c=>c.id===d.openTopic))$('scope').value='all';$('search').value='';selectTopic(d.openTopic);}
  });
  $('close').onclick=()=>$('modal').close();
  $('gallery').onclick=gallery;
  $('review-all').onclick=startMixed;
  $('search').oninput=list;$('scope').onchange=list;
  $('mobile-menu').onclick=()=>$('side-content').classList.toggle('open');
  if(!state.topic)state.topic='derma-6';
  if(!slideCards.some(c=>c.id===state.topic))$('scope').value='all';
  render();
})();
