const fullButton=document.getElementById('expand')
const fullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement
function syncScreen(){
 const label=fullscreen()?'Zmenšit':'Celá obrazovka'
 fullButton.textContent=label
 fullButton.setAttribute('aria-label',label)
}
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,syncScreen)
let screenNotice
fullButton.onclick=async()=>{
 const root=document.documentElement
 try{
  if(fullscreen()){
   await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
  }else{
   await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
   try{await screen.orientation.lock('landscape')}catch{}
  }
 }catch{
  const note=document.getElementById('notice')
  note.hidden=false
  note.textContent='Prohlížeč nepovolil celou obrazovku. Otoč telefon na šířku, hra se přizpůsobí.'
  clearTimeout(screenNotice)
  screenNotice=setTimeout(()=>note.hidden=true,4000)
 }
 syncScreen()
}

const colors=['#ff477e','#ff8c1f','#ffd21c','#20cd73','#22a8fa','#a065ff'];
const names=['růžovou','oranžovou','žlutou','zelenou','modrou','fialovou'];
const $=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
function brick(c,i){
 if(byParts)return `<span class="piece">${letter(i)}</span>`
 const stud=x=>`<g transform="translate(${x} 7)">
   <rect x="-9" y="0" width="18" height="8" rx="3" fill="${c}"/>
   <ellipse rx="9" ry="4.3" fill="${c}" stroke="white" stroke-width="1.7"/>
   <ellipse rx="7" ry="3" fill="white" opacity=".48"/></g>`
 return `<svg viewBox="0 0 80 57" aria-hidden="true">
  <path d="M3 16L15 7H74Q79 7 79 13V42L68 54H4Z" fill="${c}"/>
  <path d="M3 16L15 7H74L67 16Z" fill="white" opacity=".45"/>
  <path d="M67 16L78 9V42L67 54Z" fill="#331062" opacity=".26"/>
  ${stud(24)}${stud(56)}
  <rect x="2" y="15" width="67" height="41" rx="8" fill="${c}"/>
  <rect x="2" y="15" width="67" height="41" rx="8" fill="url(#brick-gloss)"/>
  <path d="M6 29V23Q6 19 11 19H26" fill="none" stroke="#fff" opacity=".72" stroke-width="3" stroke-linecap="round"/>
  <text class="glyph" x="35" y="50">${letter(i)}</text></svg>`
}
function tone(n=0){if(!sound)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();let o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.type='sine';o.frequency.value=523.25*Math.pow(2,n/12);g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.45);o.start();o.stop(audio.currentTime+.45)}catch{}}
function sparkle(x,y){let e=document.createElement('span');e.className='spark';e.textContent='✨';e.style.left=x+'%';e.style.top=y+'%';$('world').append(e);setTimeout(()=>e.remove(),1100)}
function setText(title,sub,hint){$('instruction').textContent=title;$('subtitle').textContent=sub;$('hint').textContent=hint}
function config(){return levels[level]}
function color(i){return colors[i%colors.length]}
function startDrag(e,i,inv){
 if(!e.isPrimary||e.button!==0)return
 delete inv.dataset.handled
 if(inv.disabled||placed.has(i)||stage!==1)return
 const startX=e.clientX,startY=e.clientY
 let ghost
 inv.setPointerCapture(e.pointerId)
 function move(ev){
  if(ev.pointerId!==e.pointerId)return
  if(!ghost&&Math.hypot(ev.clientX-startX,ev.clientY-startY)>8){
   ghost=document.createElement('div')
   ghost.className='drag-ghost'
   ghost.innerHTML=brick(color(i),i)
   document.body.append(ghost)
  }
  if(ghost){
   ghost.style.left=(ev.clientX-32)+'px'
   ghost.style.top=(ev.clientY-27)+'px'
  }
 }
 function end(ev){
  if(ev.pointerId!==e.pointerId)return
  inv.removeEventListener('pointermove',move)
  inv.removeEventListener('pointerup',end)
  inv.removeEventListener('pointercancel',end)
  ghost?.remove()
  if(ev.type==='pointercancel'||!inv.isConnected)return
  // Po rychlém tahu Chrome někdy vynechá následující click. Dotyk proto
  // vyhodnotíme už při zvednutí prstu. Případný druhý click přeskočíme.
  if(!ghost&&ev.pointerType!=='touch')return
  inv.dataset.handled='yes'
  if(!ghost){place(i);return}
  const r=document.querySelector('.land').getBoundingClientRect()
  const x=(ev.clientX-r.left)/r.width*1200,y=(ev.clientY-r.top)/r.height*590
  const hit=config().slots.some(([sx,sy])=>x>sx-25&&x<sx+config().width+25&&y>sy-35&&y<sy+(railway?145:65))
  if(hit)place(i)
  else $('hint').textContent=railway?'Pusť slabiku na vagónek nebo na ni ťukni.':'Pusť kostku na světlá políčka stavby. Nebo na ni klikni v košíku.'
 }
 inv.addEventListener('pointermove',move)
 inv.addEventListener('pointerup',end)
 inv.addEventListener('pointercancel',end)
}

