// Jedna cesta napříč šesti hrami. Cíle používají stejné klíče jako uložený postup.
// Každá krajina má jeden drahokam, i když v ní dokončíme více různých her.
const places=[
 ['louka','Louka','SLUNCE','balloon','DUHA','Sluneční kámen','#ffad19','Chyť písmenka v balóncích a slož slovo DUHA.'],
 ['les','Les','SOVA','parts','SOVA','Lesní smaragd','#13ba7a','Sova slyšela v korunách stromů dvě slabiky.'],
 ['jezero','Jezírko','ŽÁBA','memory','ŽÁBA','Kapka rosy','#17bdda','Žabka hledá pod lekníny dvojice karet.'],
 ['snih','Sníh','SÁNĚ','training','vzor-SÁNĚ','Ledový krystal','#61acff','Poskládej SÁNĚ a sjeď s Kiki z kopce.'],
 ['zamek','Zámek','KORUNA','parts','KORUNA','Královský rubín','#f74e72','Tři slabiky otevřou bránu do zámku.'],
 ['noc','Noc','LUNA','train','RAKETA','Měsíční kámen','#9474ef','Vláček veze ke hvězdám tři slabiky.'],
 ['dzungle','Džungle','PAPOUŠEK','train','PAPOUŠEK MÁVÁ','Kikiho opál','#ff7a33','Kiki mává na vlak. Vejdou se do něj dvě slova?'],
 ['sad','Sad','MÁM JABLKO','letters','sad','Jablečný granát','#ef4562','Mezi větvemi se třpytí písmenka. Posbírej je.'],
 ['more','Zátoka','ČLUN PLUJE','letters','more','Mořský safír','#397aee','Vlny přinesly dvě slova. Postav z nich most.'],
 ['motyli','Zahrada','MOTÝL LETÍ','letters','motyli','Motýlí ametyst','#cf63dc','Pomoz motýlkům najít písmenka mezi květy.']
].map(([id,label,icon,mode,target,gem,color,clue])=>({id,label,icon,mode,target,gem,color,clue}))
const bands=[
 [1,'Červená','#ff4c65'],[2,'Oranžová','#ff912e'],[4,'Žlutá','#ffd731'],
 [5,'Zelená','#37c464'],[7,'Modrá','#26aaff'],[8,'Indigová','#515ad4'],[10,'Fialová','#ac5ae8']
]
const bandCount=n=>bands.filter(([limit])=>n>=limit).length
const allTraining=trainingLevels('')
let storyStart=0,selectedPlace,albumOpen=false

function storyScore(){
 const found=new Set()
 const sets=[
  [kola,'id',progress.done],[cviceni,'word',progress.practiced],
  [allTraining,'key',progress.trained],[balloonLevels,'word',progress.popped],
  [trainLevels,'word',progress.rides],[memoryLevels,'subject',progress.pairsDone]
 ]
 for(const [list,key,done] of sets){
  for(const entry of list)if(done.includes(entry[key]))found.add(entry.id)
 }
 return {found,count:bandCount(found.size)}
}

