// Jedna položka = jedno kolo. Každý řádek ve volbách obsahuje
// most, obrázek, pohyb, dvouslovnou větu a volitelně slabiky pro poslech.
const kola = [
  {id:'louka', scena:0, nazev:'Kouzelná louka', znak:'🌼', skryse:0, volby:[
    ['DUHA','🌈','zare','DUHA ZÁŘÍ.',['DU','HA']],
    ['MÁK','🌺','rust','MÁK KVETE.'],
    ['SLUNCE','☀️','zare','SLUNCE SVÍTÍ.']
  ]},
  {id:'les', scena:1, nazev:'Šeptající les', znak:'🌳', skryse:1, volby:[
    ['SOVA','🦉','let','SOVA HOUKÁ.',['SO','VA']],
    ['JEŽEK','🦔','beh','JEŽEK DUPE.',['JE','ŽEK']],
    ['LIŠKA','🦊','beh','LIŠKA BĚŽÍ.']
  ]},
  {id:'jezero', scena:2, nazev:'Leknínové jezírko', znak:'🪷', skryse:2, volby:[
    ['ŽÁBA','🐸','skok','ŽÁBA SKÁČE.',['ŽÁ','BA']],
    ['RYBA','🐟','voda','RYBA PLAVE.',['RY','BA']],
    ['VODA','💧','voda','VODA TEČE.',['VO','DA']]
  ]},
  {id:'snih', scena:3, nazev:'Sněhové schůdky', znak:'❄️', skryse:2, volby:[
    ['SNÍH','❄️','snih','SNÍH PADÁ.'],
    ['SÁNĚ','🛷','beh','SÁNĚ JEDOU.',['SÁ','NĚ']],
    ['VLOČKA','❄️','snih','VLOČKA LETÍ.']
  ]},
  {id:'zamek', scena:4, nazev:'Hvězdný zámek', znak:'🏰', skryse:2, volby:[
    ['KLÍČ','🔑','klic','BRÁNA ČEKÁ.'],
    ['KORUNA','👑','zare','KRÁL MÁVÁ.',['KO','RU','NA']],
    ['ZVON','🔔','kyv','ZVON ZVONÍ.']
  ]},
  {id:'noc', scena:5, nazev:'Měsíční zahrada', znak:'🌙', skryse:2, hvezdy:true, volby:[
    ['LUNA','🌙','zare','MĚSÍC SVÍTÍ.',['LU','NA']],
    ['HVĚZDA','⭐','zare','HVĚZDA PADÁ.'],
    ['RAKETA','🚀','let','RAKETA LETÍ.',['RA','KE','TA']]
  ]},
  {id:'dzungle', scena:6, nazev:'Papouščí džungle', znak:'🌴', skryse:2, volby:[
    ['OPICE','🐒','kyv','OPICE SKÁČE.',['O','PI','CE']],
    ['TYGR','🐅','beh','TYGR VRČÍ.'],
    ['PAPOUŠEK','🦜','let','KIKI MÁVÁ.',['PA','POU','ŠEK']]
  ]},
  {id:'sad', scena:1, nazev:'Voňavý sad', znak:'🍎', skryse:3, volby:[
    ['MÁM JABLKO','🍎','rust','EVA JÍ.'],
    ['MÁM HRUŠKU','🍐','rust','OVOCE VONÍ.'],
    ['MÁM JAHODU','🍓','rust','JAHODA ZRAJE.']
  ]},
  {id:'more', scena:2, nazev:'Mořská zátoka', znak:'🐚', skryse:3, volby:[
    ['KRAB LEZE','🦀','beh','KRAB MÁVÁ.'],
    ['ČLUN PLUJE','🛶','voda','VÍTR FOUKÁ.'],
    ['VLNA ROSTE','🌊','voda','MOŘE ŠUMÍ.']
  ]},
  {id:'motyli', scena:0, nazev:'Motýlí zahrada', znak:'🦋', skryse:3, volby:[
    ['MOTÝL LETÍ','🦋','let','KYTKA KVETE.'],
    ['VČELA BZUČÍ','🐝','let','VČELA LETÍ.'],
    ['KVĚT VONÍ','🌷','rust','RŮŽE KVETE.']
  ]}
]

