'use strict';

const $ = selector => document.querySelector(selector);
const app = $('#app'), modal = $('#modal');
const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const btn = (act, label, cls='', val='') =>
  `<button type="button" class="${cls}" data-act="${act}" data-val="${esc(val)}">${label}</button>`;
const labeled = (act, symbol, label, val='') =>
  `<button class="icon" title="${esc(label)}" aria-label="${esc(label)}" data-act="${act}" data-val="${esc(val)}">${icon(symbol)}</button>`;
const block = content => `<section class="panel">${content}</section>`;
const bar = (n,total) => `<progress value="${n}" max="${total}" aria-label="Fortschritt"></progress>`;
const head = (title, line='', back='') => `<div class="pagehead">
  ${back ? labeled(back,'back','Zurück') : ''}<div><h1>${esc(title)}</h1>${line ? `<p>${esc(line)}</p>` : ''}</div></div>`;
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function shuffled(arr) {
  const copy = [...arr];
  for (let j=copy.length-1; j>0; j--) {
    const k = Math.floor(Math.random()*(j+1));
    [copy[k],copy[j]] = [copy[j],copy[k]];
  }
  return copy;
}
function dateKey(offset=0) {
  const d = new Date();
  d.setDate(d.getDate()+offset);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
function prettyDate(key, weekday=false) {
  return new Date(key+'T12:00:00').toLocaleDateString('de-DE', {
    day:'numeric', month:'long', weekday:weekday?'long':undefined
  });
}
let noticeTimer;
function notify(msg) {
  const el = $('#notice');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=> el.hidden=true, 5500);
}
function showDialog(title, content) {
  modal.innerHTML = `<div class="between"><h2 id="modal-title">${esc(title)}</h2>${labeled('close','close','Schließen')}</div>${content}<div id="modal-note" role="status"></div>`;
  if (!modal.open) modal.showModal();
}
function message(msg) {
  if (modal.open) $('#modal-note').textContent = msg;
  else notify(msg);
}
function input(id, label, {area=false, value='', placeholder='', es=false}={}) {
  const tag = area?'textarea':'input';
  return `<label class="field" for="${id}">${esc(label)}</label>
    <${tag} id="${id}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"
    ${es?'lang="es"':''} placeholder="${esc(placeholder)}"${area? '>'+esc(value)+'</textarea>' : ' value="'+esc(value)+'">'}
    <div class="letters" data-field="${id}">${Array.from('áéíóúñ¿¡').map(c=>btn('letter',c,'',c)).join('')}</div>`;
}
function select(id,label,options,selected) {
  return `<label class="field">${esc(label)}<select id="${id}">${options.map(([key,text])=>
    `<option value="${esc(key)}" ${String(key)===String(selected)?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
}
const KEY = 'vamos.spanisch.v1';
const INTERVALS = [1,3,7,14,30,90];
const MODES = ['Anfänger','Standard','Profi'];
const modeText = [
  'Wähle die passende Übersetzung oder ordne Satzbausteine.',
  'Nutze Karteikarten und tippe kurze Antworten mit Fehlertoleranz ein.',
  'Übersetze ohne Hilfen und schreibe Hör-Diktate. Akzente zählen.'
];
const verbs = Object.keys(VERBS);
const persons = t => t===7 ? COMMANDS : PERSONS;
const forms = (v,t) => VERBS[v][t+1].split('|');
const verbKey = (v,t,p) => 'v.'+v+'.'+t+'.'+p;
const basics = new Map();
LESSONS.forEach((lesson,i) => lesson.cards.forEach((card,j)=>basics.set('l.'+i+'.'+j, card)));
const verbCards = new Map();
verbs.forEach(v=>TENSES.forEach((tense,t)=>forms(v,t).forEach((form,p)=>{
  verbCards.set(verbKey(v,t,p), [form, v, tense, persons(t)[p]]);
})));
const initial = () => ({
  version:1, mode:1, limit:15, unlock:false, best:LESSONS.map(()=>0),
  days:{}, weak:{}, memory:{}, own:[], texts:[], resume:null
});
const integer = (n,min=0,max=Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n>=min && n<=max;
const record = obj => !!obj && typeof obj==='object' && !Array.isArray(obj);
const validDate = s => typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s+'T12:00:00'));
const filled = str => typeof str==='string' && !!str.trim();
function validate(s) {
  const assert = ok => { if (!ok) throw Error('Ungültiges Vamos-Backup oder unbekannte Version.'); };
  assert(record(s) && s.version===1 && integer(s.mode,0,2) && integer(s.limit,1,100) && typeof s.unlock==='boolean');
  assert(Array.isArray(s.best) && s.best.length===16 && s.best.every(x=>integer(x,0,100)));
  assert(Array.isArray(s.own) && s.own.every(x=>record(x) && [x.es,x.de,x.deck].every(filled)));
  assert(Array.isArray(s.texts) && s.texts.every(x=>record(x) && filled(x.title) && filled(x.body)));
  assert([s.days,s.memory,s.weak].every(record));
  Object.entries(s.days).forEach(([d,a])=>assert(validDate(d) && record(a) && integer(a.n) && integer(a.ok,0,a.n) && integer(a.reviews,0,a.n)));
  const keys = new Set([...basics.keys(), ...s.own.map((_,i)=>'c.'+i)]);
  Object.entries(s.memory).forEach(([id,m])=>assert(keys.has(id) && record(m) && validDate(m.due) && integer(m.step,-1,5)));
  Object.entries(s.weak).forEach(([id,n])=>assert((keys.has(id)||verbCards.has(id)) && integer(n,1)));
  for (const id of keys) {
    if (id.startsWith('c.') || s.best[Number(id.split('.')[1])]>=80) assert(Object.hasOwn(s.memory,id));
  }
  const r = s.resume;
  if (r!==null) {
    assert(record(r) && integer(r.lesson,0,15) && ['intro','learn','mix'].includes(r.phase) &&
      integer(r.pos,0,9) && integer(r.score,0,r.pos) && typeof r.retry==='boolean');
    assert(Array.isArray(r.order) && r.order.length===10 && new Set(r.order).size===10 &&
      r.order.every(k=>basics.has(k) && k.startsWith('l.'+r.lesson+'.')));
  }
  return s;
}
let state = initial(), storageWarning = false;
try {
  const saved = localStorage.getItem(KEY);
  if (saved) state = validate(JSON.parse(saved));
} catch {
  storageWarning = true;
  notify('Lokale Daten nicht lesbar. Bitte prüfe den Speicher und dein Backup.');
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    storageWarning=false;
  } catch {
    storageWarning=true;
    message('Speichern fehlgeschlagen. Bitte exportiere jetzt ein Backup und prüfe den freien Speicher.');
  }
}
function card(id) {
  if (basics.has(id)) return basics.get(id);
  if (verbCards.has(id)) return verbCards.get(id);
  const x = state.own[Number(id.slice(2))];
  return [x.es,x.de,x.es,x.de];
}
const today = () => state.days[dateKey()] || {n:0,ok:0,reviews:0};
const total = field => Object.values(state.days).reduce((n,d)=>n+d[field],0);
const completed = i => state.best[i]>=80;
const available = i => state.unlock || !i || completed(i-1) || completed(i);
const lessonKeys = i => LESSONS[i].cards.map((_,j)=>'l.'+i+'.'+j);
function currentLesson() {
  const i = state.best.findIndex(x=>x<80);
  return state.resume?.lesson ?? (i<0?15:i);
}
function level() {
  const i = state.best.findIndex(x=>x<80);
  return i<0 ? 'B2' : i>=12 ? 'B1' : i>=8 ? 'A2' : i>=3 ? 'A1' : 'A0';
}
function streak() {
  let n=0, offset=today().n?0:-1;
  while (state.days[dateKey(offset--)]?.n) n++;
  return n;
}
function due() {
  const now=dateKey();
  return Object.keys(state.memory).filter(id=>state.memory[id].due<=now)
  .sort((a,b)=>state.memory[a].due.localeCompare(state.memory[b].due) || (state.weak[b]||0)-(state.weak[a]||0))
  .slice(0, Math.max(0,state.limit-today().reviews));
}
const weakIds = () => Object.keys(state.weak).sort((a,b)=>state.weak[b]-state.weak[a]);
function track(id, ok, review) {
  const day = today();
  day.n++;
  if (ok) {
    day.ok++;
    if (state.weak[id]>1) state.weak[id]--;
    else delete state.weak[id];
  } else state.weak[id]=(state.weak[id]||0)+1;
  if (review) {
    day.reviews++;
    const m = state.memory[id];
    m.step = ok ? Math.min(m.step+1, 5) : 0;
    m.due = dateKey(INTERVALS[m.step]);
  }
  state.days[dateKey()]=day;
  save();
}

