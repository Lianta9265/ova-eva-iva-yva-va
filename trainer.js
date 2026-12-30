'use strict';
const $=s=>document.querySelector(s), main=$('#main'), modal=$('#modal'), content=$('#content');
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const btn=(txt,func,cls='')=>`<button class="${cls}" onclick="${func}">${txt}</button>`;
const accent=s=>s.replace(/[А-ЯЁ]/g,l=>l.toLowerCase()+(l==='Ё'?'':'́'));
const suffixes=['ова','ева','ыва','ива','ва'],vowels=['а','е','и','ы'];
const pad=n=>String(n).padStart(2,'0'), key='lianta-verbs-11-v1';
function clean(){return {mode:0,sets:{},sound:true,errors:[]}}
let state=clean(),audioCtx,view='home',session;
try{const old=JSON.parse(localStorage.getItem(key));if(old?.sets)state=old}catch{$('#storage').hidden=false}
for(const m of [1,4]){
 const saved=state.sets[m]?.base||state.sets[m];
 if(saved&&!saved.review&&!saved.order.includes(82)&&saved.i<saved.order.length)saved.order.push(82)
}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#storage').hidden=false}}
function soundBtn(){$('#sound').innerHTML=svg(state.sound?'on':'off');$('#sound').title=state.sound?'Выключить звуки ответов':'Включить звуки ответов';$('#sound').setAttribute('aria-label',$('#sound').title)}
function soundToggle(){state.sound=!state.sound;save();soundBtn();if(state.sound)tone(true)}
function tone(right){if(!state.sound)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();const t=audioCtx.currentTime;let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.setValueAtTime(right?650:245,t);o.frequency.exponentialRampToValueAtTime(right?1080:145,t+.14);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.095,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.245)}catch{}}
function popup(title,html,cls=''){stopFilm();modal.className=cls;$('#title').textContent=title;content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;$('#bar button').focus({preventScroll:true})}
function stopFilm(){const v=$('video');if(v)v.pause()}
function closeModal(){modal.close();stopFilm()}
modal.addEventListener('close',()=>{if(!modal.open){stopFilm();content.innerHTML=''}});
modal.addEventListener('click',e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal()})
function movie(time=0){
 popup('Мультфильм об исключениях',`<video src="movie.mp4" controls playsinline preload="metadata" aria-label="Десять исключений. Медвежонок и кролик"></video><div class="chips">${movieWords.map(w=>btn(markWord(w),`seek(${w.time})`)).join('')}</div><div class="actions">${btn('С начала','seek(0)','soft')}${btn('Исключения','exceptions()','primary')}</div>`,'movie');
 const v=$('video');v.ontimeupdate=()=>{let t=v.currentTime,k=movieWords.findLastIndex(w=>w.time<=t);if(t>23.35&&t<24.65)k=2;if(t>27||t>13.8&&t<20)k=-1;document.querySelectorAll('.chips button').forEach((b,i)=>b.classList.toggle('playing',i===k))};seek(time)
}
function seek(t){let v=$('video');v.currentTime=t;v.play().catch(()=>{});}
function markWord(w){return w.word.slice(0,w.pos)+'<strong>е</strong>ва́'+w.word.slice(w.pos+3)}
function exceptions(){popup('10 исключений из мультфильма',`<p>Во всех десяти словах перед ударным <b>-ва́-</b> пишем <b class="red">Е</b>. Нажмите на слово, чтобы услышать реплику.</p><div class="times">${movieWords.map(w=>btn(svg('film')+'<span>'+markWord(w)+'</span>',`movie(${w.time})`)).join('')}</div><p style="margin-top:14px">Застря́ть, затми́ть и продли́ть могут сбить с толку. Букву <b>е</b> в словах застрева́ть, затмева́ть, продлева́ть запоминаем.</p><div class="actions">${btn('Мультфильм целиком','movie()','soft')}${btn('Тренировать слова','launch(3,state.sets[3]?.i===10)','primary')}</div>`)}
function memo(){popup('Как выбрать суффикс',`<p>Поставьте глагол в форму <b>1-го лица единственного числа</b>. Что я делаю? Что я сделаю? У возвратных глаголов мысленно отделите <b>-сь</b>.</p>
<h3>1. Я …ую или …юю</h3><p>Суффиксы <b>-ова-, -ева-</b> «убегают». Я проб<b>ую</b> — проб<b>ова</b>ть, я коч<b>ую</b> — коч<b>ева</b>ть, я мал<b>юю</b> — мал<b>ева</b>ть. После твёрдых согласных обычно пишем <b>о</b>, после мягких, шипящих и ц — <b>е</b>.</p>
<h3>2. Я …ываю или …иваю</h3><p>Безударные <b>-ыва-, -ива-</b> остаются на месте. Я разыгр<b>ыва</b>ю — разыгр<b>ыва</b>ть, я оцен<b>ива</b>ю — оцен<b>ива</b>ть. Сохраняйте ту же гласную.</p>
<h3>3. Я …ва́ю</h3><p>Ударный <b>-ва́-</b> сохраняется. Уберите его и проверьте, получилось ли слово с тем же значением совершенного вида. Зал<b>и</b>ва́ть — зал<b>и́</b>ть, нагр<b>е</b>ва́ть — нагр<b>е́</b>ть, отд<b>а</b>ва́ть — отд<b>а́</b>ть.</p>
<p>Одного ударения в инфинитиве мало. Сравните <b>я кочую</b> и <b>я нагрева́ю</b>.</p><div class="actions">${btn('Коварство ИВА/ЫВА','rootTip()','soft')}${btn('Исключения','exceptions()','primary')}</div>`)}
function rootTip(){popup('Коварство ИВА/ЫВА',`
<div class="scene knitting" role="img" aria-label="ИВА и ЫВА вяжут на шарфе буквы О и А"></div>
<p>На шарфе — буквы <b>корня</b>. Когда к глаголу присоединяется <b>-ива-</b> или <b>-ыва-</b>, в корне иногда происходит замена <b>О</b> на <b>А</b>.</p>
<div class="rootTable">
 <span>оп<em>о</em>зда́ть</span><span>→</span><span>оп<i>а́</i>зд<b>ыва</b>ть</span>
 <span>удв<em>о</em>и́ть</span><span>→</span><span>удв<i>а́</i><b>ива</b>ть</span>
</div>
<p>Какую букву писать в слове <b>оп…зда́ть</b>? В слове <b>опа́здывать</b> под ударением слышится А. Вот в чём ловушка!</p>
<p class="checkRoot">Проверяем по-другому<br>оп<em>о</em>зда́ть — п<em>о́</em>здно<br>удв<em>о</em>и́ть — дв<em>о́</em>е</p>
<p>Для проверки безударного О в таких корнях глаголы с <b>-ива-</b> и <b>-ыва-</b> не подходят.</p>`)}
function wind(){popup('От кого убегают суффиксы?',`<div class="scene"></div><p>Скажите «я» и поставьте глагол в настоящее или простое будущее время. Если слово оканчивается на <b>-ую, -юю</b>, выбирайте <b>-ова-</b> или <b>-ева-</b>.</p><div class="proof" id="wind">зим<span class="red">ова</span>ть</div><div class="actions">${btn('Сказать «я»','blow()','primary')}</div><p class="muted" style="margin-top:20px">Я танц<b>ую</b> — танц<b>ева</b>ть. Я во<b>юю</b> — во<b>ева</b>ть.</p>`)}
function blow(){let x=$('#wind');if(!x)return;x.innerHTML='зим<span class="red" style="display:inline-block">ова</span>ть';let a=x.querySelector('span').animate([{transform:'translate(0)'},{transform:'translate(140px,-40px) rotate(40deg)',opacity:0}],{duration:520,fill:'forwards'});a.onfinish=()=>x.innerHTML='я зим<span class="green">ую</span>'}
function demoVA(){popup('Уберите ударный -ва́-',`<div class="scene" style="background-position:center bottom"></div><div id="demoArea"></div>`);demoStep(0)}
function demoStep(n){const pairs=[['согр','е','ть'],['нал','и','ть'],['сд','а','ть'],['ост','ы','ть']];let [a,b,c]=pairs[n];$('#demoArea').innerHTML=`<div class="proof"><div class="word">${a}<mark>${b}</mark><span class="drop"><button class="va" onclick="jump(this,${n})">ва́</button></span>${c}</div></div><div id="demoHint" class="actions">Нажмите на «ва́» в слове.</div>`}
function jump(el,n){el.disabled=true;el.parentElement.classList.add('out');const area=$('#demoArea');setTimeout(()=>{if(area!==$('#demoArea'))return;el.parentElement.remove();area.querySelector('mark').textContent+='́';$('#demoHint').innerHTML=btn('Ещё пример','demoStep('+(n+1)%4+')','primary')},620)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fresh(mode,custom){let order=shuffle(custom||levels[mode][1]);if(!custom&&mode===0){[9,33,10,16].forEach((id,n)=>{let i=order.indexOf(id);[order[n],order[i]]=[order[i],order[n]]})}if(!custom&&mode===1){const j=order.indexOf(82);[order[0],order[j]]=[order[j],order[0]]}return{order,i:0,score:0,miss:[],step:0,wrong:[],checked:false,chosen:[],review:!!custom}}
function count(s){return s?s.i+(s.checked?1:0):0}
function homePage(){view='home';const has=Object.keys(state.sets).length;$('#brand').textContent='Русский язык';main.innerHTML=`<div class="start"><div class="poster"><h1 class="hiddenTitle">Суффиксы глаголов</h1><img width="1200" height="600" src="cover.jpg" alt="Суффиксы глаголов. От Я убегают ОВА и ЕВА, ЫВА и ИВА отдыхают, ВА подпрыгивает."><div class="stage"><div><div class="eyebrow">ЕГЭ · Задание 11</div><h2>-ова- · -ева- · -ыва- · -ива- · -ва́-</h2></div><div class="actions">${btn(svg('list')+'Выбрать уровень','menu()','alt')}${btn(has?'Продолжить':'Начать','launch(state.mode)','gold')}</div></div></div><div class="line under">${has?btn(svg('book')+'Мои ошибки · '+state.errors.length,'logbook()')+btn(svg('reset')+'Сбросить прогресс','resetAll()'):''}</div></div>`;window.scrollTo(0,0)}
function menu(){popup('Выберите уровень',levels.map(([name,items],i)=>{let s=state.sets[i];if(s?.base&&s.i===s.order.length)s=s.base;return btn(name+'<span>'+(s?.review?'Повтор · ':'')+count(s)+' / '+(s?.order.length||items.length)+'</span>','launch('+i+')','level '+(i===state.mode?'selected':''))}).join('')+`<p class="muted">В основном наборе 37 карточек исходного упражнения. Тематические уровни включают и дополнительные слова.</p><div class="actions">${btn('Журнал ошибок','logbook()','soft')}${btn('Сбросить прогресс','resetAll()')}</div>`)}
function resetAll(){popup('Сбросить весь прогресс?',`<p>Результаты всех уровней и журнал ошибок будут удалены на этом устройстве.</p><div class="actions">${btn('Отмена','closeModal()','soft')}${btn('Сбросить','clearAll()','bad')}</div>`)}
function clearAll(){closeModal();state={...clean(),sound:state.sound};session=null;save();homePage()}
function launch(m,again=false,custom=null){closeModal();state.mode=m;let old=state.sets[m];if(again||!old){state.sets[m]=fresh(m,custom);if(custom&&old)state.sets[m].base=old.base||old}else if(old.review&&old.i===old.order.length&&old.base){state.sets[m]=old.base}session=state.sets[m];view='play';$('#brand').textContent='Суффиксы глаголов';save();render();window.scrollTo(0,0)}
function restart(){popup('Начать уровень заново?',`<p>Результат этого уровня будет сброшен. Записи в журнале ошибок сохранятся.</p><div class="actions">${btn('Отмена','closeModal()','soft')}${btn('Начать заново','launch(state.mode,true)','gold')}</div>`)}
function cards(){return `<section class="cards" aria-label="Три способа проверки">${[
['-ова- · -ева-','Убегают от «я»','-ую, -юю','Форма 1-го лица','wind()','Я сдувает суффиксы'],
['-ыва- · -ива-','В 1-м лице <b>не убегают</b>','-ываю, -иваю','Коварство ИВА/ЫВА','rootTip()','ЫВА и ИВА вяжут шарф под широким зонтом. Ударение отскакивает от зонта'],
['-ва́-','Всегда под ударением','-ва́ю','согре<span class="va">ва́</span>ть','demoVA()','ВА выпрыгивает из слова']].map(([h,p,f,a,func,alt],i)=>`<article class="rule" id="g${i}"><div class="picture" aria-live="polite"><button class="scene ${i===1?'shade':''}" onclick="${func}" aria-label="${alt}. Открыть пример">${i===1?'<span class="accentDrop" aria-hidden="true"></span>':''}${svg('hand')}</button></div><h3>${h}</h3><div class="factPair">${i===1?
 '<div>'+p+' <b class="kept">-ываю, -иваю</b></div><div>Ударение на них <b>не падает</b></div>':
 '<div>'+p+'</div><div>'+(i===0?'В форме «я» ': 'В форме «я» ')+'<b>'+f+'</b></div>'}</div>${btn(svg(i===2?'hand':'tip')+'<span>'+a+'</span>',func,'demo')}</article>`).join('')}</section>`}
function foot(){return `<footer>${btn(svg('home')+'На главную','homePage()')}${btn(svg('book')+'Журнал ошибок','logbook()')}${btn(svg('reset')+'Сброс уровня','restart()')}</footer>`}
function render(){const s=session,m=state.mode;if(s.i>=s.order.length){finish();return}
const n=count(s),total=s.order.length;
main.innerHTML=cards()+`<section class="practice"><div class="stats">${btn(svg('list')+(s.review?'Работа над ошибками':levels[m][0]),'menu()','mode')}<span>${s.i+1} из ${total}</span><div class="track"><i style="width:${100*n/total}%"></i></div><span class="green">✓ ${s.score}</span>${btn('Ошибки · '+s.miss.length,'logbook()','red')}</div><div class="task" aria-live="polite"></div></section>`+foot();if(m===5)exam();else regular()}
function item(){return session.order[session.i]}
function display(w,show=false,stress=false,stage=0){
 const src=stress||show?w.raw:w.word,p=w.pos;
 const letter=show?`<mark>${w.v}</mark>`:'<span class="gap" aria-label="пропуск"></span>';
 const va=stage&&w.group===2?(w.time?'<span class="mark">ва́</span>':'<button class="va" title="Показать проверочное слово" onclick="showCheck()">ва́</button>'):accent(src.slice(p+1,p+3));
 return accent(src.slice(0,p))+letter+va+src.slice(p+3)
}
function detail(w){if(w.time)return (w.clue?'Сравните с «'+accent(w.clue)+'». ':'')+'Запомните <b>Е</b> перед <b>-ва́-</b>.';
if(w.group===2)return 'Без <b>-ва́-</b> получаем <b>'+accent(w.clue)+'</b>. Сохраняем <b>'+w.v.toUpperCase()+'</b>.';
const k=w.group===0?2:4;
let letter=w.word[w.pos-1],why=w.v==='о'?'После твёрдого согласного':letter==='ц'?'После Ц':'жшчщ'.includes(letter)?'После шипящего':'После мягкого согласного';
return 'Я '+accent(w.clue.slice(0,-k))+'<b>'+accent(w.clue.slice(-k))+'</b>. '+(w.group?'Безударный <b>-'+w.s+'-</b> остаётся.':why+' пишем <b>-'+w.s+'-</b>.')}
function active(g){$('#g'+g)?.classList.add('active')}
function nextBtn(){return `<button class="gold" aria-label="Дальше" title="Дальше" onclick="advance()"><svg viewBox="0 0 28 24"><path d="M3 12h21m-9-9 9 9-9 9"/></svg></button>`}
function regular(keep=false){const w=bank[item()],s=session,second=s.step===1,done=s.checked,target=second?w.v:w.s;
let wrong=s.wrong.length>0;
const options=(second?vowels:suffixes).map((a,j)=>{let bad=s.wrong.includes(a),good=done&&a===target;return `<button onclick="choose('${a}')" class="answer ans${Math.floor(j/2)} ${bad?'bad':good?'good':''}" ${done||bad?'disabled':''}>${second?a.toUpperCase():'-'+a+(a==='ва'?'́':'')+'-'}</button>`}).join('');
let prompt=done?(s.miss.includes(item())?'Теперь верно!':'Верно!'):second?'Какую гласную пишем перед -ва́-?':'Выберите суффикс';
let help=second?(w.time?'Слово из мультфильма. Вспомните букву.':'Уберите -ва́- и подберите пару.'):'Попробуйте ещё раз. Скажите «я…»';
let action=done?`<span class="green">${detail(w)}</span>${w.time?btn(svg('film')+'Реплика','movie('+w.time+')','hint'):''}${nextBtn()}`:(wrong?'<span class="red">'+help+'</span>':'')+btn(svg('tip')+(second?(w.time?'Послушать':'Повторить разбор'):'Подсказка'),'hint()','hint');
$('.task').innerHTML=`<div class="ask ${done?'green':''}">${prompt}</div><div class="word">${display(w,done,s.hinted,second)}</div><div class="context">${w.context}</div><div class="ctrl">${options}</div><div class="response">${action}</div>`;
if(!keep&&(second||done||wrong||s.hinted))showExplanation(w)}
function mistake(guess){let s=session,id=item();if(!s.miss.includes(id))s.miss.push(id);let last=state.errors.find(x=>x.mode===state.mode&&x.id===id);if(!last){last={mode:state.mode,id,guesses:[]};state.errors.unshift(last)}if(!last.guesses.includes(guess))last.guesses.push(guess);last.fixed=false}
function complete(){let s=session;s.checked=true;const ok=!s.miss.includes(item());if(ok){s.score++;state.errors.filter(e=>e.mode===state.mode&&e.id===item()).forEach(e=>e.fixed=true)}}
function choose(a){let s=session,w=bank[item()];if(s.checked||s.wrong.includes(a))return;
if(a!==(s.step?w.v:w.s)){mistake(s.step?'буква '+a.toUpperCase():'-'+a+'-');s.wrong.push(a);tone(false)}
else{tone(true);if(!s.step&&a==='ва'){s.step=1;s.wrong=[]}else complete()}
 save();
 if(s.step&&s.checked&&$('#g2 .explain')){regular(true);$('.stats .green').textContent='✓ '+s.score;$('.track i').style.width=(100*count(s)/s.order.length)+'%'}else render()
}
// В словаре заглавная буква — ударная гласная. Разметка сохраняет целое слово.
function stressed(text){
 return text.replace(/[А-ЯЁ]/g,l=>'<em>'+accent(l)+'</em>');
}
function explanation(w){
 const p=w.pos;
 const before=stressed(w.raw.slice(0,p)), ending=w.word.slice(p+3);
 const va=w.group===2;
 const infinitive=va?before+'<span class="vowel">'+w.v+'</span><span class="morph">ва́</span>'+ending:
  before+'<span class="morph">'+stressed(w.raw.slice(p,p+3))+'</span>'+ending;
 let result='',action='',description='';
 if(w.time){
   const reflexive=w.word.endsWith('ся');
   result=w.word==='обуревать'?'чувства обур<span class="vowel">е</span>ва́ют':
    'я '+before+'<span class="vowel">е</span><span class="morph">ва́</span>ю'+(reflexive?'сь':'');
   action='Исключение · запомните Е';
   description='Запомните Е перед ударным ва';
 }else if(va){
   result=before+'<span class="vowel">'+accent(w.clue[p])+'</span>'+ending;
   action='Убираем -ва́-';
   description=accent(w.clue);
 }else{
   const n=w.group===0?2:4;
   const tail=w.group===0?stressed(w.clue.slice(-2)):stressed(w.clue.slice(-4,-1));
   result='я '+stressed(w.clue.slice(0,-n))+'<span class="morph">'+tail+'</span>'+(w.group?'ю':'');
   action=w.group?'Ударение вне суффикса':'Суффикс убегает';
   description='я '+accent(w.clue);
 }
 const moving=va&&!w.time?
   '<span class="transient" aria-hidden="true">'+before+'<span class="vowel">'+w.v+'</span><span class="lift"><span>ва́</span></span>'+ending+'</span>':'';
 return `<button class="scene explain ${moving?'liftVA':w.time?'exception':w.group?'stay':'windy'}" onclick="replay(${w.id})" aria-label="${accent(w.raw)}. ${description}. Повторить разбор" title="Повторить разбор">
 <span class="exLabel">${action}</span>${svg('reset')}
 <span class="exStart">${infinitive}</span>
 <span class="exFinish">${moving}<span class="answerLine">${result}</span></span>
 </button>`;
}
function showExplanation(w){
 const card=$('#g'+w.group);
 if(!card)return;
 active(w.group);
 const holder=card.querySelector('.picture');
 holder.innerHTML=explanation(w);
}
function replay(id){showExplanation(bank[id])}
function showCheck(){showExplanation(bank[item()])}
function hint(){
 const s=session,w=bank[item()];
 if(w.time&&s.step){movie(w.time);return}
 s.hinted=true;
 save();render();
}
function examExplain(id){
 const w=bank[id];
 if(!session.checked||state.mode!==5)return;
 showExplanation(w);
 const card=$('#g'+w.group);
 if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function advance(){if(!session.checked)return;const s=session;s.i++;Object.assign(s,{checked:false,step:0,chosen:[],wrong:[],hinted:false});save();render();if(s.i===s.order.length){if(s.score===s.i)celebrate();window.scrollTo(0,0)}else if(window.innerWidth>610)window.scrollTo(0,0)}
function answers(id){return examData[id].flatMap(([a,b],i)=>a.v===b.v?[i+1]:[])}
function exam(){let s=session,k=item(),correct=answers(k),done=s.checked;
const rowWord=w=>`<span class="eWord">${display(w,done)}${!done&&[27,29,70,71].includes(w.id)?'<small>('+w.context+')</small>':''}${done?'<small>'+(w.time?'запомнить Е':(w.group===2?'':'я ')+accent(w.clue))+'</small>':''}</span>`;
$('.task').classList.add('examTask');$('.task').innerHTML=`<div class="ask">${done?'Нажмите на слово, чтобы увидеть разбор вверху.':'Укажите ряды, в которых в обоих словах пропущена одна и та же буква.'}</div><div class="exam">${examData[k].map(([a,b],n)=>{
let yes=s.chosen.includes(n+1),right=correct.includes(n+1);
if(done)return `<div class="row ${yes!==right?'bad':right?'good':''}"><i>${n+1}</i>${[a,b].map(w=>`<button class="reviewWord" onclick="examExplain(${w.id})" title="Разобрать слово">${rowWord(w)}</button>`).join('')}</div>`;
return `<button class="row ${done?(yes!==right?'bad':right?'good':''):yes?'chosen':''}" aria-pressed="${yes}" onclick="pickRow(${n+1})" ${done?'disabled':''}><i>${n+1}</i>${rowWord(a)}${rowWord(b)}</button>`}).join('')}</div><div class="response">${done?`<span class="${s.miss.includes(k)?'red':'green'}">Ваш ответ — ${s.chosen.join('')}. Верный ответ — ${correct.join('')}.</span>${nextBtn()}`:`<button class="primary" onclick="checkRows()" ${s.chosen.length?'':'disabled style="opacity:.55"'}>Проверить ${s.chosen.join('')}</button>`}</div>`;if(done){const seen=new Set();for(const w of examData[k].flat())if(!seen.has(w.group)){showExplanation(w);seen.add(w.group)}}}
function pickRow(i){const s=session;if(s.checked)return;s.chosen=s.chosen.includes(i)?s.chosen.filter(k=>k!==i):[...s.chosen,i].sort();save();exam()}
function checkRows(){if(session.checked||!session.chosen.length)return;let answer=session.chosen.join(''),right=answer===answers(item()).join('');tone(right);if(!right)mistake(answer);complete();save();render()}
function finish(){let s=session,m=state.mode;view='finish';main.innerHTML=`<div class="finish"><div class="scene"></div><h1>${s.review?'Повтор завершён':levels[m][0]}</h1><h2 class="green">С первой попытки · ${s.score} из ${s.order.length}</h2><p>${s.miss.length?'Требуют повторения — '+s.miss.length+'.':'Все ответы верны!'}</p><div class="actions">${s.miss.length?btn('Исправить ошибки','repeatMiss()','primary'):s.review?btn('К уровню','returnLevel()','primary'):m<5?btn('Следующий уровень','launch('+(m+1)+')','gold'):''}${btn('Пройти заново','launch(state.mode,true)','soft')}${btn('Уровни','menu()','soft')}</div></div>`+foot()}
function repeatMiss(){launch(state.mode,true,session.miss)}
function logbook(){let arr=state.errors;popup('Журнал ошибок',`<p>Всего записей — ${arr.length}</p>${arr.length?arr.map(e=>{let w=bank[e.id];return `<div class="log"><b>${e.mode===5?'ЕГЭ · Вариант '+(e.id+1)+' · Ответ '+answers(e.id).join(''):display(w,true)+' '+w.context}</b><small>${e.mode===5?examData[e.id].map((p,i)=>(i+1)+') '+p.map(w=>display(w,true)).join(', ')).join('<br>'):levels[e.mode][0]+' · '+detail(w)}</small><small class="red">Ваш выбор — ${e.guesses.join(', ')}</small>${e.fixed?'<b class="green">Исправлено</b>':btn('Повторить','repeatOne('+e.mode+','+e.id+')','hint')}</div>`}).join(''):'<p>Здесь появятся слова и задания, в которых возникли трудности.</p>'}`)}
function repeatOne(m,id){launch(m,true,[id])}
function returnLevel(){const m=state.mode;if(session.base)state.sets[m]=session.base;launch(m)}
function celebrate(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<64;i++){let x=document.createElement('i');x.className='confetti';x.style.cssText='left:'+Math.random()*96+'%;background:'+['#14bd9a','#ffbd38','#d066a5','#fa7757'][i%4]+';animation-delay:'+Math.random()+'s';document.body.append(x);setTimeout(()=>x.remove(),3500)}}
document.addEventListener('keydown',e=>{if(modal.open||view!=='play'||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='Enter'&&session.checked&&(!e.target.closest('button')||e.target.closest('.response .gold'))){e.preventDefault();advance();return}if(!session.checked&&/^[1-5]$/.test(e.key)){const n=+e.key;if(state.mode===5)pickRow(n);else document.querySelectorAll('.answer')[n-1]?.click()}});
soundBtn();homePage();