function arcArt(n){
 return `<svg viewBox="0 0 160 88" aria-hidden="true">${bands.map(([,name,color],i)=>{
  const r=73-i*8
  return `<path d="M${80-r} 78a${r} ${r} 0 0 1 ${r*2} 0" fill="none" stroke="${i<n?color:'#d7d0ed'}" stroke-width="8"/>`
 }).join('')}
 <path fill="#fff" stroke="#afa3db" stroke-width="2" d="M6 85Q-3 70 13 68Q22 45 39 63Q60 57 62 76Q72 74 64 85ZM100 85Q90 70 107 69Q118 46 132 64Q152 57 151 74Q164 77 155 85Z"/>
 </svg>`
}
function jewel(p){
 return `<svg viewBox="0 0 100 88" aria-hidden="true">
 <path d="M6 32L27 7H73L94 32L50 81Z" fill="${p.color}" stroke="white" stroke-width="9" stroke-linejoin="round"/>
 <path d="M6 32L27 7H73L94 32L50 81Z" fill="${p.color}" stroke="#462060" stroke-width="4" stroke-linejoin="round"/>
 <path d="M7 32L27 8H73L94 32Z" fill="#ffffff85"/>
 <path d="M30 32L50 7L70 32L50 80Z" fill="white" opacity=".36"/>
 <path d="M6 32H30L50 81ZM70 32H94L50 81Z" fill="#341356" opacity=".25"/>
 <path d="M27 8L30 32H70L73 8M7 32H93" fill="none" stroke="#4b225e" stroke-width="2" opacity=".6"/>
 <path d="M31 13L35 25L47 28L35 31L31 43L27 31L15 28L27 25Z" fill="white"/>
 </svg>`
}
function updateMapButton(){
 const {found,count}=storyScore()
 $('mapMark').innerHTML=count?arcArt(count):picture('DUHA')
 $('mapButton').setAttribute('aria-label','Mapa, poklady '+found.size+' z '+places.length+', barvy '+count+' ze sedmi')
}
// Jeden odznak provází dítě od výběru místa až po otevření truhly.
function placeToken(p,earned){
 const number=places.indexOf(p)+1
 return `<span class="token" aria-hidden="true">${picture(p.icon)}<b>${number}</b>${earned?'<i>✓</i>':''}<span class="stone">${jewel(p)}</span></span>`
}
function placeBadge(detail){
 const p=places.find(v=>v.id===config().id)
 const round='Kolo '+(level+1)+'/'+levels.length
 $('badge').innerHTML=picture(p.icon)+p.label+' · '+(detail||round)
 $('badge').title=round+' · '+p.label+' · '+p.gem
}
function storyReward(id){
 const p=places.find(v=>v.id===id)
 const {found,count}=storyScore()
 const first=found.size>storyStart
 let message=first?'Nový poklad!':'Tenhle poklad už máš.'
 if(first&&count>bandCount(storyStart))message=bands[count-1][1]+' se vrátila!'
 if(first&&count===bands.length)message='Duha zase září!'
 $('storyReward').innerHTML=placeToken(p,true)+
  `<div><strong>${p.label} · ${p.gem}</strong><br>${message}</div>`+arcArt(count)
}
function visitPlace(p){
 $('story').close()
 // Návrat ke stejnému úkolu zachová rozestavěný most i otočené karty.
 if($('win').hidden&&playMode===p.mode&&config().id===p.id&&
   (training?config().key:memory?config().subject:byParts||balloons?config().word:config().id)===p.target)return
 changeBuilding(p.mode,true,p.target)
 $('mapButton').focus({preventScroll:true})
}
function initStory(){
 $('mapButton').onclick=()=>showMap()
 $('prizeMap').onclick=()=>showMap(config().id)
 $('closeStory').onclick=()=>$('story').close()
 $('album').onclick=()=>{
  albumOpen=!albumOpen
  drawMap()
 }
}
function showMap(rewardId){
 silence()
 const {found}=storyScore()
 albumOpen=false
 selectedPlace=places.find(p=>p.id===rewardId)||places.find(p=>!found.has(p.id))||places.find(p=>p.id===config().id)
 drawMap()
 $('story').showModal()
}
function drawMap(){
 const {found,count}=storyScore(), complete=count===bands.length
 $('story').classList.toggle('album',albumOpen)
 $('story').classList.toggle('whole',complete)
 $('storyTitle').textContent=albumOpen?'Moje poklady':complete?'Duha zase září!':'Ztracená duha'
 const tale=[
  'Vítr rozfoukal duhu. Najdi s Kiki deset pokladů.',
  'Nad loukou svítí první proužek!',
  'Kiki zahlédl v mracích žlutý záblesk.',
  'Vítr slábne. Z trávy vykukuje zelená.',
  'Hvězdička vyhlíží modrý oblouk.',
  'Za obláčkem se schovává indigová.',
  'Už chybí jen fialová!',
  'Verunko, vrátila jsi duze všech sedm barev!'
 ]
 $('tale').textContent=albumOpen?'Jeden poklad za každé místo. Klepni a hraj.':tale[count]+
  (count&&!complete?' Další barva po '+bands[count][0]+'. pokladu.':'')
 $('storyArc').innerHTML=arcArt(count)+`<strong>Barvy ${count}/7</strong>`
 $('album').innerHTML=albumOpen?'Mapa':'Poklady '+found.size+'/10'
 $('album').setAttribute('aria-pressed',String(albumOpen))
 const land=$('country')
 land.innerHTML=albumOpen?'':mapDrawing(count)
 land.setAttribute('aria-label',albumOpen?'Sbírka pokladů':'Deset krajin')
 for(const [i,p] of places.entries()){
  const b=document.createElement('button'),earned=found.has(p.id)
  b.id='place-'+p.id
  b.className='pin'+(earned?' earned':'')
  const modeName=$(p.mode+'Mode').textContent
  b.setAttribute('aria-label',`${i+1}. ${p.label}, ${earned?'získáno':'čeká'} – ${p.gem}. Hrát ${modeName}`)
  b.title=p.label+' · '+p.gem+' · '+modeName
  if(p===selectedPlace)b.setAttribute('aria-current','location')
  b.innerHTML=placeToken(p,earned)+`<span class="caption">${p.label}${earned||albumOpen?'<small>'+p.gem+'</small>':''}</span>`
  if(albumOpen){
   // Spodní řada mapy vede od šestky vpravo k desítce vlevo.
   b.style.setProperty('--column',i<5?i+1:10-i)
  }else{
   const [x,y]=mapPoints[i]
   b.style.left=x/10+'%'
   b.style.top=y/4.5+'%'
  }
  b.onclick=()=>visitPlace(p)
  land.append(b)
 }
 const p=selectedPlace,earned=found.has(p.id)
 const next=places.find(v=>!found.has(v.id))
 $('storyJewel').innerHTML=placeToken(p,earned)
 $('placeName').textContent=p.label+' · '+p.gem
 $('storyLine').textContent=earned?'Poklad je tvůj. Klepni na místo a hraj.':albumOpen?'Tento poklad ještě čeká. Klepni na místo a hraj.':p.clue
 const visit=$('visit')
 visit.textContent=earned&&next?'Dál · '+next.label:'Hrát · '+$(p.mode+'Mode').textContent
 visit.onclick=()=>visitPlace(next||p)
}