// Nur lokale Stimmen verwenden, damit auch eigene Texte auf dem Gerät bleiben.
const synth = window.speechSynthesis;
let voice, utterance, speechId=0;
const voiceHelp = 'Keine lokale spanische Stimme verfügbar. Lade auf dem iPhone unter Einstellungen → Bedienungshilfen → Lesen & Sprechen (Gesprochene Inhalte) → Stimmen eine spanische Stimme und öffne Vamos neu.';
function refreshVoice() {
  const list = (synth?.getVoices()||[]).filter(v=>v.localService!==false);
  const lang = v=>v.lang.toLowerCase().replace('_','-');
  voice = list.find(v=>lang(v)==='es-es') || list.find(v=>lang(v)==='es-mx') ||
    list.find(v=>/^es(-|$)/.test(lang(v)));
  if ($('#voice')) $('#voice').textContent=voice ? voice.name+' · '+voice.lang : voiceHelp;
  return voice;
}
synth?.addEventListener?.('voiceschanged',refreshVoice);
refreshVoice();
function silence() {
  speechId++;
  synth?.cancel();
  utterance=null;
}
function speak(text,rate=1,done) {
  silence();
  const id = speechId;
  if (!refreshVoice() || !window.SpeechSynthesisUtterance) {
    message(voiceHelp);
    return false;
  }
  try {
    utterance = new SpeechSynthesisUtterance(text);
    utterance.voice=voice;
    utterance.lang=voice.lang;
    utterance.rate=rate;
    utterance.onend=()=>{ if (id===speechId) done?.(); };
    utterance.onerror=()=>{ if (id===speechId) message('Vorlesen fehlgeschlagen. Prüfe die installierte Stimme und die Lautstärke.'); };
    synth.speak(utterance);
    return true;
  } catch {
    message(voiceHelp);
    return false;
  }
}
function player(text, action='say') {
  return `<div class="row sound">${btn(action,icon('sound')+' 1,0×','',text)}${btn(action+'Slow',icon('sound')+' 0,7×','',text)}</div>`;
}

