'use strict'
const lessons=raw.trim().split('#').slice(1).map((part,j)=>{
 const [head,...lines]=part.trim().split('\n'),[title,pt,intro]=head.split('|')
 const cards=lines.map((l,i)=>{const [pic,txt,ru,note]=l.split('|'),match=txt.match(/\*(?:\[([^\]]+)\]|([\p{L}-]+))/u),word=match[1]||match[2];return {pic,pt:txt.replace(match[0],word),word,blank:txt.replace(match[0],'____'),ru,note,key:j+'-'+i,j,i}})
 return {title,pt,intro,cards,j}
})
const all=lessons.flatMap(l=>l.cards),$=id=>document.getElementById(id),root=$('root'),tts=window.speechSynthesis
const names=['Изучить','Вспомнить','На слух','Пропуск','Тест'],days=[1,3,7,14,30],pad=n=>String(n).padStart(2,'0')
let data={items:{},best:{},last:0},storage=true
try{if(localStorage.fisio25)data=JSON.parse(localStorage.fisio25)
else for(let [i,ok] of Object.entries(JSON.parse(localStorage.fisio01||'{}')))data.items['0-'+i]={ok,due:ok?Date.now()+86400000:0,level:0}
}catch{storage=false}
function save(){try{localStorage.fisio25=JSON.stringify(data)}catch{storage=false}}
function shuffle(list){let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let lesson,mode,queue,pos,errors,score,card,kind,options,locked,reviewing
const due=()=>all.filter(c=>data.items[c.key]?.due<=Date.now())
const known=l=>l.cards.filter(c=>data.items[c.key]?.ok).length
const button=(txt,fn,cls='')=>`<button class="${cls}" onclick="${fn}">${txt}</button>`
function go(j){
 tts?.cancel();window.scrollTo(0,0)
 if(j<0){history.replaceState(null,'',location.pathname);menu();return}
 history.replaceState(null,'','#'+(j+1));lesson=lessons[j];data.last=j;save();begin(0)
}
function menu(){
 $('home').hidden=true
 let l=lessons[data.last],num=due().length
 root.innerHTML=`<section class="hero"><div><div class="tag">PT–PT · Урок ${pad(l.j+1)}</div><h1>${l.title}</h1><small>${l.pt}</small><br>${button('Открыть урок →','go('+l.j+')')}</div><aside>${art(l.cards[0].pic)}</aside></section>
 <div class="row">${button('Повторить · '+num,'review()',num?'primary':'')} ${button('Ошибки · '+all.filter(c=>data.items[c.key]?.ok===false).length,'review(true)')}</div>
 <button class="full" onclick="go(25)">Уроки 26–30 · Симптомы и самочувствие →</button><div id="empty" role="status"></div><h3>${lessons.length} уроков · ${all.length} карточек</h3><div class="sub">Уверенно · ${lessons.reduce((n,x)=>n+known(x),0)} из ${all.length} · ${storage?'прогресс на этом устройстве':'хранилище недоступно'}</div>
 <input type="search" placeholder="Поиск по теме или фразе · RU / PT" aria-label="Поиск" oninput="catalog(this.value)"><section id="catalog"></section>`
 catalog('')
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function catalog(query){
 let html='',q=norm(query)
 for(let [a,b,name] of [[0,4,'Основы'],[4,14,'Движения'],[14,17,'Анатомия'],[17,25,'Разговор с пациентом'],[25,lessons.length,'Симптомы и самочувствие']]){
 let rows=''
 for(let l of lessons.slice(a,b)){
 const matches=text=>(' '+norm(text).replace(/[^a-zа-яё0-9]+/g,' ')).includes(' '+q.replace(/[^a-zа-яё0-9]+/g,' '))
 let found=q?l.cards.filter(c=>matches(c.pt+' '+c.ru+' '+c.note)):[]
 if(!found.length&&(!q||matches(l.title+' '+l.pt)))found.push(null)
 for(let match of found){
 let n=known(l),i=match?match.i:0
 rows+=`<button class="lesson" onclick="go(${l.j});${i?'pos='+i+';draw()':''}">${art(l.cards[i].pic)}<span>${pad(l.j+1)} · ${l.title}<small>${q&&match?match.pt:l.pt}</small><i><b style="width:${n/12*100}%"></b></i></span><em>${n}/12</em></button>`
 }}
 if(rows)html+='<h3>'+name+'</h3><div class="list">'+rows+'</div>'
 }
 $('catalog').innerHTML=html||'<p>Совпадений нет. Попробуй часть слова.</p>'
}
function review(wrong=false){
 let list=wrong?all.filter(c=>data.items[c.key]?.ok===false):due()
 if(!list.length){$('empty').textContent=wrong?'Пока нет ошибок.':'Сегодня повторять нечего. Выбери любой урок.';return}
 lesson=lessons[list[0].j];begin(1,shuffle(list).slice(0,12),true)
}
function begin(m,list,mixed=false){
 mode=m;reviewing=mixed;queue=list||(!m?lesson.cards:shuffle(lesson.cards));pos=score=0;errors=[];$('home').hidden=false;draw()
}
function sound(){return '<div class="row">'+button('▶ Слушать','say(1)')+button('▷ Медленно','say(.72)')+'</div><div id="warning" role="status"></div>'}
function say(rate){
 let v=tts?.getVoices().find(v=>/^pt[-_]pt$/i.test(v.lang))
 if(!v){$('warning').textContent='Нет голоса Português (Portugal). Добавь его в настройках речи или открой текст.';return}
 tts.cancel();let u=new SpeechSynthesisUtterance(card.pt);u.voice=v;u.lang='pt-PT';u.rate=rate;u.onerror=e=>{if($('warning')&&!['canceled','interrupted'].includes(e.error))$('warning').textContent='Звук недоступен. Открой текст.'};tts.speak(u)
}
function topPanel(){
 let l=lessons[card.j]
 root.innerHTML=`<div class="narrow"><div class="spread"><span class="tag">${reviewing?'Повторение':'Урок '+pad(l.j+1)} · ${l.pt}</span><small>${pos+1}/${queue.length}</small></div><h1>${l.title}</h1><progress value="${pos+1}" max="${queue.length}"></progress>
 ${reviewing?'':'<div class="mode">'+names.map((n,i)=>button(n,'begin('+i+')',mode===i?'sel':'')).join('')+'</div>'}
 ${mode===0?'<details '+(!pos?'open':'')+'><summary>Подсказка к уроку</summary><p>'+l.intro+'</p></details>':''}
 <section class="panel" id="panel" aria-live="polite"></section><div id="below" class="row"></div></div>`
}
function answer(c){return art(c.pic)+'<h2 lang="pt-PT">'+c.pt+'</h2><p>'+c.ru+'</p>'+sound()+'<div class="note">'+c.note+'</div>'}
function bank(){
 if(card.j!==26||mode!==3)return ''
 return '<details><summary>Банк слов · выбрать ответ</summary><div class="choices">'+shuffle(lesson.cards).map(x=>button(x.word,'chooseWord('+x.i+')')).join('')+'</div></details>'
}
function chooseWord(i){$('entry').value=lesson.cards[i].word;checkWord()}
function draw(){
 tts?.cancel();window.scrollTo(0,0);locked=false
 if(pos===queue.length){finish();return}
 card=queue[pos];kind=mode===4?[4,3,5][pos%3]:mode;topPanel()
 let panel=$('panel'),c=card
 if(kind===0){
 panel.innerHTML=answer(c)
 $('below').innerHTML=(pos?button('← Назад','pos--;draw()'):'')+button(pos===queue.length-1?'Завершить':'Дальше →','next()','primary')
 }else if(kind===1){
 panel.innerHTML=art(c.pic)+'<p>'+c.ru+'</p><h2>Скажи по-португальски</h2>'+button('Проверить себя','flip()','primary full')
 }else if(kind===3){
 panel.innerHTML=art(c.pic)+'<p>'+c.ru+'</p><h2 lang="pt-PT">'+c.blank+'</h2><form onsubmit="checkWord();return false"><input id="entry" autocomplete="off" spellcheck="false" autocorrect="off" autocapitalize="off" lang="pt-PT" aria-label="Пропущенное слово" placeholder="Слово или выражение">'+button('Проверить','','primary full')+'</form>'+bank()+button('Не помню','rate(false)','full')
 }else{
 let pool=lessons[c.j].cards.filter(x=>x.key!==c.key&&x.pt!==c.pt&&x.ru!==c.ru)
 options=shuffle([c,...shuffle(pool).slice(0,3)])
 panel.innerHTML=(kind===2?'<b>Послушай и выбери перевод</b>'+sound()+'<div id="script"></div>':art(c.pic)+'<h2>'+ (kind===4?c.ru:c.pt)+'</h2>')+'<div class="choices">'+options.map((x,i)=>button((kind===2?art(x.pic):'')+(kind===4?x.pt:x.ru),'rate(options['+i+']===card)')).join('')+'</div>'+(kind===2?button('Открыть текст','transcript()','full'):'')
 }
}
function transcript(){$('script').textContent=card.pt}
function flip(){$('panel').innerHTML=answer(card)+'<div class="row">'+button('Повторить','rate(false)')+button('Вспомнил','rate(true)','primary')+'</div>'}
function checkWord(){
 let val=$('entry').value.trim().replace(/\s+/g,' ').toLowerCase().replace(/[.!?]+$/,'').normalize('NFC')
 if(!val){$('entry').focus();return}
 let correct=card.word.toLowerCase()
 rate(val===correct,val!==correct&&norm(val)===norm(correct)?'Проверь диакритику · '+card.word:'')
}
function rate(ok,note=''){
 if(locked)return;locked=true;tts?.cancel()
 let prev=data.items[card.key],now=Date.now(),level=!ok||!prev?.ok?0:Math.min(4,prev.level+(prev.due<=now?1:0))
 if(ok)score++;else errors.push(card)
 data.items[card.key]=ok&&prev?.ok&&prev.due>now?prev:{ok,level,due:ok?now+days[level]*86400000:0}
 save()
 if(kind===1){next();return}
 $('panel').innerHTML='<b class="'+(ok?'ok':'bad')+'">'+(note||(ok?'Верно!':'Повторим ещё раз'))+'</b>'+answer(card)+button(pos+1===queue.length?'Итоги':'Дальше →','next()','primary full')
 window.scrollTo(0,0)
}
function next(){pos++;draw()}
function finish(){
 if(mode===4){data.best[lesson.j]=Math.max(score,data.best[lesson.j]||0);save()}
 let more=due().length
 root.innerHTML='<section class="panel narrow"><div class="tag">'+(reviewing?'Повторение':names[mode])+'</div><h1>'+(mode?'Верно · '+score+' из '+queue.length:'Карточки изучены')+'</h1><p>'+(mode===4?'Лучший тест по уроку · '+data.best[lesson.j]+'/12':mode?'Сложных карточек · '+errors.length:'Теперь попробуй без подсказки.')+'</p>'+
 (errors.length?button('Повторить ошибки','begin(1,errors.slice(),true)','full primary'):'')+
 (reviewing?(more?button('Ещё на повторение · '+more,'review()','full'):''):mode<4?button(names[mode+1]+' →','begin('+(mode+1)+')','full primary'):lesson.j<lessons.length-1?button('Следующий урок →','go('+(lesson.j+1)+')','full primary'):'')+button('К списку уроков','go(-1)','full')+'</section>'
}
tts?.getVoices()
let initial=Number(location.hash.slice(1))-1
if(lessons[initial]){lesson=lessons[initial];begin(0)}else menu()
if('serviceWorker' in navigator){
navigator.serviceWorker.addEventListener('controllerchange',async()=>{if(await caches.has('fisio-30-v1'))$('statusLine').textContent='Курс сохранён для занятий без сети.'})
navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{$('statusLine').textContent=await caches.has('fisio-30-v1')?'Курс сохранён для занятий без сети.':'Обновление курса…'}).catch(()=>$('statusLine').textContent='Офлайн-режим недоступен.')
}