// Pozice středů značek zároveň tvoří cestu. V dolní řadě se vracíme k zahradě.
const mapPoints=[[102,144],[302,103],[493,160],[678,106],[872,139],
 [902,318],[708,287],[510,335],[305,297],[111,335]]
function mapDrawing(count){
 const path='M102 144C171 194 190 96 302 103S400 197 493 160S568 58 678 106S795 106 872 139Q1020 217 902 318C812 388 806 260 708 287S590 372 510 335S424 265 305 297S207 377 111 335'
 const trees=[[26,210,1.3],[64,230,1],[190,64,.85],[212,77,1.1],[381,223,.85],[610,195,1],[771,79,.75],[800,90,1],[973,119,1.5],[12,359,1.1],[216,280,.95],[410,415,1.5],[442,420,1.1],[604,419,.92],[823,247,1.3],[793,259,.87],[977,432,1.7],[935,440,1.15]]
 return `<svg class="map-land" viewBox="0 0 1000 450" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="meadow-map" x2="0" y2="1"><stop stop-color="#88dffb"/><stop offset=".31" stop-color="#fff5c3"/><stop offset=".32" stop-color="#d8f786"/><stop offset="1" stop-color="#70cc70"/></linearGradient>
  <linearGradient id="pool-map" x2="0" y2="1"><stop stop-color="#69eeea"/><stop offset="1" stop-color="#47b5ed"/></linearGradient>
  <g id="fir-map">
   <ellipse rx="25" ry="7" fill="#348b58" opacity=".35"/>
   <path d="M0 -43V0" stroke="#996041" stroke-width="8"/>
   <path d="M0 -77L-17 -45H-11L-25 -22Q0 -7 25 -22L11 -45H17Z" fill="#168b65"/>
   <path d="M0 -77L-17 -45H-11L-22 -26Q-11 -24 0 -33Z" fill="#45bf74"/>
  </g>
  <g id="flowers-map">
   <path d="M-9 5Q-4 0 0 6Q6 -4 11 4Q0 16 -9 5" fill="#4caa55"/>
   <g fill="#fffdf3"><circle cy="-4" r="4"/><circle cx="-4" r="4"/><circle cx="4" r="4"/><circle cy="4" r="4"/></g>
   <circle r="3" fill="#ffb628"/>
  </g>
 </defs>
 <rect width="1000" height="450" fill="url(#meadow-map)"/>
 <g fill="#fff" opacity=".9"><path d="M-20 62Q0 28 37 43Q62 -9 103 36Q134 17 158 54Z"/><path d="M745 43Q756 26 774 31Q800 -7 826 31Q849 25 855 46Z"/></g>
 <circle cx="480" cy="61" r="42" fill="#fff6ad" stroke="#fff9cd" stroke-width="6"/>
 ${bands.slice(0,count).map(([,name,color],i)=>
  `<path d="M75 ${199+i*12}Q500 ${-176+i*12} 925 ${199+i*12}" stroke="${color}" stroke-width="12.5" fill="none" class="sky-band"/>`).join('')}
 <path d="M0 130L141 38L213 122L353 32L467 138L578 7L672 90L727 26L863 128L964 45L1070 132V181H0Z" fill="#84c4d2"/>
 <path d="M507 90L578 7L652 73L601 55L578 76L552 55ZM687 73L727 26L788 72L735 54L719 67L706 57Z" fill="#f1ffff"/>
 <path d="M0 130Q180 42 326 130T670 139Q863 54 1000 92V246H0Z" fill="#83d77c"/>
 <path d="M0 115Q212 222 408 121T763 150Q898 217 1000 140V388Q820 270 683 363T274 358Q113 304 0 417Z" fill="#c6ec7d"/>
 <path d="M0 215Q134 145 242 206T546 215Q733 135 1000 266V450H0Z" fill="#a2e57b"/>
 <path d="M465 121Q552 114 543 178Q532 215 456 205Q379 190 465 121M-20 450V410Q129 414 198 331T343 298Q397 339 362 450Z" fill="url(#pool-map)" stroke="#ffedad" stroke-width="11"/>
 <path d="M39 440Q170 421 222 346M245 389Q278 396 310 378M453 181H490" stroke="#d7ffff" stroke-width="6" stroke-linecap="round" fill="none"/>
 <g stroke-linecap="round" fill="none"><path d="${path}" stroke="#dbac62" stroke-width="30"/><path d="${path}" stroke="#ffebae" stroke-width="24"/><path d="${path}" stroke="#ce9554" stroke-width="5" stroke-dasharray="3 13"/></g>
 ${trees.map(([x,y,s])=>`<use href="#fir-map" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
 ${[[31,268],[172,230],[148,254],[419,83],[374,260],[376,354],[555,254],[575,249],[623,361],[795,395],[850,386],[767,179],[977,171],[65,404],[41,392]].map(([x,y])=>`<use href="#flowers-map" x="${x}" y="${y}"/>`).join('')}
 </svg>`
}
