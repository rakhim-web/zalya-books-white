const storeLink=document.querySelector('footer .store-address').outerHTML
const $=s=>document.querySelector(s)
const books=[
['Мастер и Маргарита','Михаил Булгаков',1,1966,'#27534b','В Москве появляется профессор, который заранее знает, чем закончится вечер на Патриарших. В разговор о судьбе вмешиваются театр, древний Ершалаим и любовь, ради которой Маргарита готова на любую сделку.','M15 87V56L24 65V39L30 29L36 39V60H44V32L50 9L56 32V60H65V49L72 35L79 49V64L85 57V87ZM42 87V74Q50 59 58 74V87'],
['Дюна','Фрэнк Герберт',2,1965,'#a44c26','Юный Пол Атрейдес попадает на планету, где воду берегут до последней капли. Чтобы выжить среди песков, наследнику могущественного рода придётся стать учеником тех, кого империя не замечает.','M7 68Q32 35 69 71T93 68M8 75Q44 92 92 48M12 81Q47 94 83 71M34 40A17 17 0 1 1 66 40Z'],
['Анна Каренина','Лев Толстой',1,1878,'#70253a','Две семейные истории движутся навстречу друг другу. Анна пробует отстоять право на любовь, а Левин пытается понять, из чего складывается счастье.','M50 90Q26 47 58 12Q80 53 50 90M50 74Q15 76 15 31Q51 48 50 74M50 78Q86 74 85 31Q50 48 50 78M50 90L58 12','Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.'],
['Думай медленно… решай быстро','Даниэль Канеман',3,2011,'#344b71','Почему яркий пример убеждает сильнее статистики? Канеман разбирает повседневные решения и показывает, как интуитивная догадка может опередить проверку фактов.','M50 12A35 35 0 1 0 50 82V12L79 30V65L50 82M50 21A26 26 0 1 0 50 73L69 60V36L50 21M50 31A16 16 0 1 0 50 63'],
['Белые ночи','Фёдор Достоевский',1,1848,'#293960','Четыре ночные прогулки по Петербургу сближают мечтателя и Настеньку. Он впервые решается рассказать о своём одиночестве, она ждёт возвращения другого.','M61 14A31 31 0 1 0 86 54A34 34 0 0 1 61 14M10 79H90M26 85H74','Была чудная ночь, такая ночь, которая разве только и может быть тогда, когда мы молоды, любезный читатель.'],
['Солярис','Станислав Лем',2,1961,'#28626a','На станции над живым океаном психолог Крис Кельвин встречает человека из собственного прошлого. Вопрос о контакте с чужим разумом оборачивается разговором о памяти и вине.','M18 50A32 32 0 1 1 82 50A32 32 0 1 1 18 50M7 66Q3 53 55 39T91 35Q71 63 7 66'],
['Искусство любить','Эрих Фромм',3,1956,'#864333','Фромм предлагает посмотреть на любовь как на способность, которую можно развивать. Какое место в ней занимают внимание, дисциплина и умение оставаться наедине с собой?','M50 88C-38 15 42 1 50 38C58 1 138 15 50 88M50 75Q10 24 50 49Q90 24 50 75'],
['От нуля к единице','Питер Тиль и Блейк Мастерс',4,2014,'#484260','Какие идеи ещё никто не превратил в продукт? Авторы предлагают основателям начать с узкого рынка и проверить, в чём их решение действительно уникально.','M16 32L50 12L84 32V68L50 88L16 68ZM16 32L50 52L84 32M50 52V88M50 12V32L68 42'],
['Машина времени','Герберт Уэллс',2,1895,'#785628','Путешественник переносится в далёкое будущее и обнаруживает мир без видимого труда. Чтобы вернуть исчезнувшую машину, ему придётся выяснить, на чём держится это благополучие.','M25 16H75Q70 43 50 50Q70 57 75 84H25Q30 57 50 50Q30 43 25 16M30 76L50 65L70 76Z'],
['Психология влияния','Роберт Чалдини',3,1984,'#4d633c','Почему мы соглашаемся на просьбу после небольшой услуги? Истории из торговли и социальной психологии помогают распознать принцип взаимности в действии.','M7 50Q50 0 93 50Q50 100 7 50M32 50A18 18 0 1 0 68 50A18 18 0 1 0 32 50M43 50A7 7 0 1 0 57 50A7 7 0 1 0 43 50'],
['Вишнёвый сад','Антон Чехов',1,1904,'#692b35','Семья возвращается в дом, который скоро уйдёт с торгов. Пока хозяева вспоминают детство, у нового покупателя уже есть план для сада.','M50 89V38M50 62L20 38M50 70L80 38M50 38Q25 13 18 39Q3 72 50 75Q97 72 82 39Q75 13 50 38','Поезд пришёл, слава богу. Который час?'],
['Хорошая стратегия, плохая стратегия','Ричард Румельт',4,2011,'#214843','На примерах компаний и организаций Румельт разбирает, как найти главное препятствие и связать разрозненные действия команды в единый план.','M10 78L35 36L46 55L66 18L90 78ZM35 78L46 55M53 40L66 49L76 43']
]
const genres=['Все книги','Классика','Фантастика','Психология','Бизнес']
let liked=new Set(),genre=0,mode='all',active=-1
try{liked=new Set(JSON.parse(localStorage.zalyaLikes||'[]'))}catch{}
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const search=$('#search'),sort=$('#sort'),modal=$('dialog'),grid=$('#grid')
const norm=s=>s.toLowerCase().replaceAll('ё','е').trim()
function heart(i,full=false){
 const label=liked.has(i)?'Убрать из избранного':'В избранное'
 return '<button class="'+(full?'btn':'round')+'" data-like="'+i+'" aria-pressed="'+liked.has(i)+'" aria-label="'+label+' — '+books[i][0]+'">'+icon('heart')+(full?label:'')+'</button>'
}
const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
const reveal='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting){
   entry.target.classList.remove('waiting')
   reveal.unobserve(entry.target)
  }
 }
},{rootMargin:'0px 0px 24px 0px'}):null
function observe(nodes){
 if(!reveal||motion.matches)return
 for(const node of nodes){
  if(node.getBoundingClientRect().top>=window.innerHeight){
   node.classList.add('waiting')
   reveal.observe(node)
  }
 }
}
const ease='cubic-bezier(0.22, 1, 0.36, 1)'
const week=[0,4,5,8]
function animateGrid(){
 if(motion.matches||!grid.animate)return
 const height=grid.getBoundingClientRect().height
 const previous=new Map()
 for(const card of grid.querySelectorAll('article:not(.leaving)')){
  const rect=card.getBoundingClientRect()
  if(rect.bottom>0&&rect.top<innerHeight)previous.set(card.dataset.id,{card,rect})
 }
 grid.getAnimations().forEach(a=>a.cancel())
 return ()=>{
  const bounds=grid.getBoundingClientRect()
  let delay=0
  for(const card of grid.querySelectorAll('article')){
   const old=previous.get(card.dataset.id)
   previous.delete(card.dataset.id)
   const rect=card.getBoundingClientRect()
   if(rect.top>=innerHeight||rect.bottom<=0)continue
   const dx=old?old.rect.left-rect.left:0
   const dy=old?old.rect.top-rect.top:18
   card.animate([
    {opacity:old?0.82:0,transform:'translate('+dx+'px,'+dy+'px) scale(.94)'},
    {opacity:1,transform:'none'}
   ],{duration:470,delay:Math.min(120,delay),fill:'backwards',easing:ease})
   delay+=32
  }
  for(const {card,rect} of previous.values()){
   card.inert=true
   card.classList.add('leaving')
   Object.assign(card.style,{position:'absolute',left:rect.left-bounds.left+'px',top:rect.top-bounds.top+'px',width:rect.width+'px',height:rect.height+'px'})
   grid.append(card)
   card.animate([{opacity:1},{opacity:0,transform:'scale(.91)'}],{duration:155,fill:'forwards'}).onfinish=()=>card.remove()
  }
  if(height!==bounds.height)grid.animate([{height:height+'px'},{height:bounds.height+'px'}],{duration:480,easing:ease})
 }
}
// Short original teasers, not quotations.
const teasers=[
 'Кто решает судьбу человека, если вечер уже предсказан?',
 'На Арракисе вода дороже золота. Кому доверится Пол?',
 'Какую цену Анна заплатит за право любить?',
 'Когда первое впечатление подводит нас?',
 'Четыре ночи, одна встреча и чужое обещание.',
 'Что, если океан способен прочитать ваши мысли?',
 'Можно ли научиться любить?',
 'Как создать то, чего ещё нет?',
 'Какую тайну хранит мир далёкого будущего?',
 'Почему так трудно отказать в ответ на услугу?',
 'Кто купит сад, где прошло их детство?',
 'Что отличает план действий от списка желаний?'
]
function render(animate=false){
 const finish=animate===true&&animateGrid()
 $('#saved b').textContent=liked.size
 $('#saved').setAttribute('aria-pressed',mode==='saved')
 $('#sectionTitle').textContent=mode==='saved'?'Избранное':mode==='week'?'Подборка недели':search.value?'Результаты поиска':'Каталог книг'
 $('#genres').innerHTML=genres.map((g,i)=>'<button data-g="'+i+'" aria-pressed="'+(i===genre)+'">'+g+'</button>').join('')
 const ids=books.map((_,i)=>i).filter(i=>{
 const [t,a,g]=books[i]
 return (!genre||g===genre)&&(mode==='all'||(mode==='week'?week.includes(i):liked.has(i)))&&norm(t+' '+a).includes(norm(search.value))
 })
 const hints=$('#suggestions')
 hints.hidden=!search.value||document.activeElement!==search
 hints.innerHTML=ids.slice(0,5).map(i=>'<button data-book="'+i+'">'+books[i][0]+'<small>'+books[i][1]+'</small></button>').join('')||'Ничего не найдено'
 const k=sort.value
 if(k)ids.sort((a,b)=>k==='3'?books[b][3]-books[a][3]:books[a][k].localeCompare(books[b][k],'ru'))
 grid.querySelectorAll('.waiting').forEach(node=>reveal?.unobserve(node))
 grid.innerHTML=ids.map(i=>{
 const [t,a,g,,bg,,path]=books[i]
 return `<article class="panel" data-id="${i}"><button class="details" data-book="${i}" aria-label="Подробнее — ${t}"><span class="shelf"><span class="volume" style="--binding:${bg}">
 <span class="spread"><span class="teaser">${teasers[i]}</span><span class="folio">01</span></span>
 <span class="leaf"></span><span class="leaf"></span><span class="leaf"></span>
 <span class="hinge"><span class="board"><span class="liner"><svg aria-hidden="true"><use href="#logo"/></svg></span><span class="cover print${i%4}" style="--bg:${bg};--paper:${['#e7e4d7','#efdfcc','#eed8cc','#dce2e8'][i%4]}"><small>${a}</small><span class="booktitle">${t}</span><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${path}"/></svg><span class="edition">ZALYA &nbsp; / &nbsp; ${String(i+1).padStart(2,'0')}</span></span></span></span></span></span><span class="genre">${genres[g]}</span><span class="title">${t}</span><span class="author">${a}</span></button>${storeLink}<div class="tools"><button class="read" data-book="${i}" ${books[i][7]?'data-read':''}>${books[i][7]?'Читать':'Быстрый просмотр'}</button>${heart(i)}</div></article>`
 }).join('')||'<div style="grid-column:1/-1"><p>'+((mode==='saved'&&!liked.size)?'Здесь появятся книги, которые вы отметите сердцем.':'По этим условиям книг не найдено.')+'</p><button class="btn" data-reset>Показать все книги</button></div>'
 if(finish)finish()
 observe(grid.querySelectorAll("article:not(.leaving)"))
}
function show(html){$('#inside').innerHTML=html+storeLink;if(!modal.open)modal.showModal()}
function details(i){
 active=i
 const [t,a,g,y,,desc,,excerpt]=books[i]
 show(`<div class="label">${genres[g]} · ${y}</div><h2>${t}</h2><p>${a}</p><p>${desc}</p>${excerpt?'<details><summary>Читать отрывок</summary><blockquote>'+excerpt+'</blockquote></details><br>':''}${heart(i,true)}`)
}
function openCatalog(next){
 mode=next;genre=0;search.value='';render();$('#catalog').scrollIntoView()
}
let touchInput=false
function closePreview(){
 grid.querySelectorAll('.peek').forEach(card=>card.classList.remove('peek'))
}
document.addEventListener('pointerdown',e=>{
 touchInput=e.pointerType==='touch'||e.pointerType==='pen'
 grid.classList.toggle('touch-mode',touchInput)
 if(!e.target.closest('.shelf'))closePreview()
})
grid.addEventListener('pointerover',e=>{
 if(e.pointerType==='mouse')grid.classList.remove('touch-mode')
})
document.addEventListener('keydown',e=>{
 touchInput=false
 if(e.key==='Escape')closePreview()
})
document.addEventListener('click',e=>{
 if(touchInput&&e.target.closest('.shelf')){
  const card=e.target.closest('article')
  const open=card.classList.contains('peek')
  closePreview()
  if(!open)card.classList.add('peek')
  return
 }
 if(e.target!==search)$('#suggestions').hidden=true
 const el=e.target.closest('button,a')
 if(!el)return
 const d=el.dataset
 if('book'in d){details(+d.book);if('read'in d)$('#inside details').open=true}
 if('like'in d){
  const i=+d.like
  liked.has(i)?liked.delete(i):liked.add(i)
  try{localStorage.zalyaLikes=JSON.stringify([...liked])}catch{}
  $('#saved b').textContent=liked.size
  if(mode==='saved'&&!liked.has(i))render(true)
  else {
   const button=grid.querySelector('[data-like="'+i+'"]')
   if(button)button.outerHTML=heart(i)
  }
  if(modal.open)el.outerHTML=heart(active,true)
  const current=document.querySelector((modal.open?'#inside ':'#grid article:not(.leaving) ')+'[data-like="'+i+'"]')
  if(current){
   if(e.detail===0)current.focus({preventScroll:true})
   if(liked.has(i)&&!motion.matches){
    current.querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(1.38)',offset:.35},{transform:'scale(.94)',offset:.7},{transform:'scale(1)'}],{duration:470,easing:'ease-out'})
   }
  }
 }
 if('g'in d){genre=+d.g;render(true);if(e.detail===0)$('#genres').children[genre].focus({preventScroll:true})}
 if('week'in d)openCatalog('week')
 if(el.id==='saved')openCatalog(mode==='saved'?'all':'saved')
 if('reset'in d||el.hash==='#catalog')openCatalog('all')
 if(el.id==='close')modal.close()
 if(el.id==='about')show('<h2>О Zalya Books</h2><p>Мы собираем небольшую библиотеку для совместного чтения. Здесь можно познакомиться с книгой по аннотации, прочитать первые строки классики и составить личный список.</p><p>Тема этой недели — «Знакомый мир чужими глазами». Начните с петербургских прогулок мечтателя и закончите путешествием на Солярис.</p><button class="btn primary" data-week onclick="this.closest(\'dialog\').close()">К подборке</button>')
})
modal.onclick=e=>{if(e.target===modal)modal.close()}
sort.onchange=()=>render(true)
search.oninput=()=>{
 mode='all';genre=0;render()
}
search.onfocus=render
search.onkeydown=e=>{if(e.key==='Enter'){search.blur();$('#suggestions').hidden=true;$('#catalog').scrollIntoView()}if(e.key==='Escape')$('#suggestions').hidden=true}
const quotes=[['Краткость — сестра таланта.','Антон Чехов'],['Мы все учились понемногу чему-нибудь и как-нибудь.','Александр Пушкин'],['В человеке должно быть всё прекрасно: и лицо, и одежда, и душа, и мысли.','Антон Чехов'],['Счастливые часов не наблюдают.','Александр Грибоедов']]
let q=Math.floor(Date.now()/86400000)%quotes.length
function quote(){$('blockquote').textContent='«'+quotes[q][0]+'»';$('cite').textContent=quotes[q][1]}
$('#next').onclick=()=>{q=(q+1)%quotes.length;quote()}
$('form').onsubmit=e=>{
 e.preventDefault()
 try{localStorage.zalyaNewsletter=$('form input').value.trim();$('#publisher small').textContent='Заявка сохранена в этом браузере. Отправка писем не подключена.';e.target.reset()}
 catch{$('#publisher small').textContent='Браузер не разрешает сохранять данные.'}
}
const stage=$('.stage')
stage.addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType!=='mouse')return
 const box=stage.getBoundingClientRect()
 const x=(e.clientX-box.left)/box.width
 const y=(e.clientY-box.top)/box.height
 stage.style.setProperty('--ry',(x-.5)*11+'deg')
 stage.style.setProperty('--rx',(.5-y)*9+'deg')
 stage.style.setProperty('--gx',x*100+'%')
 stage.style.setProperty('--gy',y*100+'%')
})
function rest(){
 for(const key of ['--rx','--ry','--gx','--gy'])stage.style.removeProperty(key)
}
stage.addEventListener('pointerleave',rest)
stage.addEventListener('pointercancel',rest)
const header=$('header')
function compact(){
 if(window.scrollY>48)header.classList.add('compact')
 else if(window.scrollY<12)header.classList.remove('compact')
}
window.addEventListener('scroll',compact,{passive:true})
compact()
render()
quote()
for(const id of week.slice(0,3)){
 const cover=grid.querySelector('[data-id="'+id+'"] .cover')
 if(cover)$('.stack').append(cover.cloneNode(true))
}
observe(document.querySelectorAll('.end section, #community-title, #catalog .heading, #genres'))