// Postup se ukládá podle stálých identifikátorů, pořadí kol lze měnit.
const storageKey='verunka-slova-v2'
let progress={done:[],turns:{},mode:'nazev'}
try { Object.assign(progress,JSON.parse(localStorage.getItem(storageKey))) } catch {}
// Vlastní výběr slov a pokladů. Procvičování slabik neposune příběhová kola.
const groups=[...new Set(cviceni.map(k=>k.group))]
progress.practiced??=[]
progress.trained??=[]
if(!practiceLetters.includes(progress.focusLetter))progress.focusLetter=''
progress.popped??=[]
progress.rides??=[]
progress.pairsDone??=[]
const playModes=['letters','parts','training','balloon','train','memory']
let playMode=progress.memory?'memory':progress.railway?'train':progress.balloons?'balloon':progress.training?'training':progress.byParts?'parts':'letters'
let memory,training,balloons,railway,byParts,levels,level
function changeBuilding(next,announce=true,target){
 if(playMode===next&&levels&&!target)return
 playMode=next
 memory=next==='memory'
 training=next==='training'
 balloons=next==='balloon'
 railway=next==='train'
 byParts=railway||next==='parts'
 const choices={
  letters:[kola,'id',progress.id],
  parts:[cviceni,'word',progress.practiceWord],
  balloon:[balloonLevels,'word',progress.balloonWord],
  train:[trainLevels,'word',progress.trainWord],
  memory:[memoryLevels,'subject',progress.memoryRound]
 }
 const [list,key,saved]=training?[trainingLevels(progress.focusLetter),'key',progress.trainingKey]:choices[next]
 levels=list
 level=Math.max(0,levels.findIndex(k=>k[key]===(target??saved)))
 reset(announce)
}
for(const name of playModes)$(name+'Mode').onclick=()=>changeBuilding(name)
let stage,lit,walkTimer,walkAnimation,audio,help=0,sound=true
const collected=new Set(), placed=new Set(), voice=new Audio()
const letter=i=>config().tiles[i]
const nextBrick=()=>config().letters.findIndex((_,i)=>!placed.has(i))
const stars=[[30,37],[40,22],[52,36],[64,22],[74,37]]
function save(){
 progress.memory=memory
 progress.railway=railway
 progress.balloons=balloons
 if(!balloons)progress.training=training
 if(playMode==='letters'||playMode==='parts')progress.byParts=byParts
 if(memory)progress.memoryRound=config().subject
 else if(railway)progress.trainWord=config().word
 else if(balloons)progress.balloonWord=config().word
 else if(training)progress.trainingKey=config().key
 else if(byParts)progress.practiceWord=config().word
 else progress.id=config().id
 updateMapButton()
 try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}
}
let currentClip
function silence(){voice.pause();voice.onended=null;currentClip=null}
function say(key,then,keepPlaying=false){
 if(keepPlaying&&currentClip===key&&!voice.paused&&!voice.ended)return
 silence()
 if(!sound)return
 currentClip=key
 const directory=key.startsWith('hlas-')?'zvuky/':'zvuky/kiki/'
 voice.src=directory+encodeURIComponent(key)+'.mp3'
 if(then)voice.onended=()=>say(then)
 voice.play().catch(e=>{if(sound&&e.name!=='AbortError')$('hint').textContent='Zvuk se nepodařilo přehrát.'})
}
function speak(i,then){say((byParts?'slabika':progress.mode)+'-'+letter(i),then)}
function mode(){
 $('mode').textContent=progress.mode==='nazev'?'Názvy':'Hlásky'
 $('mode').title='Přepnout mezi názvy písmen a hláskami'
}
$('mode').onclick=()=>{
 progress.mode=progress.mode==='nazev'?'hlas':'nazev'
 mode();save();speak(nextBrick()<0?0:nextBrick())
}
$('sound').onclick=()=>{
 sound=!sound
 if(!sound)silence()
 if(railway&&stage===2)trainReader(true)
 if(training&&stage===1){
  showPattern()
  trainingInstructions(config())
 }
 $('sound').textContent=sound?'♫ Vypnout zvuk':'♫ Zapnout zvuk'
 $('sound').setAttribute('aria-pressed',sound)
 if(balloons&&stage===1)repeatBalloonCue()
 else tone(0)
}
$('word').onclick=()=>{
 const l=config()
 if(l.syllables)selectSyllable(null)
 else if(!sound)$('sound').click()
 say(l.word)
 magic()
}
$('pattern').onclick=()=>{
 const l=config()
 if(training&&!sound&&l.lesson!=='vzor'){
  showPattern($('pattern').getAttribute('aria-expanded')!=='true')
 }else say(l.word)
}
function showPattern(reveal=false){
 const l=config(),button=$('pattern')
 const masked=l.lesson==='dopln'
 const blind=l.lesson==='sama'||l.lesson==='vety'
 let label=l.label
 if(!reveal&&masked)label=l.letters.map((c,i)=>i===l.hole?'_':c).join('')
 if(!reveal&&blind)label=''
 illustrate(button,label)
 button.removeAttribute('aria-expanded')
 if(!sound&&(blind||masked)){
  button.setAttribute('aria-expanded',String(reveal))
  button.setAttribute('aria-label',reveal?'Skrýt vzor':'Ukázat vzor')
  const prompt=document.createElement('small')
  prompt.textContent=reveal?'Skrýt':'Vzor'
  button.append(prompt)
 }else button.setAttribute('aria-label',blind||masked?'Poslechni si '+(l.boundary>0?'větu':'slovo'):'Poslechni si '+l.label)
}
function illustrate(element,label=''){
 const l=config()
 const key=l.subject||l.word
 if(pictures[key])element.innerHTML=picture(key)
 else element.textContent=l.icon
 if(label)element.append(' '+label)
}
function magic(){
 const l=config(), box=$('magic')
 box.replaceChildren()
 const actor=document.createElement('span')
 illustrate(actor)
 actor.className=l.motion
 box.append(actor)
 for(let i=0;i<7;i++){
  const e=document.createElement('i')
  e.innerHTML='<svg viewBox="-16 -16 32 32"><use href="#shine" stroke="#ffb346" stroke-width="1.5"/></svg>'
  e.style.cssText=`left:${18+i*10}%;top:${18+(i*29)%45}%;animation-delay:${i*.12}s`
  box.append(e)
 }
}
// Každá krajina určuje břehy a umístění postav. Délka mostu je proměnlivá.
const banks=[
 [490,775,425,425,43,270,395,850,380,960,383],
 [450,786,410,410,0,240,365,880,345,990,350],
 [425,790,420,360,0,230,390,855,315,965,330],
 [390,822,470,310,0,215,420,875,255,990,255],
 [345,881,430,310,0,195,390,930,255,1030,267],
 [365,835,438,438,87,215,383,916,375,1030,391],
 [366,836,404,404,-55,213,356,916,340,1024,361]
]
const spots=[[5,74],[31,30],[88,73],[68,35],[39,78],[14,29],[58,78],[81,29],[49,32],[25,81]]
// Na louce necháme volný ocas Hvězdičky a začátek mostu i při slově SLUNCE.
const meadowSpots=[[4,78],[31,30],[88,73],[68,35],[32,82],[14,29],...spots.slice(6)]