// Pořadí je nezávislé na střídání obrázků v Písmenech.
// Ve větě stavíme i druhé slovo. Tečka a mezera nejsou dílky.
const cviceni = [
 ['ŽÁBA'], ['RYBA'], ['DUHA'], ['SOVA'], ['VODA'], ['LUNA'], ['SÁNĚ'], ['JEŽEK'],
 ['KORUNA'], ['RAKETA'], ['OPICE'], ['PAPOUŠEK'],
 ['RYBA',['PLA','VE']], ['ŽÁBA',['SKÁ','ČE']],
 ['RAKETA',['LE','TÍ']], ['PAPOUŠEK',['MÁ','VÁ']]
].map(([subject,verb])=>{
 const scene=kola.find(k=>k.volby.some(v=>v[0]===subject))
 const [,icon,motion,reading,parts]=scene.volby.find(v=>v[0]===subject)
 const word=verb?subject+' '+verb.join(''):subject
 const syllables=verb?parts.concat(verb):parts
 return {...scene,word,subject,hvezdy:false,skryse:0,
  group:verb?'Věty':parts.length+' slabiky',boundary:verb?parts.length:-1,
  volby:[[word,icon,motion,verb?word+'.':reading,syllables]]}
})

// Trénink sdílí obrázky a nahrávky se Slabikami. Písmena včetně Á a Ě
// vybíráme jen ze slov, která mají kompletní nahrávky i rozdělení na slabiky.
const lessons=[
 ['vzor','Vzor','Stav podle vzoru'],
 ['dopln','Doplň','Které písmeno chybí?'],
 ['sama','Zkus sama','Postav slovo'],
 ['vety','Věty','Postav větu']
]
const practiceLetters=[...new Set(cviceni.filter(k=>k.boundary<0).map(k=>k.word).join(''))].sort((a,b)=>a.localeCompare(b,'cs'))
function trainingLevels(focus){
 return lessons.flatMap(([lesson])=>cviceni
  .filter(k=>(k.boundary>0)===(lesson==='vety'))
  .filter(k=>lesson!=='dopln'||!focus||k.word.includes(focus))
  .map(k=>({...k,lesson,key:lesson+'-'+k.word})))
}

// Po každých dvou kolech přibude jeden balónek.
const balloonLevels=['DUHA','ŽÁBA','SOVA','JEŽEK','RAKETA','PAPOUŠEK'].map((word,i)=>{
 const exercise=cviceni.find(k=>k.word===word)
 return {...exercise,choices:3+Math.floor(i/2)}
})

// Vlastní kopie pro rozměry vagónků a oddělené ukládání postupu.
const trainLevels=['ŽÁBA','JEŽEK','RAKETA','PAPOUŠEK','RYBA PLAVE','PAPOUŠEK MÁVÁ']
 .map(word=>({...cviceni.find(k=>k.word===word)}))

// Každá dvojice má společný obrázek, nahrávku slova a nahrávky slabik.
const memoryLevels=[
 ['ŽÁBA','RYBA'],
 ['SOVA','JEŽEK'],
 ['DUHA','VODA','SÁNĚ'],
 ['RAKETA','LUNA','KORUNA'],
 ['OPICE','SOVA','JEŽEK','RYBA'],
 ['PAPOUŠEK','RAKETA','ŽÁBA','KORUNA']
].map(words=>{
 const pairs=words.map(word=>cviceni.find(k=>k.word===word))
 const {id,scena,nazev,subject}=pairs[0]
 return {id,scena,nazev,subject,pairs,reading:'Všechny dvojice jsou spolu!'}
})