let page='home', currentDay=dateKey(), session, question, filter={level:0,t:0,v:'hablar'}, reader;
let offline='Offline-Speicher wird vorbereitet.';
function render(tab, content, keep=false) {
  const y = window.scrollY;
  page=tab;
  silence();
  document.querySelectorAll('header [data-act]:not(.brand)').forEach(el=>{
    if (el.dataset.act===page) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  app.innerHTML=(storageWarning?'<p class="warning">Speicherproblem – bitte ein Backup exportieren.</p>':'')+content;
  if (!keep) app.focus({preventScroll:true});
  window.scrollTo(0,keep?y:0);
}
function art(type) {
  const paths = {
    deck:'<g transform="rotate(-17 26 26)"><rect x="7" y="6" width="30" height="38" rx="6" fill="#309e91"/></g><g transform="rotate(10 26 26)"><rect x="16" y="8" width="31" height="39" rx="6" fill="#6ee3c3"/><path stroke="#155954" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round" d="m25 28 5 5 9-11"/></g>',
    drill:'<circle cx="24" cy="29" r="21" fill="#ffa936"/><circle cx="24" cy="29" r="15" fill="#392436"/><circle cx="24" cy="29" r="10" fill="#ffb747"/><circle cx="24" cy="29" r="4" fill="#392436"/><path d="M24 29 44 9" stroke="#ffe0a2" stroke-width="3.4" stroke-linecap="round"/><path d="m36 17 1-9 10-7-1 7 7-1-8 10Z" fill="#ffdc8c"/>',
    verb:'<g transform="rotate(-8,26,26)"><path d="M4 13Q14 8 26 15 37 8 49 13v32q-10-4-23 2-12-6-22-2Z" fill="#8061cd"/><path d="M4 9Q14 4 26 11 37 4 49 9v32q-10-4-23 2-12-6-22-2Z" fill="#c4a4ff"/><path d="M26 11v32q-12-6-22-2V9Q14 4 26 11" fill="#a081ef"/><path stroke="#5b3e92" stroke-linecap="round" stroke-width="2.6" d="m11 18 9 2m-9 6 9 2m13-8 9-2m-9 10 9-2"/></g>'
  };
  return `<svg class="spot" aria-hidden="true" viewBox="0 0 54 54">${paths[type]}</svg>`;
}
function quick(act,type,title,info) {
  return btn(act,art(type)+`<span><b>${title}</b><small>${info}</small></span>`+icon('next'),'quick panel');
}
function home() {
  const i=currentLesson(), n=today().reviews, k=state.limit, w=weakIds().length, d=due().length;
  const s=streak(), finished=state.best.every(x=>x>=80);
  currentDay=dateKey();
  render('home',`<div class="greeting between">
    <div><h1>¡Hola!<svg aria-hidden="true" viewBox="0 0 36 36"><path d="m6 15 4-11m6 17 11-10m-5 19 11-2" stroke="#ffc253" stroke-width="4" stroke-linecap="round"/></svg></h1>
    <p>${prettyDate(currentDay,true)}</p></div>
    <div class="badges"><span><strong>${level()}</strong> Niveau</span><span>${icon('flame')} ${s} ${s===1?'Tag':'Tage'} Streak</span></div>
    </div>
    <div class="feature">
      <section class="hero">
        ${$('#coast').innerHTML}
        <div class="hero-copy">
          <div class="eyebrow"><i></i> Lektion ${i+1} von 16</div>
          <h2 class="${LESSONS[i].title.length>29?'long':''}">${LESSONS[i].title}</h2>
          ${btn('resume',(finished&&!state.resume?'Lektion wiederholen':'Lernpfad fortsetzen')+icon('arrow'),'primary')}
        </div>
      </section>
      <section class="panel sprint"><div class="between"><h2>${icon('bolt')} Tages-Sprint</h2>${labeled('limit','tune','Tageslimit ändern')}</div>
        <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${Math.min(n/k,1)*100} 100"/></svg>
        <span><b>${n}</b> / ${k}<small>Karten</small></span></div>
        <p>${n>=k?'Tagesziel erreicht!':d?d+' '+(d===1?'Karte':'Karten')+' bereit':!Object.keys(state.memory).length?'Karten ab Lektion 1':'Heute ist alles erledigt.'}</p>
      </section>
    </div>
    <h2 class="section-title">Schnellstart</h2>
    <div class="trio">
      ${quick('review','deck','Fällige Karten üben',d===1?'1 Karte fällig':d+' Karten fällig')}
      ${quick('weak','drill','Schwachstellen-Drill',w===1?'1 Schwachstelle':w+' Schwachstellen')}
      ${quick('startDrill','verb','Verben trainieren',LEVELS[filter.level]+' · '+TENSES[filter.t])}
    </div>
    <div class="between section-title"><h2>Dein Lernpfad</h2>${btn('path','Alle Lektionen '+icon('arrow'),'text')}</div>
    <div class="stages">${STAGES.map(([name,range],j)=>{
      const count=state.best.slice(j*4,j*4+4).filter(n=>n>=80).length;
      return btn('stage',`<div class="between"><span>Stufe ${j+1} · ${range}</span>${count===4?icon('check'):!available(j*4)?icon('lock'):icon('path')}</div>
      <b>${['Einstieg','Alltag & Schule','Vergangenheit','Fortgeschritten'][j]}</b>${bar(count,4)}<small>${count} von 4 Lektionen</small>`,'panel stage '+(Math.floor(i/4)===j?'active':''),j);
    }).join('')}</div>`);
}
function path(stage='') {
  render('path',head('Lernpfad','16 Lektionen · Ab 80 % geht es weiter.')+STAGES.map(([name,range],j)=>
    `<section class="group" id="stage${j}"><small>STUFE ${j+1} · ${range}</small><h2>${name}</h2>
      ${block(LESSONS.slice(j*4,j*4+4).map((l,k)=>{
        const i=j*4+k, active=state.resume?.lesson===i;
        return btn('lesson',`<span class="number">${i+1}</span><b>${l.title}</b><small>${active?'Weiter':state.best[i]?state.best[i]+' %':''}</small>${icon(completed(i)?'check':available(i)?'next':'lock')}`,
          'line '+(available(i)?completed(i)?'done':'':'locked'),i);
      }).join(''))}</section>`).join(''));
  if (stage!=='') $('#stage'+stage)?.scrollIntoView();
}
function lesson(i) {
  if (!available(i)) return notify('Erreiche in Lektion '+i+' mindestens 80 % oder entsperre alle Lektionen in den Einstellungen.');
  if (state.resume?.lesson!==i) {
    state.resume={lesson:i,phase:'intro',pos:0,score:0,order:lessonKeys(i),retry:false};
    save();
  }
  const r=state.resume, l=LESSONS[i];
  const heading=head(l.title,'Lektion '+(i+1)+' · '+STAGES[Math.floor(i/4)][1],'path');
  if (r.phase==='intro') {
    const ref=l.numbers ? `<details><summary>Zahlen von 0 bis 100</summary><div class="numbers">${l.numbers.map((word,n)=>btn('say',n+' · '+word,'',word)).join('')}</div></details>`:'';
    render('path',heading+block(`<div class="eyebrow">1 / 3 · Verstehen</div><p class="rule">${l.rule}</p>
      ${l.examples.map(([es,de])=>`<div class="example"><strong lang="es">${es}</strong><p>${de}</p></div>`).join('')}
      ${ref}${btn('learn','Lernkarten starten '+icon('arrow'),'primary full')}`));
  } else if (r.phase==='learn') {
    const [es,de,s,t]=l.cards[r.pos];
    render('path',heading+block(`<div class="between"><div class="eyebrow">2 / 3 · Hören & lernen</div><small>${r.pos+1} / 10</small></div>
      ${bar(r.pos+1,10)}
      <div class="center"><h2 lang="es">${es}</h2><p>${de}</p>${player(es)}</div>
      <div class="example"><strong lang="es">${s}</strong><p>${t}</p>${player(s)}</div>
      <div class="between controls">${btn('prevCard',icon('back')+' Zurück')}${btn('nextCard',(r.pos===9?'Üben':'Weiter')+icon('arrow'),'primary')}</div>`));
  } else lessonQuiz();
}
function lessonQuiz() {
  const r=state.resume;
  session={kind:'lesson',title:LESSONS[r.lesson].title,tab:'path',back:'path'};
  const type = r.retry||r.pos<3?'choice':r.pos<5?'tiles':r.pos<8?'gap':'typing';
  ask(r.order[r.pos],type);
}
function advanceLesson(ok) {
  const r=state.resume;
  if (!r.retry && !ok) {
    r.retry=true;
  } else {
    if (!r.retry) r.score++;
    r.retry=false;
    r.pos++;
  }
  if (r.pos<10) {
    save();
    return lessonQuiz();
  }
  const i=r.lesson, result=10*r.score, passed=result>=80;
  state.best[i]=Math.max(result,state.best[i]);
  if (passed) {
    for (const id of lessonKeys(i)) state.memory[id] ??= {step:0,due:dateKey(1)};
  }
  state.resume=null;
  save();
  render('path',head('Lektion '+(i+1),'','path')+block(`<div class="center">
    <div class="eyebrow">${passed?'¡Muy bien!':'Noch eine Runde'}</div><h2>${result} %</h2>
    <p>${r.score} von 10 im ersten Versuch richtig.</p>
    <p>${passed?'Alle zehn Karten sind im Tresor. Neue Karten werden morgen fällig.':'Ab acht richtigen Antworten ist die Lektion geschafft.'}</p>
    ${passed&&i<15?btn('lesson','Nächste Lektion '+icon('arrow'),'primary full',i+1):''}
    ${btn('lesson','Lektion wiederholen','full',i)}${btn('home','Heute','text full')}</div>`));
}

function modePicker() {
  return `<div class="segmented">${MODES.map((m,i)=>btn('mode',m,state.mode===i?'selected':'',i)).join('')}</div>
    <p class="hint">${modeText[state.mode]}</p>`;
}
function vault() {
  const d=due().length;
  const decks=[...new Set(state.own.map(x=>x.deck))];
  const entry=(id,name,ids)=>btn('deck',icon('cards')+`<b>${esc(name)}</b><small>${ids.length}</small>`+icon('next'),'line',id);
  const own=decks.map((name,i)=>entry('c.'+i,name,deckIds('c.'+i))).join('');
  const built=LESSONS.map((l,i)=>completed(i)?entry('l.'+i,l.title,deckIds('l.'+i)):'').join('');
  render('vault',head('Vokabel-Tresor',Object.keys(state.memory).length+' Karten · '+d+' im heutigen Sprint')+
    block(`<h2>Wiederholen</h2>${modePicker()}
      ${btn('review','Fällige Karten üben '+icon('arrow'),'primary full')}
      ${btn('weak','Schwachstellen-Drill · '+weakIds().length,'full')}
      <details><summary>Wann wiederhole ich?</summary>
        <p>Neue Lektionskarten kommen morgen, eigene Karten sofort. Bei Erfolg wächst der Abstand auf 1, 3, 7, 14, 30 und 90 Tage. Danach bleibt er bei 90 Tagen. Fehler setzen ihn auf einen Tag zurück.</p>
        <p>Der Sprint zeigt täglich höchstens ${state.limit} fällige Karten. Frei üben verändert den Termin nicht.</p></details>`)+
    `<div class="between section-title"><h2>Eigene Decks</h2>${btn('import',icon('plus')+' Schul-Import','text')}</div>`+
    block(own||'<p>Füge Vokabeln aus deiner Schulliste hinzu oder speichere Wörter im Studio.</p>')+
    '<h2 class="section-title">Aus dem Lernpfad</h2>'+block(built||btn('resume','Erste Lektion beginnen '+icon('arrow'),'text')));
}
function deckName(k) {
  const [kind,n]=k.split('.');
  return kind==='l'?LESSONS[n].title:[...new Set(state.own.map(x=>x.deck))][n];
}
function deckIds(k) {
  if (k.startsWith('l.')) return lessonKeys(Number(k.slice(2)));
  const name=deckName(k);
  return state.own.flatMap((x,i)=>x.deck===name?['c.'+i]:[]);
}
function deck(k) {
  const ids=deckIds(k);
  render('vault',head(deckName(k),ids.length+' Karten · '+MODES[state.mode],'vault')+
    btn('free','Frei üben '+icon('play'),'primary',k)+
    block(ids.map(id=>{
      const [es,de]=card(id);
      return `<div class="example"><strong lang="es">${esc(es)}</strong><p>${esc(de)}</p>
      <small>Fällig am ${prettyDate(state.memory[id].due)}</small>${player(es)}</div>`;
    }).join('')));
}
function verbPage() {
  const {level,t,v}=filter;
  const choices=TENSES.flatMap((name,j)=>TENSE_LEVEL[j]===level?[[j,name]]:[]);
  render('verbs',head('Verbtrainer','18 Verben · 9 Zeitformen und Konstruktionen')+
    block(`<div class="segmented">${LEVELS.map((name,i)=>btn('verbLevel',name,level===i?'selected':'',i)).join('')}</div>
    <div class="columns">${select('tense','Zeitform',choices,t)}${select('verb','Verb',verbs.map(x=>[x,x+' · '+VERBS[x][0]]),v)}</div>
    <div class="conjugations">${forms(v,t).map((text,p)=>`<div class="between"><span>${persons(t)[p]}</span>
      <strong lang="es">${text.replace('/',' / ')}</strong>${labeled('say','sound','Anhören',text.split('/')[0])}</div>`).join('')}</div>
    ${t===7?'<p class="hint">Bejahte Aufforderungen. Bei poder und saber sind sie selten. Bei ir sind vamos und vayamos möglich.</p>':''}
    <h2 class="section-title">Endlos-Drill</h2><p class="hint">Fehler werden häufiger abgefragt. Du kannst jederzeit aufhören.</p>
    ${btn('startDrill','Alle Verben · '+TENSES[t]+' '+icon('play'),'primary full')}
    ${btn('startDrill','Nur „'+v+'“ üben','full',v)}
    ${btn('weakVerbs','Schwierige Formen · '+weakIds().filter(id=>verbCards.has(id)).length,'full')}`));
}
function startDrill(single='') {
  const keys=(single?[single]:verbs).flatMap(v=>persons(filter.t).map((_,p)=>verbKey(v,filter.t,p)));
  session={kind:'drill',tab:'verbs',back:'verbs',title:'Endlos-Drill',keys,pos:0,score:0};
  nextDrill();
}
function nextDrill() {
  const choices=session.keys.filter(id=>id!==session.last);
  const hard=choices.filter(id=>state.weak[id]);
  const id=pick(hard.length && Math.random()<0.65 ? hard : choices);
  session.last=id;
  ask(id,'verb');
}
function startSet(kind,k='') {
  const review=kind==='review', free=kind==='free', verbsOnly=kind==='weakVerbs';
  const keys=review?due():free?shuffled(deckIds(k)):weakIds().filter(id=>!verbsOnly||verbCards.has(id)).slice(0,state.limit);
  if (!keys.length) {
    const next=Object.values(state.memory).map(x=>x.due).sort()[0];
    const info=review ? today().reviews>=state.limit?'Dein Tageslimit ist erreicht. Morgen geht es weiter.':
      next?'Die nächste Karte ist am '+prettyDate(next)+' fällig.':'Schließe eine Lektion ab oder importiere eigene Karten.':
      'Hier erscheinen automatisch falsch beantwortete '+(verbsOnly?'Verbformen.':'Wörter und Verbformen.');
    return showDialog(review?'Keine Karten offen':'Keine Schwachstellen',`<p>${info}</p>`+
      btn(verbsOnly?'startDrill':'resume',verbsOnly?'Verben trainieren':'Lernpfad fortsetzen','primary full')+
      (review?btn('import','Eigene Liste importieren','full'):''));
  }
  session={kind,keys,pos:0,score:0,tab:verbsOnly?'verbs':'vault',back:verbsOnly?'verbs':'vault',
    title:review?'Tages-Sprint':free?deckName(k):'Schwachstellen-Drill'};
  nextSet();
}
function nextSet() {
  const {pos,keys,kind,tab,back,title,score}=session;
  if (pos>=keys.length || (kind==='review' && today().reviews>=state.limit)) {
    return render(tab,head(title,'',back)+block(`<div class="center"><div class="eyebrow">Runde beendet</div>
      <h2>${score} / ${pos}</h2><p>Richtige Antworten</p>${weakIds().length?btn('weak','Schwachstellen üben','full'):''}
      ${btn('home','Zurück zu Heute','primary full')}</div>`));
  }
  const id=keys[pos], c=card(id);
  const alt=pos%2===1;
  let type='typing';
  if (verbCards.has(id)) type='verb';
  else if (state.mode===0) type=alt && c[2].trim().includes(' ')?'tiles':'choice';
  else if (state.mode===1) type=alt?'typing':'flash';
  else if ((alt || (keys.length===1 && total('n')%2)) && refreshVoice()) type='dictation';
  else if (!voice && state.mode===2) notify(voiceHelp);
  ask(id,type);
}
const normalize = s => s.normalize('NFC').trim().replace(/\s+/gu,' ');
const loose = s => normalize(s).toLowerCase().replace(/[¿¡.,!?;:«»„“”"]/g,'').trim();
const plain = s => s.replace(/[áéíóú]/g,c=>'aeiou'['áéíóú'.indexOf(c)]);
function typo(a,b) {
  if (b.length<7 || Math.abs(a.length-b.length)>1 || /ñ/.test(a)!==/ñ/.test(b)) return false;
  let i=0;
  while (i<a.length && a[i]===b[i]) i++;
  if (a.length!==b.length) return a.length>b.length ? a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1) ||
    (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
}
function checkAnswer(answer,expected,mode=state.mode) {
  const a=normalize(answer), b=normalize(expected), x=loose(a), y=loose(b);
  if (a===b) return [true,'Richtig'];
  if (x===y) return [true,'Richtig · Achte auf Großschreibung und Satzzeichen.'];
  if (plain(x)===plain(y)) {
    const missing=(y.match(/[áéíóú]/g)||[]).length>(x.match(/[áéíóú]/g)||[]).length;
    return [mode!==2,'Fast richtig – '+(missing?'Akzent fehlt':'Akzent prüfen')];
  }
  if (mode===1 && typo(x,y)) return [true,'Fast richtig – kleiner Tippfehler'];
  return [false,'Falsch'];
}
function choices(id) {
  const [target,de]=card(id), options=[target];
  const near=basics.has(id)?lessonKeys(+id.split('.')[1]):session.keys;
  for (const k of [...shuffled(near),...shuffled(basics.keys())]) {
    const [es,gloss]=card(k);
    if (!verbCards.has(k) && !options.includes(es) && gloss!==de) options.push(es);
    if (options.length===4) break;
  }
  return shuffled(options);
}
function ask(id,type) {
  const [es,de,s,t]=card(id);
  const {title,tab,back,kind,pos,keys,score}=session;
  const r=state.resume, lessonMode=kind==='lesson';
  const info=lessonMode?'3 / 3 · Üben · '+(r.pos+1)+' von 10':kind==='drill'?score+' von '+pos+' richtig':(pos+1)+' von '+keys.length+' · '+MODES[state.mode];
  const q=question={id,type,expected:type==='tiles'?s:es,answered:false};
  const titles={choice:'Wähle die Übersetzung',tiles:'Bilde den Satz',gap:'Ergänze die Lücke',typing:'Schreibe auf Spanisch',flash:'Wie heißt das auf Spanisch?',verb:'Konjugiere das Verb',dictation:'Hör zu und schreibe mit'};
  let prompt=`<h2>${esc(de)}</h2>`, answer='';
  if (type==='choice') {
    answer='<div class="answers">'+choices(id).map(v=>btn('answer',esc(v),'',v)).join('')+'</div>';
  } else if (type==='tiles') {
    prompt=`<h2>${esc(t)}</h2>`;
    const tokens=s.trim().split(/\s+/);
    q.tiles=shuffled(tokens);
    if (q.tiles.join(' ')===tokens.join(' ')) q.tiles.push(q.tiles.shift());
    q.used=[];
    answer='<div id="tiles"></div>'+btn('check','Prüfen','primary full');
  } else if (type==='flash') {
    answer=btn('reveal','Karte umdrehen','primary full');
  } else {
    if (type==='verb') {
      prompt=`<small>${s}</small><h2 lang="es">${de} · ${t}</h2>`;
    } else if (type==='gap') {
      const i=s.toLowerCase().indexOf(es.toLowerCase());
      prompt=`<h2 lang="es">${esc(s.slice(0,i))}<span class="blank">_____</span>${esc(s.slice(i+es.length))}</h2><p>${esc(t)}</p><small>Gesucht · ${esc(de)}</small>`;
    } else if (type==='dictation') {
      prompt=player('','dictate')+btn('noSound','Kein Ton? Zur Texteingabe','text');
    }
    answer=`<form id="answerForm">${input('answer','Deine Antwort',{es:true,placeholder:'Auf Spanisch'})}<button class="primary full" type="submit">Prüfen</button></form>`;
  }
  const tip=lessonMode && r.retry ? 'Wiederholung · ohne Wertung' : titles[type];
  render(tab,head(title,info,back)+block(`${lessonMode?bar(r.pos,10):kind==='drill'?'':bar(pos,keys.length)}
    <div class="center"><div class="eyebrow">${tip}</div><div id="prompt">${prompt}</div></div>
    <div id="response">${answer}</div><div role="status" id="feedback"></div>`)+
    (kind==='drill'?btn('verbs','Drill beenden','full'):''));
  if (type==='tiles') showTiles();
  if (type==='dictation') speak(es);
}
function showTiles() {
  const {tiles,used}=question;
  $('#tiles').innerHTML=`<div class="pieces used">${used.map((i,j)=>btn('undo',esc(tiles[i]),'',j)).join('')||'<small>Tippe die Wörter in der richtigen Reihenfolge an.</small>'}</div>
    <div class="pieces">${tiles.map((v,i)=>used.includes(i)?'':btn('tile',esc(v),'',i)).join('')}</div>`;
}
function evaluate(value,manual) {
  const q=question;
  if (q.answered) return;
  if (manual===undefined && !value.trim()) return notify('Gib zuerst eine Antwort ein.');
  const alternatives=q.type==='verb'?q.expected.split('/'):[q.expected];
  let [ok,status]=manual!==undefined?[manual,manual?'Richtig':'Noch üben']:
    q.type==='choice'||q.type==='tiles'?(value===q.expected?[true,'Richtig']:[false,'Falsch']):
    alternatives.map(v=>checkAnswer(value,v,q.type==='verb'&&state.mode===1?0:state.mode))
      .sort((a,b)=>Number(b[0])-Number(a[0]) || Number(a[1]==='Falsch')-Number(b[1]==='Falsch'))[0];
  q.answered=true;
  q.ok=ok;
  const retry=session.kind==='lesson' && state.resume.retry;
  if (!retry) track(q.id,ok,session.kind==='review');
  if (session.kind!=='lesson') {
    session.pos++;
    if (ok) session.score++;
  }
  $('#response').innerHTML='';
  $('#feedback').innerHTML=`<div class="feedback ${status.startsWith('Fast')?'almost':ok?'correct':'wrong'}">
    <strong>${status}</strong>${value && !ok?`<p>Deine Antwort · ${esc(value)}</p>`:''}
    <h3 lang="es">${esc(q.expected.replace('/',' / '))}</h3>
    ${session.kind==='review'?'<p>Nächste Wiederholung am '+prettyDate(state.memory[q.id].due)+'</p>':''}
    ${player(alternatives[0])}</div>${btn('advance','Weiter '+icon('arrow'),'primary full')}`;
  $('#feedback button.primary').focus({preventScroll:true});
  if ($('#feedback').getBoundingClientRect().bottom>window.innerHeight-90) $('#feedback').scrollIntoView({block:'center'});
}

function importForm() {
  render('vault',head('Schul-Import','Vokabellisten und Satzpaare','vault')+
    block(`<p>Füge pro Zeile ein Paar ein. Als Trenner funktionieren =, Semikolon und Tabulator. Ein bestehender Deckname ergänzt das Deck.</p>
    ${input('category','Deckname',{value:'Schule'})}
    ${select('direction','Reihenfolge',[[0,'Spanisch → Deutsch'],[1,'Deutsch → Spanisch']],0)}
    ${input('pairs','Liste einfügen',{area:true,placeholder:'la playa = der Strand\nBuenos días ; Guten Morgen'})}
    <p id="preview" role="status"></p>${btn('saveList','Karten speichern','primary full')}`));
}
function parsePairs() {
  const valid=[], errors=[];
  $('#pairs').value.split(/\r\n?|\n/).forEach((raw,i)=>{
    const line=raw.trim();
    if (!line) return;
    const pos=line.includes('\t')?line.indexOf('\t'):line.search(/[=;]/);
    if (pos<=0 || !line.slice(pos+1).trim()) return errors.push(i+1);
    const fields=[line.slice(0,pos),line.slice(pos+1)].map(s=>s.trim().replace(/^"(.*)"$/,'$1').replace(/""/g,'"').trim());
    if (!fields.every(filled)) return errors.push(i+1);
    valid.push($('#direction').value==='0'?fields:fields.reverse());
  });
  $('#preview').textContent=valid.length+' gültige Paare'+(valid.length?' · '+valid[0].join(' → '):'')+
    (errors.length?' · Bitte prüfe Zeile '+errors.join(', '):'');
  return {valid,errors};
}
function addCards(deck,pairs) {
  const key=(a,b)=>JSON.stringify([normalize(a).toLowerCase(),normalize(b).toLowerCase()]);
  const known=new Set(state.own.filter(x=>x.deck===deck).map(x=>key(x.es,x.de)));
  let count=0;
  for (const [es,de] of pairs) {
    if (known.has(key(es,de))) continue;
    known.add(key(es,de));
    state.memory['c.'+state.own.length]={due:dateKey(),step:-1};
    state.own.push({es,de,deck});
    count++;
  }
  save();
  return count;
}
function studio() {
  const row=(title,desc,i)=>btn('read',icon('listen')+`<span><b lang="es">${esc(title)}</b><small>${esc(desc)}</small></span>`+icon('next'),'line',i);
  render('studio',head('Lese-Studio','Spanisch hören, mitlesen und nachsprechen')+
    btn('addText',icon('plus')+' Eigenen Text einfügen','primary')+
    (state.texts.length?'<h2 class="section-title">Meine Texte</h2>'+block(state.texts.map((x,i)=>row(x.title,'Eigener Text',i+6)).join('')):'')+
    ['A1','A2','B1'].map((level,i)=>`<h2 class="section-title">${level}</h2>`+
      block(READINGS.slice(i*2,i*2+2).map((x,j)=>row(x.title,x.subtitle,i*2+j)).join(''))).join(''));
}
function splitText(text) {
  const sentences=[];
  for (const line of text.split(/\n+/)) {
    if (!line.trim()) continue;
    if (window.Intl?.Segmenter) {
      const parts=new Intl.Segmenter('es',{granularity:'sentence'}).segment(line);
      for (const part of parts) sentences.push(part.segment.trim());
    } else sentences.push(...(line.match(/[^.!?]+[.!?]*/g)||[line]).map(s=>s.trim()));
  }
  return sentences.filter(Boolean).map(s=>[s,'']);
}
function startReading(i) {
  const x=i<6?READINGS[i]:state.texts[i-6];
  reader={title:x.title, lines:i<6?x.lines:splitText(x.body), built:i<6, translate:true, shadow:false, pos:0, speed:1};
  reading();
}
function words(s) {
  return s.split(/([\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*)/gu)
    .map((w,i)=>i%2?btn('word',esc(w),'word',w):esc(w)).join('');
}
function reading() {
  const r=reader;
  render('studio',head(r.title,r.lines.length+' Sätze · Tippe ein Wort an, um es zu speichern.','studio')+
    block(`<div class="row switches">${r.built?btn('translate',r.translate?'Deutsch ausblenden':'Deutsch einblenden'):''}
      ${btn('shadow',r.shadow?icon('check')+' Nachsprechen':'Nachsprech-Modus',r.shadow?'selected':'')}</div>
      <p class="hint">${r.shadow?'Sprich jeden Satz laut nach. Erst dein Tipp auf „Weiter“ startet den nächsten Satz.':'Höre den ganzen Text oder wähle einen Satz.'}</p>
      <div class="row">${player('','readAll')}${btn('stop','Stopp')}${r.shadow?btn('readNext','Weiter '+icon('arrow'),'primary'):''}</div>
      <div id="reading-status" role="status"></div>`)+
    block(r.lines.map(([es,de],i)=>`<div class="sentence ${i===r.pos?'speaking':''}" id="line${i}">
      <div lang="es">${words(es)}</div>${r.translate&&de?`<p>${esc(de)}</p>`:''}
      ${player(i,'line')}</div>`).join('')));
}
function readLine(i,rate,continuous) {
  const r=reader;
  if (i>=r.lines.length) {
    $('#reading-status').textContent='Text beendet. Tippe auf das Tempo, um von vorne zu beginnen.';
    r.pos=0;
    return;
  }
  $('.speaking')?.classList.remove('speaking');
  r.pos=i;
  r.speed=rate;
  const item=$('#line'+i);
  item.classList.add('speaking');
  if (continuous && !r.shadow && (item.getBoundingClientRect().bottom>innerHeight-90 || item.getBoundingClientRect().top<0)) {
    item.scrollIntoView({block:'center'});
  }
  const status=$('#reading-status');
  const ok=speak(r.lines[i][0],rate,()=>{
    if (r.shadow) status.textContent=i===r.lines.length-1?'Letzter Satz · Jetzt nachsprechen.':'Jetzt nachsprechen, dann weiter.';
    else if (continuous) readLine(i+1,rate,true);
    else status.textContent='Satz beendet.';
  });
  status.textContent=ok?'Satz '+(i+1)+' / '+r.lines.length+(r.shadow?' · '+r.lines[i][0]:''):voiceHelp;
}
function settings() {
  render('settings',head('Einstellungen','','home')+
    block(`<h2>Training im Tresor</h2>${modePicker()}
      ${btn('limit',icon('tune')+' Tageslimit · '+state.limit+' Karten','full')}
      <label class="toggle"><input id="unlock" type="checkbox" ${state.unlock?'checked':''}> Alle Lektionen entsperren</label>
      <p class="hint">Der Lernpfad führt dich immer durch vier Aufgabentypen. Dein Modus bestimmt die Wiederholungen und die Akzentprüfung.</p>`)+
    block(`<h2>Aussprache</h2><p id="voice"></p>${player('¡Hola! ¿Cómo estás?')}`)+
    block(`<h2>Offline & Installation</h2><p id="offline">${offline}</p>
      <p>Öffne die Seite in Safari und wähle „Teilen“ → „Zum Home-Bildschirm“. Öffne Vamos dort einmal online, bis „Offline bereit“ erscheint.</p>`)+
    block(`<h2>Backup</h2><p>Deine Daten bleiben auf diesem Gerät. Sichere sie vor dem Löschen von Websitedaten oder einem Gerätewechsel. Safari und die installierte App können getrennte Speicher verwenden.</p>
      ${btn('export','JSON exportieren','primary full')}
      <label class="field" for="backup">Backup wiederherstellen</label><input id="backup" type="file" accept=".json,application/json">`));
  refreshVoice();
}
function limitDialog() {
  showDialog('Tages-Sprint',`<p>Wie viele fällige Karten möchtest du täglich höchstens wiederholen?</p>
    ${select('limit','Tageslimit',[5,10,15,20,25,30,40,50,75,100].map(n=>[n,n+' Karten']),state.limit)}
    ${btn('saveLimit','Übernehmen','primary full')}`);
}
function stats() {
  const n=total('n'), correct=total('ok'), done=state.best.filter(x=>x>=80).length;
  const days=Array.from({length:7},(_,i)=>dateKey(i-6));
  const peak=Math.max(1,...days.map(key=>state.days[key]?.n||0));
  render('stats', head('Statistik','Dein Fortschritt auf diesem Gerät','home')+
    block(`<div class="metrics"><div><b>${level()}</b>Niveau</div><div><b>${streak()}</b>${streak()===1?'Tag':'Tage'} Streak</div><div><b>${n?Math.round(correct/n*100)+' %':'–'}</b>Richtig</div></div>
      <p>${done} von 16 Lektionen abgeschlossen</p>${bar(done,16)}
      <p class="hint">Das Niveau entspricht deinem Stand im Lernpfad und ist eine Orientierung. Ein Übungstag zählt ab der ersten gewerteten Antwort.</p>`)+
    block(`<h2>Letzte 7 Tage</h2><div class="week">${days.map(key=>{
      const count=state.days[key]?.n||0;
      return `<div>${count}<i style="height:${4+count/peak*96}px"></i>${new Date(key+'T12:00:00').toLocaleDateString('de-DE',{weekday:'short'})}</div>`;
    }).join('')}</div>
    <p>${correct} von ${n} Antworten richtig · ${total('reviews')} Wiederholungen</p>`)+
    block(`<h2>Schwachstellen</h2><p>${weakIds().length} offene Wörter und Verbformen</p>
      ${weakIds().map(id=>{
        const [es,de,t,p]=card(id);
        return `<div class="example"><strong>${esc(es)}</strong><p>${esc(verbCards.has(id)?[de,t,p].join(' · '):de)}</p></div>`;
      }).join('')}${btn('weak','Schwachstellen-Drill','full')}`));
}
function exportBackup() {
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  link.href=url;
  link.download='Vamos-'+dateKey()+'.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
let pendingBackup;
async function loadBackup(file) {
  if (!file) return;
  try {
    pendingBackup=validate(JSON.parse(await file.text()));
    showDialog('Backup einspielen?',`<p>${pendingBackup.own.length} eigene Karten und ${pendingBackup.texts.length} Texte. Das Backup ersetzt deinen gesamten aktuellen Stand.</p>
      ${btn('restore','Fortschritt ersetzen','primary full')}${btn('close','Abbrechen','full')}`);
  } catch {
    notify('Backup ungültig. Deine Daten bleiben unverändert.');
  }
}
function restore() {
  try {
    localStorage.setItem(KEY,JSON.stringify(pendingBackup));
    state=pendingBackup;
    storageWarning=false;
    pendingBackup=null;
    home();
    notify('Backup wiederhergestellt.');
  } catch { notify('Zu wenig Speicher. Der bisherige Stand bleibt erhalten.'); }
}

const actions = {
  home, path, vault, studio, settings, stats, verbs:verbPage, deck, startDrill,
  close:()=>modal.close(), limit:limitDialog, export:exportBackup, restore,
  saveLimit() {
    state.limit=Number($('#limit').value);
    save();
    page==='home'?home():settings();
  },
  lesson:v=>lesson(+v),
  resume:()=>lesson(currentLesson()),
  stage:v=>path(v),
  learn() {
    state.resume.phase='learn';
    save();
    lesson(currentLesson());
  },
  prevCard() {
    const r=state.resume;
    if (r.pos) r.pos--;
    else r.phase='intro';
    save();
    lesson(r.lesson);
  },
  nextCard() {
    const r=state.resume;
    if (++r.pos===10) {
      r.phase='mix';
      r.pos=0;
      // Schwierige Ausdrücke am Ende gezielt aktiv abrufen.
      r.order=shuffled(r.order).sort((a,b)=>(state.weak[a]||0)-(state.weak[b]||0));
    }
    save();
    lesson(r.lesson);
  },
  verbLevel(v) {
    filter.level=+v;
    filter.t=TENSE_LEVEL.indexOf(+v);
    verbPage();
  },
  mode(v) {
    state.mode=+v;
    save();
    page==='settings'?settings():vault();
  },
  review:()=>startSet('review'), free:v=>startSet('free',v),
  weak:()=>startSet('weak'), weakVerbs:()=>startSet('weakVerbs'),
  answer:v=>evaluate(v),
  reveal() {
    const [es,,s,t]=card(question.id);
    $('#response').innerHTML=`<div class="example"><strong lang="es">${esc(es)}</strong>${player(es)}
      ${s!==es?`<p lang="es">${esc(s)}</p><p>${esc(t)}</p>`:''}</div>
      <div class="between controls">${btn('missed','Noch üben')}${btn('knew','Gewusst','primary')}</div>`;
  },
  missed:()=>evaluate('',false), knew:()=>evaluate('',true),
  tile(v) { question.used.push(+v); showTiles(); },
  undo(v) { question.used.splice(+v,1); showTiles(); },
  check:()=>evaluate(question.used.map(i=>question.tiles[i]).join(' ')),
  advance() {
    if (!question?.answered) return;
    question.answered=false;
    if (session.kind==='lesson') advanceLesson(question.ok);
    else if (session.kind==='drill') nextDrill();
    else nextSet();
  },
  letter(v,el) {
    const field=document.getElementById(el.parentElement.dataset.field);
    const start=field.selectionStart, end=field.selectionEnd;
    field.focus({preventScroll:true});
    field.setRangeText(v,start,end,'end');
    field.dispatchEvent(new Event('input',{bubbles:true}));
  },
  say:v=>speak(v), saySlow:v=>speak(v,0.7),
  dictate:()=>speak(question.expected), dictateSlow:()=>speak(question.expected,0.7),
  noSound:()=>ask(question.id,'typing'),
  import:importForm,
  saveList() {
    const name=$('#category').value.trim(), {valid,errors}=parsePairs();
    if (!name || !valid.length || errors.length) return notify('Prüfe Decknamen, Trennzeichen und Zeilen.');
    const n=addCards(name,valid);
    vault();
    if (!storageWarning) notify(n+' neue Karten · '+(valid.length-n)+' Duplikate übersprungen');
  },
  addText() {
    render('studio',head('Eigener Text','','studio')+block(input('title','Titel',{value:'Mein Text'})+
      input('body','Spanischer Text',{area:true,es:true,placeholder:'Escribe aquí tu texto…'})+btn('saveText','Speichern & lesen','primary full')));
  },
  saveText() {
    const title=$('#title').value.trim(),body=$('#body').value.trim();
    if (!title || !body) return notify('Bitte Titel und Text eingeben.');
    state.texts.push({title,body});
    save();
    startReading(state.texts.length+5);
  },
  read:v=>startReading(+v),
  translate() { reader.translate=!reader.translate; reading(); },
  shadow() { reader.shadow=!reader.shadow; reading(); if (reader.shadow) readLine(reader.pos,reader.speed,false); },
  readAll:()=>readLine(reader.shadow?reader.pos:0,1,true),
  readAllSlow:()=>readLine(reader.shadow?reader.pos:0,0.7,true),
  line:v=>readLine(+v,1,false), lineSlow:v=>readLine(+v,0.7,false),
  readNext:()=>readLine(reader.pos+1,reader.speed,false),
  stop() { silence(); $('#reading-status').textContent='Vorlesen gestoppt.'; },
  word(v) {
    silence();
    showDialog('Wort speichern',player(v)+input('word','Spanisch',{value:v,es:true})+
      input('translation','Deine Übersetzung')+input('wordDeck','Deckname',{value:'Lesewörter'})+
      btn('saveWord','Zum Tresor hinzufügen','primary full'));
  },
  saveWord() {
    const [es,de,name]=['word','translation','wordDeck'].map(id=>$('#'+id).value.trim());
    if (!es||!de||!name) return message('Bitte alle Felder ausfüllen.');
    const n=addCards(name,[[es,de]]);
    modal.close();
    if (!storageWarning) notify(n?'Karte im Tresor gespeichert.':'Diese Karte ist bereits im Deck.');
  }
};
// WebKit unterdrückt nach einem abgebrochenen pointerdown den Klick.
// Beim Tippen die Auswahl im Textfeld erhalten und das Zeichen genau einmal einsetzen.
document.addEventListener('touchend',e=>{
  const key=e.target.closest('.letters button');
  if (!key || !e.cancelable) return;
  e.preventDefault();
  actions.letter(key.dataset.val,key);
},{passive:false});
document.addEventListener('mousedown',e=>{
  if (e.target.closest('.letters button')) e.preventDefault();
});
document.addEventListener('click',e=>{
  const el=e.target.closest('button[data-act]');
  if (!el) return;
  const {act,val=''}=el.dataset;
  if (modal.open && !['letter','saveWord','say','saySlow'].includes(act)) modal.close();
  actions[act]?.(val,el);
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  if (e.target.id==='answerForm') evaluate($('#answer').value);
});
document.addEventListener('input',e=>{ if (e.target.id==='pairs') parsePairs(); });
document.addEventListener('change',e=>{
  const el=e.target;
  switch (el.id) {
    case 'unlock':
      state.unlock=el.checked;
      if (state.resume && !available(state.resume.lesson)) state.resume=null;
      save();
      break;
    case 'tense': filter.t=+el.value; verbPage(); break;
    case 'verb': filter.v=el.value; verbPage(); break;
    case 'direction': parsePairs(); break;
    case 'backup': loadBackup(el.files[0]); el.value=''; break;
  }
});
function checkDay() {
  if (page==='home' && currentDay!==dateKey() && !modal.open) home();
}
window.addEventListener('pageshow',checkDay);
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) silence();
  else { checkDay(); refreshVoice(); }
});
setInterval(checkDay,60000);
function offlineStatus(text) {
  offline=text;
  if ($('#offline')) $('#offline').textContent=text;
}
home();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
    .then(()=>navigator.serviceWorker.ready)
    .then(()=>offlineStatus('Offline bereit · Alle Lerninhalte sind lokal verfügbar.'))
    .catch(()=>offlineStatus('Offline-Speicherung fehlgeschlagen. Öffne Vamos erneut mit Internetverbindung über HTTPS.'));
} else offlineStatus('Offline-Speicherung benötigt HTTPS und einen Browser mit Service Worker.');
