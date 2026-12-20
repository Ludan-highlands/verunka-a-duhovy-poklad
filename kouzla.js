// Vlastní ilustrace pro všechna kouzla. Souřadnice jsou v poli 100 × 100.
// Stejný obrázek se používá při nápovědě, v kouzle i na závěrečné kartě.
const pictures=(()=>{
 const ink='#49285f', gold='#ffcf42', green='#59c76d', orange='#ff933d', red='#ff536f', blue='#56ceff'
 const path=(d,c='none',s=ink,w=3)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
 const oval=(x,y,r,c,h=r,s=ink,w=3)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
 const dot=(x,y,r,c=ink)=>oval(x,y,r,c,r,'none')
 const group=(t,body)=>`<g transform="${t}">${body}</g>`
 const pair=body=>body+group('translate(100 0) scale(-1 1)',body)
 const radial=(n,body)=>Array.from({length:n},(_,i)=>group('rotate('+i*360/n+' 50 50)',body)).join('')
 const eye=(x,y,r=5)=>dot(x,y,r)+dot(x+1,y-2,r*.38,'white')
 const smile=(y=56,gap=15)=>pair(eye(50-gap,y)+oval(47-gap,y+7,5,'#ff99ad',3,'none'))+path(`M44 ${y+5}q6 8 12 0`)
 const cloud=path('M6 80Q3 69 14 67C12 50 37 50 36 66Q48 68 42 79Q39 83 32 83H14Q7 83 6 80Z','#fff')
 const snowflake=radial(6,path('M50 50V9M38 17L50 29L62 17','none','#4162b5',10)+path('M50 50V9M38 17L50 29L62 17','none','#adf6ff',5))+oval(50,50,10,'white',10,'#4162b5')
 const stem=path('M50 52V92','none','#38965b',7)+path('M50 88Q20 88 17 64Q43 60 50 88M50 82Q56 59 82 61Q80 82 50 82',green)
 const appleLeaf=path('M50 32Q53 17 43 7','none','#834837',6)+path('M51 24Q52 4 76 8Q72 26 51 24Z',green)
 const waves=path('M6 82Q17 74 28 82T50 82T72 82T94 82','none','#3278da',7)
 const twig=path('M50 40Q44 13 30 12M50 40Q56 13 70 12')+pair(dot(30,12,4))
 const gem=path('M50 43L60 57L50 70L40 57Z','#ff629c')
 const illustrations={
  'DUHA': ['#ff607e','#ff9a42','#ffe160','#51d285','#48c9f8','#ae74fe'].map((c,i)=>
    path(`M${8+i*5} 68A${42-i*5} ${46-i*5} 0 0 1 ${92-i*5} 68`,'none',c,6)).join('')+pair(cloud),
  'MÁK':stem+group('translate(0 -11)',radial(5,oval(50,33,20,'#ff4359',19,'#c12858'))+dot(50,50,14,'#5b2256')+radial(8,dot(50,40,2,gold))),
  'SLUNCE':radial(12,path('M50 5V13','none','#ff9b2e',7))+oval(50,50,32,'#ffe055',32,'#f28b34')+smile(47,14),
  'SOVA':pair(path('M14 39L10 11L38 24','#b7685b')+path('M29 79L26 90M29 79L34 89','none','#e38133',6))+
   oval(50,51,39,'#b67355',36)+oval(50,64,23,'#ffe0a6',21)+pair(oval(33,42,18,'#fff6dc')+eye(34,42,9))+path('M41 54H59L50 65Z',orange),
  'JEŽEK':path('M5 64L12 48L6 35L23 34L22 18L37 22L45 8L57 20L73 13L75 31L89 34L81 53L64 80H18Z','#a86756')+
   path('M17 70Q18 49 43 55Q59 23 78 53L93 63Q81 85 48 84Q20 84 17 70Z','#ffe0ac')+eye(68,54)+dot(91,62,6)+dot(59,64,5,'#ff98a2')+path('M72 69Q76 74 81 69'),
  'LIŠKA':pair(path('M14 47L9 8Q27 11 39 30Z',orange)+path('M18 37L15 17L32 32Z','#ffabc2','none'))+
   path('M7 56L21 33Q50 15 79 33L93 56L50 91Z',orange)+pair(path('M50 87Q42 55 6 54Q19 81 50 87Z','#fff4da')+eye(33,46,6))+oval(50,72,9,ink,6),
  'ŽÁBA':oval(50,72,26,green,16)+pair(oval(20,73,14,green,11)+path('M23 76L14 88M23 76V90','none','#238c69',5))+
   oval(50,50,40,'#8ee575',25)+pair(oval(29,31,16,green)+dot(29,31,12,'white')+eye(29,31,8))+path('M30 50Q50 75 70 50'),
  'RYBA':path('M35 42Q37 17 59 15L70 43M27 51L6 31V77L27 59Z',orange)+oval(56,53,35,gold,26)+
   path('M64 30Q46 51 64 76M50 52Q34 42 35 61Q48 62 50 52Z',orange)+eye(74,49)+path('M79 60Q83 64 88 58'),
  'VODA':path('M50 5C41 26 15 43 18 64A33 32 0 0 0 82 64C85 43 61 26 50 5Z',blue)+smile(58)+path('M31 49L40 35','none','white',5),
  'SNÍH':path('M25 51C3 52 4 22 26 24C30 0 67 0 71 24C93 19 98 51 77 51Z','#e3f6ff')+
   group('translate(6 50) scale(.38)',snowflake)+group('translate(46 50) scale(.46)',snowflake),
  'SÁNĚ':path('M18 51L24 75M66 51L70 75M9 75H78Q96 75 90 58','none','#70408b',7)+
   path('M12 32H72Q84 36 80 51H12Z',red)+path('M15 31L9 13M18 42H73','none','#ba562b',6),
  'VLOČKA':snowflake,
  'KLÍČ':group('rotate(43 50 50)',path('M44 40V94H70V83H60V76H68V66H56V40Z',gold)+oval(50,29,22,gold)+oval(50,29,11,'#fffada')),
  'KORUNA':path('M8 28L31 50L50 15L69 50L92 28L82 81H18Z',gold)+path('M18 72H82')+gem+pair(oval(9,27,6,red))+oval(50,15,7,blue),
  'ZVON':oval(50,16,8,gold)+oval(50,80,11,orange)+path('M13 76Q23 70 23 50C23 6 77 6 77 50Q77 70 87 76L86 81H14Z',gold)+path('M16 71H84M35 45Q36 32 44 31','none','#fff4af',5),
  'LUNA':path('M68 8C32-1 6 29 13 60C21 98 72 102 91 63C41 83 25 25 68 8Z','#ffe96f')+
   path('M20 53Q25 59 31 52M33 64Q37 69 42 64')+dot(22,62,4,'#ff97ac')+path('M75 16L79 29L91 34L79 38L75 51L71 38L58 34L71 29Z','white'),
  'HVĚZDA':path('M50 5L64 33L95 38L73 60L78 91L50 77L22 91L27 60L5 38L36 33Z',gold)+smile(49,12),
  'RAKETA':group('rotate(32 50 50)',path('M37 69L25 84L20 66L35 45M63 69L75 84L80 66L65 45',red)+path('M40 68Q39 85 50 96Q61 86 60 68',orange)+
   path('M35 72Q20 29 50 5Q80 29 65 72Z','#fff1f6')+path('M35 24Q40 13 50 5Q60 13 65 24Z',red)+oval(50,43,11,blue)),
  'OPICE':pair(oval(17,48,13,'#ffc794'))+oval(50,47,35,'#9b6152',37)+pair(oval(37,43,16,'#ffe0b9',18,'none')+eye(37,41))+
   oval(50,64,23,'#ffe0b9',16,'none')+path('M37 63Q50 78 63 63')+dot(46,56,2)+dot(54,56,2),
  'TYGR':pair(oval(24,22,14,orange)+dot(24,22,8,'#ffbcac'))+oval(50,52,40,orange,37)+
   pair(path('M11 41L24 48L11 51M15 61L26 61L17 68M33 19L41 33L41 17Z',ink)+eye(34,49,6)+dot(41,68,13,'#fff9e2'))+
   path('M44 16H56L50 34ZM43 61H57L50 68Z',ink)+path('M39 71Q44 76 50 68Q56 76 61 71'),
  'PAPOUŠEK':'<use href="#kiki-art" transform="scale(.95)"/>',
  'MÁM JABLKO':path('M50 30C2 4 3 73 30 88Q40 94 50 88Q60 94 70 88C97 73 98 4 50 30Z',red)+appleLeaf+path('M27 55Q23 40 36 38','none','#fff5dc',6),
  'MÁM HRUŠKU':path('M34 36C36 15 65 15 67 36Q68 46 79 60C100 105 0 105 21 60Q32 47 34 36Z','#cbea59')+appleLeaf+smile(64),
  'MÁM JAHODU':path('M50 93Q39 92 18 57C-2 2 102 2 82 57Q61 92 50 93Z',red)+
   path('M50 24Q27 9 19 24L33 27L23 42L47 33L57 46L61 33L81 36L69 23Q76 10 54 18L49 6L43 9Z',green)+
   [[31,52],[48,55],[66,51],[42,70],[57,71]].map(([x,y])=>oval(x,y,2,'#fff295',4,'none')).join(''),
  'KRAB LEZE':pair(path('M28 66L8 76M33 75L18 89M30 53L17 37','none','#e83b60',7)+path('M24 24L15 9C-8 35 28 57 34 15Z',red))+
   oval(50,61,31,red,23)+pair(oval(37,39,10,'white')+eye(37,39))+path('M41 62Q50 73 59 62'),
  'ČLUN PLUJE':path('M50 9V65','none',ink,5)+path('M46 15L15 55H46Z','#fff6da')+path('M55 22L85 55H55Z',gold)+path('M7 61H93L76 83H24Z',red)+waves,
  'VLNA ROSTE':path('M4 78C36 71 30 14 67 16Q91 17 93 47C68 28 60 65 88 76Q52 95 4 78Z',blue)+
   path('M43 32C59 1 101 15 93 48Q84 38 76 44Q68 35 61 41Q57 28 43 32Z','white')+waves+dot(35,21,5,'white'),
  'MOTÝL LETÍ':twig+pair(path('M49 49C6-6-12 47 26 57C-8 78 34 104 49 65Z','#aa75f3')+dot(25,39,10,'#ff93c5')+dot(30,71,7,'#ffdf63'))+oval(50,57,6,ink,22),
  'VČELA BZUČÍ':pair(oval(38,33,13,'#e1faff',20))+path('M21 57L6 65L21 70Z',ink)+oval(48,61,32,gold,23)+
   path('M33 42Q25 61 34 79M47 40Q39 61 48 82','none',ink,8)+oval(72,54,20,gold)+eye(79,50)+path('M76 62Q81 67 86 61'),
  'KVĚT VONÍ':stem+group('translate(0 -12)',radial(7,oval(50,29,11,'#ffa0d0',15,'#ae4699'))+oval(50,50,17,gold)+smile(47,9))
 }
 return illustrations
})()

function picture(word){
 return `<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${pictures[word]}</svg>`
}
