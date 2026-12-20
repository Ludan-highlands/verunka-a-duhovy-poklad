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
  {id:'sad', scena:1, nazev:'Voňavý sad', znak:'🍎', dekor:[[52,222,'🍎'],[265,188,'🍐'],[1080,217,'🍎'],[150,515,'🧺']], skryse:3, volby:[
    ['MÁM JABLKO','🍎','rust','EVA JÍ.'],
    ['MÁM HRUŠKU','🍐','rust','OVOCE VONÍ.'],
    ['MÁM JAHODU','🍓','rust','JAHODA ZRAJE.']
  ]},
  {id:'more', scena:2, nazev:'Mořská zátoka', znak:'🐚', dekor:[[75,520,'🐚'],[550,560,'🐬'],[1050,505,'🪸'],[380,190,'⛵']], skryse:3, volby:[
    ['KRAB LEZE','🦀','beh','KRAB MÁVÁ.'],
    ['ČLUN PLUJE','🛶','voda','VÍTR FOUKÁ.'],
    ['VLNA ROSTE','🌊','voda','MOŘE ŠUMÍ.']
  ]},
  {id:'motyli', scena:0, nazev:'Motýlí zahrada', znak:'🦋', dekor:[[182,210,'🦋'],[408,245,'🌷'],[1010,181,'🦋'],[850,520,'🌺']], skryse:3, volby:[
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