// Scéna se natahuje podle displeje. Postavě zachováme proporce a kopyta na zemi.
if(window.ResizeObserver){
 new ResizeObserver(([entry])=>{
  const {width,height}=entry.contentRect
  if(!width||!height)return
  const ratio=(width/1200)/(height/590)
  const sx=Math.min(1,1/ratio),sy=Math.min(1,ratio)
  $('pony-size').setAttribute('transform',`translate(0 ${67*(1-sy)}) scale(${sx} ${sy})`)
 }).observe(document.querySelector('.land'))
}
function prepare(l){
 const variant=(progress.turns[l.id]||0)%l.volby.length
 ;[l.word,l.icon,l.motion,l.reading,l.syllables]=l.volby[variant]
 l.letters=byParts?l.syllables:Array.from(l.word.replace(' ',''))
 l.count=l.letters.length
 l.tiles=l.letters.slice()
 if(l.lesson==='dopln'){
  // Písmena předem položená na mostě do nabídky nepatří.
  l.hole=progress.focusLetter?l.word.indexOf(progress.focusLetter):
   l.word==='ŽÁBA'&&!completed(l)?2:Math.floor(Math.random()*l.count)
  const alternatives=shuffle(practiceLetters.filter(ch=>ch!==l.letters[l.hole]))
  l.tiles.push(...alternatives.slice(0,2))
  l.letters.forEach((_,i)=>{if(i!==l.hole)placed.add(i)})
 }
 l.split=byParts?l.boundary:l.word.indexOf(' ')
 l.label=l.boundary>0?l.reading:l.word
 if(railway)return prepareTrain(l)
 const [bankLeft,bankRight,y0,y1,arc,x,y,ex,ey,cx,cy]=banks[l.scena]
 l.start=[x,y];l.end=[ex,ey];l.chest=[cx,cy]
 const gap=l.split<0?0:byParts?42:26
 const minWidth=byParts?99:training||balloons?68:51
 const extra=Math.max(0,minWidth*l.count+gap-(bankRight-bankLeft))/2
 const left=bankLeft-extra,right=bankRight+extra
 l.width=(right-left-gap)/l.count
 l.slots=l.letters.map((_,i)=>{
  const t=i/(l.count-1)
  return [left+i*l.width+(gap&&i>=l.split?gap:0),y0+(y1-y0)*t-arc*Math.sin(t*Math.PI)]
 })
}
function drawSlot(i,filled=false){
 if(railway)return drawCarriage(i,filled)
 const l=config(),w=l.width
 if(byParts){
  const slot=$('slot'+i)
  // Prázdná políčka napovídají pořadí, správnou slabiku vybírá dítě.
  if(filled)slot.dataset.part=i
  slot.classList.toggle('compact',w<118&&letter(i).length===3)
  slot.innerHTML=`<rect y="6" width="${w-4}" height="67" rx="14" fill="#533885" opacity=".45"/>
   <rect width="${w-4}" height="66" rx="14" fill="#f3fbff" stroke="white" stroke-width="4" ${filled?'':'stroke-dasharray="9 5"'}/>
   <text x="${w/2-2}" y="49" text-anchor="middle" font-weight="900" font-size="46" fill="#705b9b" class="${filled?'glyph':''}">${filled?letter(i):i+1}</text>`
  return
 }
 const slot=$('slot'+i), c=filled?color(i):'#eefaff'
 let text=stage&&(!balloons||filled)?letter(i):''
 if(training&&!filled&&l.lesson!=='vzor')text=l.lesson==='dopln'?'?':''
 slot.classList.toggle('missing',l.lesson==='dopln'&&!filled)
 slot.innerHTML=`<rect y="6" width="${w}" height="51" rx="8" fill="#533885" opacity=".55"/>
 <rect width="${w}" height="50" rx="7" fill="${c}" stroke="white" stroke-width="2" ${filled?'':'stroke-dasharray="6 4"'}/>
 ${filled?`<rect width="${w}" height="50" rx="7" fill="url(#brick-gloss)"/>`:''}
 <text x="${w/2}" y="40" text-anchor="middle" font-weight="900" font-size="39" fill="#432368" class="${filled?'glyph':''}">${text}</text>`
}
// Výběr zůstává viditelný i po doznění slabiky a funguje také bez zvuku.
function selectSyllable(selected){
 const buttons=$('syllables').querySelectorAll('button')
 let i=0
 buttons.forEach((button,index)=>{
  const active=index===selected
  button.setAttribute('aria-pressed',String(active))
  if(memory){
   memoryPair.text.children[index].classList.toggle('spoken',active)
   return
  }
  const size=byParts?1:config().syllables[index].length
  for(let n=0;n<size;n++){
   $('slot'+i++).classList.toggle('reading',active)
  }
 })
}
function showSyllables(l=config()){
 const box=$('syllables')
 box.replaceChildren()
 $('inventory').hidden=true
 $('tray-title').textContent='Slabiky'
 $('count').textContent='Ťukni na slabiku.'
 box.hidden=false
 let i=0
 l.syllables.forEach((part,index)=>{
  if(index){
   const dash=document.createElement('span')
   if(index===l.boundary){
    dash.className='word-gap'
    dash.textContent=' '
   }else dash.textContent='–'
   dash.setAttribute('aria-hidden','true')
   box.append(dash)
  }
  const button=document.createElement('button')
  button.id='syllable'+index
  button.dataset.part=index
  button.setAttribute('aria-label','Slabika '+part)
  button.setAttribute('aria-pressed','false')
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2Z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  button.append(part)
  const playPart=()=>{
   selectSyllable(index)
   say('slabika-'+part)
  }
  // Po prudkém přetažení může Chrome u dalšího dotyku vynechat click.
  // Reagujeme pouze na dotyk začatý přímo na této slabice.
  let touchId=null
  button.onpointerdown=e=>{
   delete button.dataset.handled
   if(e.isPrimary&&e.pointerType==='touch')touchId=e.pointerId
  }
  button.onpointercancel=()=>{touchId=null}
  button.onpointerup=e=>{
   if(e.pointerId!==touchId)return
   touchId=null
   button.dataset.handled='yes'
   if(button.contains(document.elementFromPoint(e.clientX,e.clientY)))playPart()
  }
  button.onclick=e=>{if(!e.detail||!button.dataset.handled)playPart()}
  box.append(button)
  if(!byParts&&!memory)for(const ch of part)$('slot'+i++).dataset.part=index
 })
}
function clearHint(){
 help=0
 $('tip').hidden=true
 document.querySelector('.pointed')?.classList.remove('pointed')
}
// Krátká reakce se může opakovat i při rychlém sbírání kostek.
function react(character,expression){
 const actor=$(character)
 delete actor.dataset.expression
 void $('world').offsetWidth
 actor.dataset.expression=expression
}
$('kiki').onclick=()=>{
 if(stage===3)return
 if(memory){memoryHint();return}
 if(railway&&stage===2){
  if(sound)readTrain(0)
  else{
   const buttons=[...$('syllables').querySelectorAll('button')]
   const current=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')
   selectSyllable((current+1)%config().count)
  }
  return
 }
 if(balloons&&stage===1){hintBalloon();return}
 const target=stage===0?document.querySelector('.collect:not([hidden]),.cover'):stage===1?$('inv'+nextBrick()):stage===1.5?$('star'+lit):$('chest')
 if(!target)return
 react('kiki','help')
 const cover=target.classList.contains('cover')
 const i=stage===1?nextBrick():stage===0&&!cover?Number(target.id.slice(7)):-1
 help=Math.min(3,help+1)
 const cue=cover?'❓':stage===1.5?'⭐ '+(lit+1):stage===2?'💎':letter(i)
 const clip=i>=0?(byParts?'najdi-slabiku-':'najdi-')+letter(i):cover?'skrys':stage===2?'poklad':'hvezda-'+(lit+1)
 const instruction=i>=0?(byParts?'Najdi slabiku ':'Najdi písmeno ')+cue+'.':cover?'Klepni na otazník.':stage===2?'Otevři truhlu.':'Rozsviť hvězdu číslo '+(lit+1)+'.'
 say(clip,null,true)
 $('tip').hidden=help===3
 if(help===2&&i>=0)illustrate($('tip'),cue)
 else $('tip').textContent=cue
 $('hint').textContent=help===2?'Ještě jednou a Kiki ukáže kam.':instruction
 if(help===3){target.classList.add('pointed');target.scrollIntoView({block:'nearest'})}
}
function update(){
 clearHint()
 const l=config()
 document.querySelectorAll('.step').forEach((el,i)=>{
  el.classList.toggle('active',i===Math.ceil(stage))
  el.classList.toggle('done',i<stage)
 })
 if(stage===0)placeBadge(collected.size+'/'+l.count)
 else if(stage===1)placeBadge(training?'':placed.size+'/'+l.count)
 else $('badge').textContent=stage===1.5?'⭐ Souhvězdí':'✦ Cesta k pokladu'
 if($('syllables').hidden)$('count').textContent=stage?`${placed.size} z ${l.count} na místě`:`${collected.size} z ${l.count} v košíku`
 if(railway&&stage===2)$('badge').textContent='✦ Vláček je připraven'
 if(training&&stage===1&&l.lesson==='dopln')$('count').textContent='Vyber jedno ze tří.'
 for(const b of $('inventory').children){
  const i=Number(b.dataset.index)
  b.disabled=!collected.has(i)
  b.className='inv'+(placed.has(i)?' used':collected.has(i)?' ready':'')
  b.innerHTML=placed.has(i)?letter(i):collected.has(i)?brick(color(i),i):''
  b.setAttribute('aria-label',(byParts?'Slabika ':'Písmeno ')+letter(i))
 }
}
function collect(i){
 if(stage!==0||collected.has(i))return
 collected.add(i)
 react('pony','joy')
 const b=$('collect'+i)
 b.hidden=true
 speak(i)
 sparkle(parseFloat(b.style.left),parseFloat(b.style.top))
 if(collected.size===config().count){
  stage=1
  config().letters.forEach((_,n)=>drawSlot(n))
  setText('Postav most','Začni zleva. Najdi stejné písmeno v košíku.','Najdi písmeno '+letter(0)+'.')
  $('action').disabled=false
  $('action').textContent='Položit další kostku'
 }else $('hint').textContent='Najdi další kostku.'
 update()
}
function place(i){
 if(stage!==1||placed.has(i))return
 const n=nextBrick(),l=config()
 if(letter(i)!==letter(n)){
  react('kiki','encourage')
  speak(i)
  if(training){
   clearHint()
   $('hint').textContent='Zkus jinou kostku. Kiki ti poradí.'
   $('tip').textContent='Zkus znovu'
   $('tip').hidden=false
   return
  }
  $('hint').textContent=railway?'Zkus jinou slabiku.':'Zkus najít '+letter(n)+'.'
  $('tip').hidden=false;$('tip').textContent=letter(n)
  return
 }
 // Stejná písmena lze použít v libovolném pořadí.
 if(i!==n){
  const a=$('inv'+i),b=$('inv'+n),p=a.parentNode
  const mark=document.createTextNode('')
  p.replaceChild(mark,a);p.replaceChild(a,b);p.replaceChild(b,mark)
 }
 placed.add(n);drawSlot(n,true)
 react('pony','joy')
 const done=placed.size===l.count
 if(!balloons||done)speak(n,done&&!l.syllables?l.word:null)
 if(done){
  if(balloons){
   $('collectibles').replaceChildren()
   $('balloonCue').hidden=true
  }
  $('pattern').hidden=true
  if(l.syllables)showSyllables()
  illustrate($('word'),l.label)
  $('word').hidden=false
  if(!railway)magic()
  if(l.hvezdy)startStars()
  else ready()
 }else if(balloons){
  drawBalloons(true)
 }else if(byParts){
  if(railway)drawCarriage(nextBrick(),false)
  const second=placed.size===l.split
  $('subtitle').textContent=second?'Kterou slabikou začíná druhé slovo?':'Která slabika je další?'
  $('hint').textContent=second?'Začni druhé slovo.':placed.size===l.count-1?'Doplň poslední slabiku.':'Pokračuj zleva doprava.'
 }else $('hint').textContent=l.lesson==='sama'?'Které písmeno je další?':'Najdi '+letter(nextBrick())+'.'
 update()
}
function constellation(){clearHint();
 const [x,y]=stars[lit]
 const line=$('trail')
 line.setAttribute('points',stars.slice(0,lit+1).map(([a,b])=>[a*12,b*5.9].join(',')).join(' '))
 let b=$('star'+lit)
 b.className='star lit'; b.disabled=true;b.textContent='★'
 sparkle(x,y);tone(lit*3);lit++
 if(lit===stars.length){stage=2;ready();update()}
 else{$('star'+lit).classList.add('next');$('subtitle').textContent='Klikni na hvězdu číslo '+(lit+1)+'.';$('action').textContent='Rozsvítit '+(lit+1)}
}
function ready(){stage=2
 if(railway){
  setText('Všichni nastupovat!', 'Přečti si vagónky zleva doprava.', 'Ťukni na slabiku nebo na Kiki.')
  $('action').textContent='Vyjet'
  trainReader(true)
  return
 }
 setText('Poklad už na tebe čeká!','Klikni na truhličku. Hvězdička projde po tvé cestě.',config().boundary>0?'Ťukni na slabiku nebo na celou větu.':config().syllables?'Ťukni na slabiku nebo na celé slovo.':'Klikni na poklad nebo na tlačítko „Jdeme pro poklad“.')
 $('action').textContent='Jdeme pro poklad'
}
function startStars(){
 $('magic').style.zIndex='0'
 stage=1.5
 setText('Rozsviť souhvězdí','Klikni na hvězdu číslo 1.','Spoj hvězdičky od 1 do 5 a odemkneš truhličku.')
 $('action').textContent='Rozsvítit 1'
 $('scenery').insertAdjacentHTML('beforeend','<polyline id="trail" fill="none" stroke="#ffe597" stroke-width="7" stroke-linejoin="round"/>')
 stars.forEach(([x,y],i)=>{
  let b=document.createElement('button')
  b.className='star'+(i?'':' next');b.id='star'+i;b.textContent=i+1
  b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Hvězda '+(i+1))
  b.onclick=()=>{if(i===lit)constellation();else $('subtitle').textContent='Zkus nejdřív hvězdu číslo '+(lit+1)+'.'}
  $('collectibles').append(b)
 })
}

