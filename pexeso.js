// Jedna řada pro obrázky, druhá pro slova. Dvojice se porovnávají podle
// společného zadání z cviceni. Otočené karty nikdy nezavírá časovač.
let memoryCards=[], memoryOpen=[], memoryPair=null, pairsFound=0

function startMemory(l){
 memoryCards=[]
 memoryOpen=[]
 memoryPair=null
 pairsFound=0
 const board=$('memoryBoard'),journey=$('journey')
 journey.setAttribute('aria-label','Kola pexesa')
 levels.forEach((v,i)=>{
  const b=document.createElement('button')
  b.id='deck'+i
  b.innerHTML=(i+1)+picture(v.subject)
  b.setAttribute('aria-label','Kolo '+(i+1)+', '+v.pairs.length+' dvojice')
  if(i===level){
   b.className='current'
   b.setAttribute('aria-current','true')
  }else if(completed(v))b.className='complete'
  b.onclick=()=>{if(level!==i){level=i;reset()}}
  journey.append(b)
 })
 renderScenery(l.scena,l.id)
 document.querySelector('.land').setAttribute('aria-label',l.nazev)
 board.style.setProperty('--pairs',l.pairs.length)
 board.dataset.pairs=l.pairs.length
 for(const image of [true,false]){
  shuffle(l.pairs.slice()).forEach((item,i)=>{
   const button=document.createElement('button')
   const card={button,item,image,number:i+1,matched:false}
   button.id='card'+memoryCards.length
   button.className='memory-card '+(image?'picture-card':'text-card')
   button.onclick=()=>chooseCard(card)
   memoryCards.push(card)
   board.append(button)
   turnCard(card,false)
  })
 }
 $('action').disabled=false
 $('tray-title').textContent='Pexeso'
 setText('Najdi dvojice','Ke každému obrázku najdi jeho slovo.','Začni libovolnou kartou.')
 memoryPrompt('Otoč obrázek a slovo.')
}
function turnCard(card,visible){
 const {button:b,item,image,number}=card
 b.classList.toggle('face',visible)
 b.setAttribute('aria-pressed',String(visible))
 if(!visible){
  b.setAttribute('aria-label',(image?'Obrázek ':'Slovo ')+number+', zakryto')
  b.innerHTML=image?`<svg viewBox="0 0 100 85" aria-hidden="true">
   <rect x="7" y="6" width="86" height="72" rx="14" fill="#c6f5ff" stroke="white" stroke-width="6"/>
   <circle cx="69" cy="27" r="11" fill="#ffc542"/>
   <path d="M10 60L35 28Q38 25 42 30L80 75H20Q10 75 10 65Z" fill="#36b785"/>
   <path d="M34 75L63 43Q66 39 70 42L90 61V66Q90 75 78 75Z" fill="#2189a9"/>
  </svg>`:'<span aria-hidden="true">ABC</span>'
  return
 }
 b.setAttribute('aria-label',(image?'Obrázek ':'Slovo ')+item.word+', klepni pro poslech')
 if(image)b.innerHTML=picture(item.word)
 else{
  b.replaceChildren()
  b.dataset.length=item.word.length
  for(const [index,s] of item.volby[0][4].entries()){
   const part=document.createElement('span')
   part.dataset.part=index
   part.textContent=s
   b.append(part)
  }
 }
}
function memoryStatus(){
 $('badge').textContent='Kolo '+(level+1)+'/'+levels.length+' · '+pairsFound+'/'+config().pairs.length
 $('action').textContent=stage===2?'Pro poklad':memoryOpen.length===2?'Otočit zpět':'Ukaž kartu'
}
function memoryPrompt(message){
 memoryPair=null
 $('syllables').hidden=true
 $('syllables').replaceChildren()
 $('pairPrompt').hidden=false
 $('pairPrompt').textContent=message
 $('tray-title').textContent='Pexeso'
 $('count').textContent='Dvojice '+pairsFound+' z '+config().pairs.length
 memoryStatus()
}
function compareCards(){
 const image=memoryOpen.find(c=>c.image)
 const text=memoryOpen.find(c=>!c.image)
 memoryPrompt(text?text.item.word:'Najdi slovo dole.')
 if(image&&text){
  $('pairPrompt').insertAdjacentHTML('afterbegin',picture(image.item.word)+'<span>≠</span>')
  $('hint').textContent='Tyhle karty k sobě nepatří. Zkus to znovu.'
 }else{
  $('hint').textContent=text?'Najdi obrázek nahoře.':'Pro poslech ťukni na kartu znovu.'
 }
}
function memoryReading(card){
 clearMemoryMarks()
 const pair=memoryCards.filter(c=>c.item===card.item)
 const text=pair.find(c=>!c.image).button
 memoryPair={text}
 for(const c of memoryCards)c.button.classList.toggle('viewing',c.item===card.item)
 $('pairPrompt').hidden=true
 showSyllables({syllables:card.item.volby[0][4]})
 $('tray-title').textContent=card.item.word
 $('hint').textContent='Ťukni na slabiku nebo na otočenou kartu.'
 memoryStatus()
}
function clearMemoryMarks(){
 if(memoryPair)selectSyllable(null)
 for(const {button} of memoryCards)button.classList.remove('suggested','viewing')
}
function closeMismatch(){
 for(const c of memoryOpen)turnCard(c,false)
 memoryOpen=[]
 clearMemoryMarks()
 memoryPrompt('Otoč obrázek a slovo.')
 $('hint').textContent='Zkus jinou dvojici.'
}
function chooseCard(card){
 if(!memory||stage===3||!card.button.isConnected)return
 if(card.matched||memoryOpen.includes(card)){
  if(card.matched&&!memoryOpen.length)memoryReading(card)
  say(card.item.word)
  return
 }
 silence()
 if(memoryOpen.length===2)closeMismatch()
 clearMemoryMarks()
 const first=memoryOpen[0]
 if(first&&first.image===card.image)turnCard(memoryOpen.pop(),false)
 turnCard(card,true)
 memoryOpen.push(card)
 if(memoryOpen.length===1||first.item!==card.item){
  compareCards()
  if(memoryOpen.length===2)react('kiki','encourage')
  return
 }
 for(const c of memoryOpen){
  c.matched=true
  c.button.classList.add('matched')
 }
 memoryOpen=[]
 pairsFound++
 tone(3+pairsFound)
 if(pairsFound===config().pairs.length){
  stage=2
  if(!completed(config()))progress.pairsDone.push(config().subject)
  save()
  setText('Všechny dvojice jsou spolu!','Vyber si slovo k poslechu nebo si vyzvedni poklad.','')
 }
 memoryReading(card)
}
function memoryHint(){
 react('kiki','help')
 if(stage===2){
  $('hint').textContent='Vyber dvojici nebo si vyzvedni poklad.'
  $('action').focus({preventScroll:true})
  return
 }
 if(memoryOpen.length===2)turnCard(memoryOpen.pop(),false)
 clearMemoryMarks()
 const first=memoryOpen[0]
 const target=memoryCards.find(c=>!c.matched&&(!first||c!==first&&c.item===first.item))
 target.button.classList.add('suggested')
 memoryPrompt('Najdi žlutý rámeček.')
 $('hint').textContent=target.image?'Otoč označený obrázek.':'Otoč označené slovo.'
}
function memoryAction(){
 if(stage===2){
  silence()
  stage=3
  showPrize(config())
 }else if(stage===1){
  if(memoryOpen.length===2){silence();closeMismatch()}
  else memoryHint()
 }
}