function finish(){
 if(stage!==2)return
 const l=config()
 stage=3;update()
 $('mapButton').disabled=true
 $('action').disabled=true
 const still=railway&&matchMedia('(prefers-reduced-motion: reduce)').matches
 if(railway){
  silence()
  $('action').textContent='Vláček jede…'
  if(!still)walkAnimation=departTrain()
 }else{
  $('pony').dataset.expression='walk'
  $('action').textContent='Hvězdička jde…'
  const path=[l.start,...l.slots.map(([x,y])=>[x+l.width/2,y-62]),l.end]
  walkAnimation=$('pony').animate(path.map(([x,y])=>({transform:`translate(${x}px,${y}px)`})),{duration:2200,fill:'forwards',easing:'ease-in-out'})
 }
 walkTimer=setTimeout(()=>{
  if(railway){
   if(!progress.rides.includes(l.word))progress.rides.push(l.word)
  }else if(balloons){
   if(!progress.popped.includes(l.word))progress.popped.push(l.word)
  }else if(training){
   if(!progress.trained.includes(l.key))progress.trained.push(l.key)
  }else if(byParts){
   if(!progress.practiced.includes(l.word))progress.practiced.push(l.word)
  }else{
   if(!progress.done.includes(l.id))progress.done.push(l.id)
   progress.turns[l.id]=(progress.turns[l.id]||0)+1
  }
  save()
  showPrize(l)
 },still?0:2250)
}
function showPrize(l){
  $('action').textContent='Poklad nalezen!'
  $('win-title').textContent=l.reading
  $('win-message').hidden=true
  storyReward(l.id)
  $('mapButton').disabled=false
  illustrate($('prize'),$(playMode+'Mode').textContent+' · '+levels.filter(completed).length+' / '+levels.length)
  $('restart').textContent=level===levels.length-1?'Na začátek':'Další kolo'
  $('again').textContent=playMode==='letters'?'Jiné slovo':'Znovu'
  $('again').hidden=playMode==='letters'&&l.volby.length===1
  $('win').hidden=false
  tone(12);$('restart').focus({preventScroll:true})
}
function completed(k){
 if(memory)return progress.pairsDone.includes(k.subject)
 if(railway)return progress.rides.includes(k.word)
 if(balloons)return progress.popped.includes(k.word)
 if(training)return progress.trained.includes(k.key)
 return byParts?progress.practiced.includes(k.word):progress.done.includes(k.id)
}
function shuffle(items){
 for(let i=items.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}
function addCollectible(l,ch,i,position){
  const b=document.createElement('button')
  b.className='collect';b.id='collect'+i
  b.style.left=position[0]+'%';b.style.top=position[1]+'%'
  b.style.animationDelay=i*.23+'s'
  b.innerHTML=brick(color(i),i)
  b.setAttribute('aria-label','Sebrat '+ch)
  b.onclick=()=>collect(i)
  $('collectibles').append(b)
  if(i<l.skryse){
   b.hidden=true
   const cover=document.createElement('button')
   cover.className='cover'
   cover.style.left=b.style.left;cover.style.top=b.style.top
   cover.textContent=l.znak
   cover.setAttribute('aria-label','Prozkoumat skrýš '+(i+1))
   cover.onclick=()=>{
    clearHint();cover.remove();b.hidden=false;tone(3)
    $('hint').textContent='Našla jsi kostku!'
   }
   $('collectibles').append(cover)
  }
}
// Kiki hledá po jednom písmena v pořadí, ve kterém vzniká most.
// Plují jen kresby. Klikací plocha balónku se nehýbe.
function balloonArt(ch,color,i){
 return `<svg viewBox="0 0 106 124" aria-hidden="true">
  <defs>
   <radialGradient id="latex${i}" cx=".34" cy=".23" r=".78">
    <stop stop-color="#fff" stop-opacity=".73"/>
    <stop offset=".45" stop-color="#fff" stop-opacity=".08"/>
    <stop offset=".74" stop-color="#420749" stop-opacity=".07"/>
    <stop offset=".92" stop-color="#490745" stop-opacity=".27"/>
    <stop offset="1" stop-color="#fff" stop-opacity=".17"/>
   </radialGradient>
  </defs>
  <g fill="none" stroke-linecap="round">
   <path d="M53 118C66 133 38 139 53 157" stroke="#573675" stroke-width="3.5"/>
   <path d="M53 118C66 133 38 139 53 157" stroke="#fff" stroke-width="1.8"/>
  </g>
  <path d="M53 105L44 121Q54 118 62 121Z" fill="${color}" stroke="#fff" stroke-width="2"/>
  <ellipse cx="53" cy="56" rx="49" ry="53" fill="${color}" stroke="#fff" stroke-width="4"/>
  <ellipse cx="53" cy="56" rx="49" ry="53" fill="url(#latex${i})"/>
  <path d="M17 37Q22 21 38 16" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".92"/>
  <circle cx="13" cy="49" r="3" fill="white"/>
  <text x="53" y="82" text-anchor="middle" fill="#281345" stroke="#fff" stroke-width="6" paint-order="stroke" font-family="Arial,sans-serif" font-size="63" font-weight="900">${ch}</text>
 </svg>`
}
function repeatBalloonCue(){
 if(!balloons||stage!==1)return
 react('kiki','help')
 say('najdi-'+letter(nextBrick()),null,true)
 $('hint').textContent=sound?'Ťukni na hledaný balónek.':'Najdi stejné písmeno jako dole.'
}
$('balloonCue').onclick=()=>sound?repeatBalloonCue():hintBalloon(true)
function hintBalloon(point=false){
 repeatBalloonCue()
 if(point||!sound||++help>1){
  const next=letter(nextBrick())
  for(const b of $('collectibles').children)b.classList.toggle('suggested',b.dataset.letter===next)
  $('hint').textContent='Najdi balónek se žlutým kroužkem.'
 }else $('hint').textContent='Ještě jednou a Kiki ukáže balónek.'
}
function drawBalloons(announce){
 const l=config(),n=nextBrick(),ch=letter(n)
 const other=shuffle(practiceLetters.filter(c=>c!==ch))
 const options=shuffle([ch,...other.slice(0,l.choices-1)])
 const paints=shuffle(['#ff5187','#ffb627','#46d6a3','#48bcff','#c48bff'])
 const sky=$('collectibles'),cue=$('balloonCue')
 sky.replaceChildren()
 cue.innerHTML=picture(l.word)+'<span>Najdi <strong>'+ch+'</strong></span>'
 cue.setAttribute('aria-label','Najdi písmeno '+ch)
 $('action').textContent='Ukaž balónek'
 setText('Chyť balónek','Písmena z balónků postaví most pro Hvězdičku.','Ťukni na hledaný balónek.')
 options.forEach((value,i)=>{
  const b=document.createElement('button')
  b.type='button'
  b.className='balloon'
  b.id='balloon'+i
  b.dataset.letter=value
  b.setAttribute('aria-label','Balónek '+value)
  b.innerHTML=balloonArt(value,paints[i],i)
  b.onclick=e=>{
   if(!b.isConnected||stage!==1||nextBrick()!==n)return
   if(value!==ch){
    react('kiki','encourage')
    say('nazev-'+value)
    $('hint').textContent='Zkus jiný balónek. Hledáme '+ch+'.'
    cue.querySelector('span').firstChild.textContent='Zkus '
    b.classList.add('tried')
    return
   }
   const box=b.getBoundingClientRect(),world=$('world').getBoundingClientRect()
   sparkle(100*(box.left+box.width/2-world.left)/world.width,100*(box.top+box.height/2-world.top)/world.height)
   tone(4+n)
   place(n)
   if(e.detail===0)(stage===1?$('balloon0'):$('word')).focus({preventScroll:true})
  }
  sky.append(b)
 })
 if(announce)repeatBalloonCue()
}

function groupChooser(){
 const box=document.createElement('div')
 box.className='groups'
 for(const name of groups){
  const b=document.createElement('button')
  b.id='group'+groups.indexOf(name)
  b.textContent=name
  b.setAttribute('aria-pressed',String(config().group===name))
  b.onclick=()=>{
   if(config().group===name)return
   level=levels.findIndex(k=>k.group===name)
   reset()
  }
  box.append(b)
 }
 $('journey').append(box)
}
function levelChooser(l){
 $('journey').setAttribute('aria-label',balloons?'Kola s balónky':byParts?'Slova a věty k procvičení':'Postup dobrodružstvím')
 if(railway)$('journey').setAttribute('aria-label','Zastávky vláčku')
 if(byParts&&!railway)groupChooser()
 levels.forEach((v,i)=>{
  if(byParts&&!railway&&l.group!==v.group)return
  const b=document.createElement('button')
  if(byParts||balloons){
   b.id=(railway?'station':balloons?'balloonRound':'exercise')+i
   b.innerHTML=(railway?i+1:'')+picture(v.subject)
   b.title=v.word
   b.setAttribute('aria-label',(v.boundary>0?'Postav větu ':'Postav slovo ')+v.word)
  }else{
   b.title=v.nazev;b.textContent=(i+1)+' '+v.znak
   b.setAttribute('aria-label','Kolo '+(i+1)+' '+v.nazev)
  }
  b.className=i===level?'current':completed(v)?'complete':''
  if(i===level)b.setAttribute('aria-current','true')
  b.onclick=()=>{if(i!==level){level=i;reset()}}
  $('journey').append(b)
 })
}
function trainingChooser(l){
 const box=$('journey')
 box.setAttribute('aria-label','Obtížnost tréninku')
 lessons.forEach(([key,name],i)=>{
  const b=document.createElement('button')
  b.id='lesson-'+key
  b.textContent=(i+1)+' '+name
  b.setAttribute('aria-pressed',String(key===l.lesson))
  if(key===l.lesson)b.className='current'
  else if(levels.filter(k=>k.lesson===key).every(completed))b.className='complete'
  b.onclick=()=>{
   if(key===l.lesson)return
   level=levels.findIndex(k=>k.lesson===key)
   reset()
  }
  box.append(b)
 })
 if(l.lesson!=='dopln')return
 const filter=document.createElement('select')
 filter.id='focusLetter'
 filter.setAttribute('aria-label','Písmeno k doplnění')
 filter.add(new Option('Všechna písmena',''))
 for(const ch of practiceLetters)filter.add(new Option('Písmeno '+ch,ch))
 filter.value=progress.focusLetter
 filter.onchange=()=>{
  progress.focusLetter=filter.value
  levels=trainingLevels(filter.value)
  level=levels.findIndex(k=>k.lesson==='dopln')
  reset()
 }
 // Při hře nemá vybraný znak napovídat odpověď. V nabídce zůstane označený.
 const field=document.createElement('label')
 field.className='letter-filter'
 field.textContent=filter.value?'Vybrané písmeno':'Všechna písmena'
 field.append(filter)
 box.append(field)
}
function trainingInstructions(l){
 const title=lessons.find(([key])=>key===l.lesson)[2]
 const help={
  vzor:'Začni vlevo. Polož písmeno podle vzoru.',
  dopln:'Vyber písmeno na místo otazníku.',
  sama:'Podle obrázku slož slovo z písmen.',
  vety:'Ze slabik slož dvě slova. Mezi nimi je mezera.'
 }
 $('action').textContent=byParts?'Položit slabiku':'Položit písmeno'
 setText(title,help[l.lesson],sound?'Ťukni na obrázek pro poslech.':l.lesson==='vzor'?help.vzor:'Ťukni na obrázek pro vzor.')
}
function reset(announce=true){
 silence();clearHint();clearTimeout(walkTimer);walkAnimation?.cancel()
 storyStart=storyScore().found.size
 $('mapButton').disabled=false
 delete $('pony').dataset.expression
 delete $('kiki').dataset.expression
 const l=config()
 if(training)byParts=l.lesson==='vety'
 collected.clear();placed.clear();stage=playMode==='letters'?0:1;lit=0
 document.body.classList.toggle('memory',memory)
 $('memoryBoard').hidden=!memory
 $('memoryBoard').replaceChildren()
 $('pairPrompt').hidden=true
 document.body.classList.toggle('railway',railway)
 trainReader(false)
 document.body.classList.toggle('balloons',balloons)
 document.body.classList.toggle('training',training)
 document.body.classList.toggle('by-parts',byParts)
 for(const name of playModes)$(name+'Mode').setAttribute('aria-pressed',String(name===playMode))
 $('mode').hidden=byParts||balloons||memory
 if(!memory)prepare(l)
 save()
 document.body.classList.toggle('sentence',l.boundary>0)
 document.body.dataset.parts=l.syllables?.length||0
 $('syllables').hidden=true
 $('syllables').replaceChildren()
 $('inventory').hidden=balloons||memory
 $('balloonCue').hidden=!balloons
 $('tray-title').textContent=railway?'Jízdenky':balloons?'Můj most':byParts?'Moje slabiky':'Moje kostky'
 $('pattern').hidden=!byParts&&!training
 if(!$('pattern').hidden)showPattern()
 $('win').hidden=true;$('word').hidden=true
 for(const id of ['magic','journey','collectibles','inventory','bridge','rails'])$(id).replaceChildren()
 if(memory){startMemory(l);return}
 if(railway)drawTrain(l)
 else{
  $('pony').setAttribute('transform',`translate(${l.start.join(' ')})`)
  $('chest').setAttribute('transform',`translate(${l.chest.join(' ')})`)
 }
 $('level-label').textContent=`Kolo ${level+1} · ${l.nazev}`
 if(training)trainingChooser(l)
 else levelChooser(l)
 const order=balloons?[]:shuffle(l.tiles.map((_,i)=>i).filter(i=>!placed.has(i)))
 const mix=l.count>2||(railway||l.word==='ŽÁBA')&&!completed(l)
 if((byParts||training)&&mix&&order.every((n,i)=>n===i))order.push(order.shift())
 $('inventory').style.setProperty('--size',order.length)
 renderScenery(l.scena,l.id)
 for(const [x,y,icon] of l.dekor||[]){
  const t=document.createElementNS(ns,'text')
  t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('font-size',68)
  t.textContent=icon;$('scenery').append(t)
 }
 document.querySelector('.land').setAttribute('aria-label',l.nazev)
 const positions=shuffle((l.id==='louka'?meadowSpots:spots).slice(0,l.count))
 l.letters.forEach((ch,i)=>{
  if(playMode==='letters')addCollectible(l,ch,i,positions[i])
  const slot=document.createElementNS(ns,'g')
  slot.id='slot'+i;slot.classList.add('slot')
  slot.setAttribute('transform',`translate(${l.slots[i].join(' ')})`)
  slot.onclick=()=>{
   if(stage===1&&!placed.has(i)){
    if(playMode!=='letters')$('kiki').click()
    else place(i)
   }else if(stage){selectSyllable(byParts?i:null);speak(i)}
  }
  $('bridge').append(slot);drawSlot(i,placed.has(i))
 })
 for(const i of order){
  if(byParts||training)collected.add(i)
  const inv=document.createElement('button')
  inv.dataset.index=i
  inv.id='inv'+i;inv.style.setProperty('--color',color(i))
  inv.onclick=e=>{
   if(e.detail&&inv.dataset.handled)return
   if(stage===1&&!placed.has(i))place(i)
   else speak(i)
  }
  inv.onpointerdown=e=>startDrag(e,i,inv)
  // Po položení poslední kostky je na stejném místě ovládání poslechu.
  // Prohlížeč tam nesmí poslat další klik ze stejného dotyku.
  inv.addEventListener('touchend',e=>{
   if(inv.dataset.handled&&e.cancelable)e.preventDefault()
  },{passive:false})
  $('inventory').append(inv)
 }
 $('action').disabled=playMode==='letters'
 if(balloons)drawBalloons(announce)
 else if(railway){
  $('action').textContent='Doplnit slabiku'
  setText('Slabikový vláček','Vyber slabiky zleva doprava. Každá má svůj vagónek.','Která slabika patří do prvního vagónku?')
 }
 else if(training)trainingInstructions(l)
 else if(byParts){
  $('action').textContent='Položit slabiku'
  setText(l.split>0?'Postav větu':'Postav most ze slabik',l.split>0?'Mezera na mostě odděluje dvě slova.':'Která slabika patří na začátek slova?','Ťukni na první slabiku nebo ji přetáhni na most.')
 }else{
  $('action').textContent='Najdi všechny kostky'
  setText('Najdi všechny kostky',l.skryse?'Podívej se i pod otazníky.':'Pomoz Hvězdičce postavit most.','Ťukni na kostku s písmenem.')
 }
 update()
}
$('action').onclick=()=>{
 if(memory)memoryAction()
 else if(stage===1.5)constellation()
 else if(stage===1&&balloons)hintBalloon(true)
 else if(stage===1)place(nextBrick())
 else finish()
}
$('chest').onclick=finish
$('chest').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();finish()}}
$('restart').onclick=()=>{level=(level+1)%levels.length;reset()}
$('again').onclick=reset
initStory()
mode();changeBuilding(playMode,false)
