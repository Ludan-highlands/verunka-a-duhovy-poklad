// Kresby sdílejí symboly, ale každé místo má vlastní kompozici.
// Rozměry plátna 1200 × 590 a souřadnice mostů odpovídají banks v hra.js.
const renderScenery=(()=>{
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const group=(x,y,k,content)=>`<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`
 const use=(id,x,y,k=1)=>group(x,y,k,`<use href="#${id}"/>`)
 const gradient=(id,...stops)=>`<linearGradient id="${id}" x2="0" y2="1">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
 const defs=`<defs>
   ${gradient('skyMeadow','#61c9ff','#a2e8ff','#fff8d5')}
   ${gradient('cloudMeadow','#fff','#fffdfb','#d4eaff')}
   ${gradient('lake','#87ece0','#48cced','#309ad9','#61dfdc')}
   ${gradient('turf','#e3fc87','#b4ed64','#8bdd67','#52c77d')}
   ${gradient('leaves','#d4f77d','#75d957','#34b87c','#20948d')}
   ${gradient('bush','#91ed78','#35ba84','#168282')}
   ${gradient('roof','#df97ff','#a66bf0','#7541cc')}
   ${gradient('tower','#fffef5','#ffebda','#f7a8c4')}
   <radialGradient id="sunlight"><stop stop-color="#fffdd5"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient>
   <g id="cumulus">
    <path d="M-111 0Q-114-32-78-30C-71-65-43-70-20-56C10-125 84-87 82-40Q117-48 122-19Q154-19 150 1Q148 11 123 12H-96Z" fill="url(#cloudMeadow)"/>
    <path d="M-48-45Q-25-38-11-46Q35-66 48-30Q80-38 91-16Q48-26 24-18Q-1-42-48-31Z" fill="#fff" opacity=".8"/>
    <path d="M-124 0H43M59 0h114m-71 15h34m-227 7h44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
   </g>
   <g id="spruce"><path d="M0-94L-21-46H-12L-33-14H-20L-35 5H35L21-14H33L12-46H20Z" fill="currentColor"/></g>
   <g id="crown">
    <path d="M-67 4C-96-23-61-65-36-55C-17-97 46-79 47-42C82-36 85 12 53 24Q45 57 9 44Q-25 69-49 37Q-73 37-67 4Z" fill="url(#leaves)"/>
    <path d="M-67-18Q-62-49-32-45Q-22-75 7-68Q-20-61-17-42Q-35-33-33-22Q-55-35-67-18Z" fill="#ebff94" opacity=".65"/>
    <path d="M-63 7Q-39 25-16 7Q-9 19 14 12Q41 15 49-9Q58 5 72-3Q68 24 48 22Q43 48 10 40Q-31 60-47 30Z" fill="#048c75" opacity=".21"/>
    <path d="M-5-27l9-4m-30 6 6-4m48 23 5-6M-32 19l9 1" stroke="#eeffc4" stroke-width="5" stroke-linecap="round" opacity=".7"/>
   </g>
   <g id="appleTree">
    <ellipse rx="87" ry="13" fill="#338466" opacity=".28"/>
    <path d="M-32 3Q-7-8-19-100L-54-136L-44-142L-11-115L7-157L14-139L12-94L52-125L54-111L14-65Q9-6 34 3Z" fill="#a65c57"/>
    <path d="M-19 0Q-6-4-10-66L-7-117L3-129Q-4-8 12-1" fill="#de8a58"/>
    ${use('crown',-53,-145,.86)}${use('crown',53,-151,.97)}${use('crown',-9,-209,1.15)}
    ${[[-70,-143],[-20,-193],[40,-226],[78,-141],[-52,-226],[41,-121]].map(([x,y])=>group(x,y,1,`
     <path d="M0 0q1-18 15-12Q10-2 0 0" fill="#2c9666"/>
     <circle r="10" cy="6" fill="#ec5470"/><circle r="7" cx="-2" cy="3" fill="#ff8566"/><circle cx="-4" cy="1" r="2.6" fill="#fffacc"/>`)).join('')}
   </g>
   <g id="tuft"><path d="M-13 0q-4-12-10-14Q-6-10-6-4Q-9-24 0-28L4-6Q11-18 20-17L12 0Z" fill="currentColor"/></g>
   <g id="shrub">
    <path d="M-73 0Q-87-41-51-37Q-41-63-18-53C2-88 40-68 44-39Q76-42 73 0Z" fill="url(#bush)"/>
    <path d="M-46-21q9-10 15-8m19-15q9-9 14-9M9-21l7-6m25 9 5-3" stroke="#baf884" fill="none" stroke-width="5" stroke-linecap="round"/>
   </g>
   <g id="daisy">
    <path d="M-2 51L-3 7H3L4 48M0 43Q-29 44-27 21Q-9 21 0 43M0 35Q8 14 26 18Q25 37 0 35" fill="#279871"/>
    ${repeat(7,i=>`<ellipse cy="-13" rx="8.5" ry="13" transform="rotate(${i*360/7})" fill="currentColor"/>`)}
    <circle r="11" fill="#f39433"/><circle cy="-2" r="9" fill="#ffda38"/><circle cx="-3" cy="-5" r="3" fill="#fff5a2"/>
   </g>
   <g id="rock">
    <ellipse rx="29" ry="9" fill="#236d9e" opacity=".42"/>
    <path d="M-24 0Q-16-29 6-22Q22-19 24 0Q0 7-24 0" fill="#7fa7c9"/>
    <path d="M-19-10Q-4-34 16-15Q3-6-19-10" fill="#c6deea"/>
   </g>
  </defs>`
 const tower=(x,y,k)=>group(x,y,k,`
  <path d="M0-164V-211" stroke="#86549e" stroke-width="4"/>
  <path d="M2-208Q19-219 37-201Q25-201 2-190" fill="#ff5683"/>
  <path d="M-30-113H30V5H-30Z" fill="url(#tower)"/>
  <path d="M16-111H30V5H16Z" fill="#bd72bd" opacity=".3"/>
  <path d="M-31-101H31M-31-47H31" stroke="#fff9c8" stroke-width="7"/>
  <path d="M-10-63V-79A10 11 0 0 1 10-79V-63Z" fill="#7460b7" stroke="#fff5dd" stroke-width="4"/>
  <path d="M-2-85V-66" stroke="#ac8de3" stroke-width="3"/>
  <path d="M-43-108Q-16-142 0-181Q14-141 43-108Q0-100-43-108Z" fill="url(#roof)" stroke="#8853cc" stroke-width="2.3"/>
  <path d="M-26-130Q0-125 26-130M-15-149Q0-146 15-149" stroke="#ffd0ed" opacity=".7" stroke-width="4" fill="none"/>
  <path d="M-28-113L-3-165L-17-113" fill="#f8a6f6"/>
  <circle cy="-181" r="6.5" fill="#ffcf40"/>`)
 const palace=(x,y,k)=>group(x,y,k,`
  ${tower(0,-35,.98)}
  <path d="M-77-68V-94H-52V-79H-26V-94H-11V-79H11V-94H26V-79H52V-94H77V0H-77Z" fill="url(#tower)"/>
  ${tower(-74,0,.81)}${tower(74,0,.77)}
  <path d="M-25 0V-30A25 25 0 0 1 25-30V0" fill="#995398" stroke="#ffedb9" stroke-width="7"/>
  <path d="M0 0V-52" stroke="#613d8a" stroke-width="3"/>
  <path d="M0-59C-27-74-8-87 0-77C8-87 27-74 0-59Z" fill="#ff5789"/>
  ${use('shrub',-121,5,.64)}${use('shrub',115,6,.49)}`)

 const butterfly=(x,y,k,ink="#ff8bc1")=>group(x,y,k,`<g class="butterfly">
   <g class="wings" stroke="#833ca0" stroke-width="2.5">
    ${[1,-1].map(s=>`<g transform="scale(${s} 1)">
     <path d="M0 0C-34-47-41-6-21 1C-44 14-13 30 0 6Z" fill="${ink}"/>
     <ellipse cx="-18" cy="-9" rx="6" ry="5" fill="#fff5a2" stroke="none"/>
     <circle cx="-17" cy="10" r="4" fill="#ab53db" stroke="none"/>
    </g>`).join('')}
   </g>
   <path d="M-7-15L0-6L7-15M0-6V10" fill="none" stroke="#553669" stroke-linecap="round" stroke-width="4"/>
  </g>`)
 function meadow(){
  const sky=`<rect width="1200" height="320" fill="url(#skyMeadow)"/>
   <circle cx="792" cy="94" r="143" fill="url(#sunlight)"/>
   <circle cx="792" cy="94" r="47" fill="#fff9ba" stroke="#fffde1" stroke-width="6"/>
   <g fill="none" opacity=".78">
    ${['#ff759e','#ffa267','#ffeb70','#79e5a0','#60c8ff','#ac93ff'].map((c,i)=>`<path d="M${145+13*i} 330a${320-i*13} ${280-i*13} 0 0 1 ${640-26*i} 0" stroke="${c}" stroke-width="14"/>`).join('')}
   </g>
   <g class="clouds">${use('cumulus',219,141,.67)}${use('cumulus',585,115,.56)}${use('cumulus',1104,136,.91)}</g>
   <g class="clouds distant">${use('cumulus',376,75,.36)}${use('cumulus',740,176,.38)}</g>
   ${[[266,57],[327,128],[476,154],[533,45],[683,98],[866,85],[702,35]].map(([x,y],i)=>use('shine',x,y,i%2?.44:.75)).join('')}
   <path d="M0 239Q184 148 303 249L430 151Q454 127 479 152L536 208L599 161Q618 137 638 159L728 225Q825 144 920 199L1200 190V321H0Z" fill="#97cdea"/>
   <path d="M396 178L430 151Q454 127 479 152L516 188L468 170L451 182L439 166Z M570 183L599 161Q618 137 638 159L677 188L629 175L609 190L600 173Z" fill="#edfcff"/>
   <path d="M0 241Q201 129 421 247Q536 299 745 216T1200 223V330H0Z" fill="#7bcfbe"/>
   <path d="M0 265Q302 185 473 262Q558 283 691 249T1200 251V339H0Z" fill="#acdf8a"/>
   <g color="#5ebca4">${repeat(32,i=>use('spruce',41*i,290-i*37%18,.25+(i*19%43)/100))}</g>
   <path d="M0 280Q157 220 373 268Q593 322 823 255Q1031 213 1200 267V308H0Z" fill="#82d97e"/>`
  const river=`<rect y="292" width="1200" height="298" fill="url(#lake)"/>
    <path d="M570 292Q644 316 593 344T609 399Q681 427 586 475T613 590H510Q425 526 551 474T571 400Q519 380 568 348Q614 319 531 292" fill="#a9f6fc" opacity=".32"/>
    <g class="ripples" stroke="white" opacity=".55" fill="none" stroke-linecap="round">
     ${repeat(24,i=>`<path d="M${465+i*61%291} ${298+i*43%287}q14 -4 ${24+11*(i%4)} 0" stroke-width="${2+i%4}"/>`)}
    </g>
    <g class="glints">${[[506,327],[659,347],[734,323],[565,518],[676,549],[626,571],[750,521]].map(([x,y],i)=>use('shine',x,y,i%2?.34:.61)).join('')}</g>`
  const bank=d=>`<path d="${d}" fill="#217da8" transform="translate(0 26)" opacity=".42"/>
   <path d="${d}" fill="#bd8169" transform="translate(0 18)"/>
   <path d="${d}" fill="#efbb7f" transform="translate(0 11)"/>
   <path d="${d}" fill="#4ab46a" transform="translate(0 5)"/>
   <path d="${d}" fill="url(#turf)" stroke="#cafa79" stroke-width="5"/>`
  const banks=bank('M-16 268Q128 257 275 282C391 302 537 290 490 340Q434 378 497 415Q536 449 477 477Q437 504 494 534Q538 572 478 623H-16Z')+
   bank('M1216 264Q1056 251 941 277C820 296 716 281 770 334Q809 370 772 408Q732 451 791 478Q845 504 774 545Q742 572 766 623H1216Z')
  const near=`<path d="M974 273Q894 304 989 324T974 391" fill="none" stroke="#fff1a4" stroke-linecap="round" stroke-width="26"/>
   ${use('appleTree',54,343,1.13)}${use('appleTree',1143,339,.91)}
   ${use('shrub',130,337,.69)}${use('shrub',29,362,.98)}${use('shrub',1163,354,.95)}
   ${use('shrub',409,311,.46)}${use('shrub',778,302,.39)}
   <path d="M341 290h28v-14h28v14h25v24h-81ZM805 288h69v24h-69Z" fill="#a3d946"/>
   ${[340,365,390,805,830,855].map(x=>group(x,298,1,`<rect width="31" height="18" rx="4" fill="#87c868"/><ellipse cx="15" rx="9" ry="4" fill="#deff8b"/>`)).join('')}
   ${repeat(34,i=>`<g color="${i%2?'#79c855':'#c6f977'}">${use('tuft',(i%2?804:8)+i*91%382,349+i*53%212,.28+i%3*.15)}</g>`)}
   ${[[481,376,.7],[461,382,.45],[794,363,.59],[761,526,.52],[796,520,.78],[486,508,.75],[508,513,.35]].map(a=>use('rock',...a)).join('')}
   ${[0,1].map(side=>`<g transform="translate(${side*1200} 0) scale(${side?-1:1} 1)">
    ${use('shrub',32,607,1.37)}${use('shrub',143,616,1.15)}${use('shrub',396,627,1.39)}
    ${repeat(15,i=>`<g color="${['#fffdf3','#ff7a96','#fa93cf','#fffcef','#b596fc'][(i+side)%5]}">${use('daisy',i*32,539+(i*43+side*31)%52,.46+((i*3+side)%5)*.17)}</g>`)}
   </g>`).join('')}`
  return sky+palace(984,273,.91)+river+banks+near+butterfly(909,534,1)
 }

 // Barvy oblohy, vzdálených kopců, vody, břehů a souřadnice okrajů.
 const places={
  les:    ['#56ccbf','#fffbaf','#80d7a2','#239ea3','#6aded3','#c5f36d','#53be68',450,786,320,310],
  jezero: ['#6bd1ff','#fff8d5','#78d6b3','#57decc','#218dd4','#dcf878','#54c57c',425,790,310,284],
  snih:   ['#8998f6','#ffe2ed','#b3acdf','#96d1ff','#5b82cd','#fff','#ade4ff',390,822,325,244],
  zamek:  ['#7453d1','#ffbcad','#bb83dc','#a16ee2','#5146bf','#ffd0ef','#cf83e0',345,881,310,244],
  noc:    ['#1b205b','#ac7be9','#7551b4','#574dbf','#252271','#dca6ff','#6951bc',365,835,324,310],
  dzungle:['#1ebdb6','#e9ffad','#4dbb8b','#1dd6d0','#139dc3','#b7ed57','#35af64',366,836,307,300],
  sad:    ['#81d4ff','#fff8b6','#b9db6a','#5edeca','#23acda','#e1ef75','#84cc4e',450,786,306,297],
  more:   ['#47c3fd','#fff5cd','#7ecadb','#45e6e1','#117ed3','#fff6bf','#ffbf70',425,790,315,285],
  motyli: ['#ac9df9','#ffe7ca','#da9cdc','#8ce5e9','#7470de','#dafa92','#76c996',490,775,295,295]
 }
 const sides=draw=>[0,1].map(i=>`<g transform="translate(${1200*i} 0) scale(${1-2*i} 1)">${draw(i)}</g>`).join('')
 const flowers=(x,y,n,palette)=>repeat(n,i=>`<g color="${palette[i%palette.length]}">${use('daisy',x+i*30,y+i*19%50,.6+(i*7%5)*.12)}</g>`)
 const grass=(width,y)=>repeat(16,i=>`<g color="${i%2?'#7acc56':'#e7ff8f'}" opacity=".7">${use('tuft',15+i*107%(width-30),y+53+i*47%(480-y),.32+i%3*.14)}</g>`)
 function setting(id,background,foreground){
  const [sky,haze,hill,water,deep,light,shade,left,right,ly,ry]=places[id]
  const night=id==='noc'||id==='zamek'
  const shore=(w,y)=>{
   const d=`M-20 ${y-18}Q${w*.44} ${y-41} ${w-52} ${y}C${w+75} ${y+32} ${w-36} ${y+55} ${w+4} ${y+114}Q${w+55} ${y+173} ${w} ${y+204}T${w+14} 625H-20Z`
   return `<path d="${d}" transform="translate(0 26)" fill="#28468e" opacity=".34"/>
    <path d="${d}" transform="translate(0 16)" fill="${id==='more'?'#fffbdd':shade}"/>
    <path d="${d}" fill="url(#shore)" stroke="${light}" stroke-width="6"/>`
  }
  return `<defs>
   ${gradient('heaven',sky,haze)}${gradient('waters',water,deep)}${gradient('shore',light,shade)}
   </defs>
   <rect width="1200" height="340" fill="url(#heaven)"/>
   ${night?`<g class="glints">${repeat(44,i=>use('shine',i*179%1190,i*83%245,.16+i%5*.1))}</g>`:
    `<circle cx="768" cy="93" r="115" fill="url(#sunlight)"/><circle cx="768" cy="93" r="44" fill="#fffbc2"/>
    <g class="clouds">${use('cumulus',222,110,.75)}${use('cumulus',909,128,.5)}${use('cumulus',535,73,.36)}</g>`}
   <path d="M0 240Q165 103 346 206T663 205T979 176T1200 184V310H0Z" fill="${hill}" opacity=".72"/>
   <rect y="263" width="1200" height="327" fill="url(#waters)"/>
   <g class="ripples" fill="none" stroke="#fff" opacity=".47" stroke-linecap="round">
    ${repeat(38,i=>`<path d="M${320+i*127%530} ${274+i*53%314}q18 -5 ${19+11*(i%5)} 0" stroke-width="${2+i%4}"/>`)}
   </g>
   <g class="glints">${repeat(10,i=>use('shine',410+i*103%361,i<5?291+i*11:510+i*27%70,.32+i%3*.18))}</g>
   ${background}
   ${sides(side=>side?shore(1200-right,ry):shore(left,ly))}
   ${['les','jezero','sad','motyli','dzungle'].includes(id)?sides(side=>side?grass(1200-right,ry):grass(left,ly)):''}
   ${foreground}`
 }
 const mushroom=(x,y,k)=>group(x,y,k,`
  <ellipse rx="29" ry="7" fill="#2a7262" opacity=".35"/>
  <path d="M-9-33Q-9-19-15-6Q-13 6 15-3L9-33Z" fill="#fff5ce" stroke="#e8b47d" stroke-width="3"/>
  <path d="M-40-27Q-22-81 9-68Q25-65 41-28Q33-17-40-27" fill="#ff5864" stroke="#b74065" stroke-width="3"/>
  <path d="M-26-42Q-12-63 2-59" fill="none" stroke="#ffac85" stroke-width="6" stroke-linecap="round"/>
  <g fill="#fff9dc"><circle cx="-16" cy="-37" r="6"/><circle cx="8" cy="-53" r="7"/><circle cx="25" cy="-36" r="4"/></g>`)
 function forest(){
  const trunks=repeat(15,i=>group(i*91-26,273,.6+i%4*.13,`
   <path d="M-34 0Q-5-72-19-325H22Q11-70 35 0Z" fill="${i%2?'#47988a':'#63b19c'}"/>
   ${use('crown',0,-254,1.3)}${use('shrub',0,0,1)}`))
  const oak=`<path d="M-42 362Q78 276 31-32H145L119 94Q178 70 199 8L234 11Q204 113 121 144Q86 303 196 344L78 322Z" fill="#885063"/>
   <path d="M-4 332Q79 258 55-12H112Q84 208 97 257L122 306L61 284Z" fill="#c68057"/>
   <path d="M10 317Q77 272 74 119M92 89L99 20" fill="none" stroke="#f8ae6e" stroke-width="9" stroke-linecap="round"/>
   <ellipse cx="70" cy="198" rx="33" ry="44" fill="#633753" stroke="#df9560" stroke-width="7"/>
   <g fill="#ffed96"><circle cx="59" cy="202" r="6"/><circle cx="81" cy="202" r="6"/></g>
   ${use('crown',33,40,1.72)}${use('crown',183,45,1.57)}${use('crown',330,-15,1.3)}
   ${use('shrub',96,337,1.19)}${use('shrub',9,368,1.27)}`
  return setting('les',`${trunks}
   <path d="M556 0L260 335H386L613 0M682 0L488 325H530L709 0" fill="#fffdd5" opacity=".35"/>
   <g class="glints">${repeat(20,i=>use('shine',120+i*133%940,80+i*67%230,.28+i%3*.21))}</g>`,
   sides(i=>oak+use('shrub',78,608,1.56)+mushroom(98,550,i?.8:1.27)+mushroom(157,565,i?1.31:.73)+mushroom(43,568,.61)+flowers(203,545,7,i?['#ffbcea','#fff7ad']:['#c4abff','#fff'])) )
 }
 function pond(){
  const lily=(x,y,k)=>group(x,y,k,`<ellipse rx="67" ry="18" cy="10" fill="#006691" opacity=".38"/>
   <path d="M-59 2A60 17 0 1 1-41 13L-2 2Z" fill="#49ce78" stroke="#a2ee8d" stroke-width="3"/>
   ${repeat(7,i=>`<path transform="rotate(${(i-3)*22})" d="M0 0Q-24-13 0-48Q24-13 0 0" fill="${i%2?'#ff8bc4':'#ffb9e3'}" stroke="#fff4fc" stroke-width="2"/>`)}
   <ellipse cy="-6" rx="13" ry="9" fill="#ffda54"/>`)
  const reeds=repeat(6,i=>group(i*20,0,.68+(i*7%5)*.14,`<path d="M0 0Q-26-54-22-80L-3-31L1-122L6-26L26-75Q22-27 4 0" fill="${i%2?'#14856a':'#54bc64'}"/>
    <rect x="-7" y="-142" width="16" height="52" rx="8" fill="#b06844"/><path d="M-2-134v28" stroke="#ffba72" stroke-width="4"/>`))
  const willow=`<path d="M-4 316Q84 255 30 134L132 60L84 153Q62 234 125 305Z" fill="#9d6652"/>
   <path d="M-15 161Q93-59 281 24Q142 12 111 187" fill="#44b784"/>
   ${repeat(17,i=>group(i*17-6,32,1,`<path d="M0 0Q-34 88 0 ${121+i*47%115}Q-7 77 19 0" fill="${['#56ca70','#93de62','#2eb483'][i%3]}"/>`))}
   ${use('crown',50,67,1.66)}${use('crown',181,16,1.53)}`
  return setting('jezero',`<path d="M0 260Q310 128 584 250Q1000 185 1200 225V270H0Z" fill="#50bda5"/>
   ${repeat(16,i=>use('shrub',i*78,264,.33+i%4*.15))}
   ${lily(521,306,.56)}${lily(692,282,.4)}`,
   sides(i=>willow+group(6,351,.76,reeds)+group(16,602,.96,reeds)+flowers(171,544,7,['#fff','#ff8aab','#ffc94a']))+
   lily(550,555,1.05)+lily(686,518,.78)+lily(774,578,.54)+
   group(914,490,1,`<g class="butterfly"><path d="M-44 6Q-6-4 12 1" stroke="#445aaf" stroke-width="8" fill="none"/>
    <path d="M1 0Q-60-30-27-33L2-5Q28-45 33-27Q31-12 1 0" fill="#b9ffff" stroke="#469ac4" stroke-width="3"/>
    <circle cx="11" r="10" fill="#5261c0"/><circle cx="15" cy="-3" r="4" fill="white"/></g>`))
 }


 function winter(){
  const peak=(x,y,k)=>group(x,y,k,`<path d="M-284 269L-18 7Q0-8 17 10L273 269" fill="#8997df"/>
   <path d="M0 5L-56 120L-30 129L-126 267H-281Z" fill="#adbdf6"/>
   <path d="M-117 106L-18 7Q0-8 17 10L116 109L52 79L41 108L-10 67L-23 95L-52 78Z" fill="#fbfcff"/>`)
  const pine=(x,y,k)=>group(x,y,k,`<ellipse rx="66" ry="13" fill="#6f87cf" opacity=".34"/>
   <rect x="-14" y="-62" width="28" height="62" fill="#735583" rx="6"/>
   ${repeat(3,i=>group(0,-29-i*63,1-i*.17,`<path d="M0-121L-87-7Q-32 23 87-7Z" fill="#357e9d"/>
    <path d="M0-126Q-48-57-88-22Q-85 0-48-15Q-22 6 6-14Q31 3 55-16Q82-4 90-21Q55-50 0-126" fill="#f3faff" stroke="#abdafe" stroke-width="5"/>`))}`)
  const cabin=group(985,237,.68,`<path d="M-101 0V-80L0-165L101-80V0Z" fill="#b15763"/>
   <path d="M-77-108V-160H-45V-109" fill="#985467"/>
   <path d="M-118-65L0-167L118-65" stroke="#695497" stroke-width="31" fill="none"/>
   <path d="M-118-81L0-183L118-81" stroke="#fff" stroke-width="26" stroke-linecap="round" fill="none"/>
   <rect x="-23" y="-70" width="46" height="70" rx="7" fill="#644067"/>
   ${cabinWindows()}
   <circle cy="-107" r="17" fill="#ffe997" stroke="white" stroke-width="6"/>`)
  function cabinWindows(){
   return [-65,65].map(x=>group(x,-45,1,`<rect x="-22" y="-25" width="44" height="50" rx="5" fill="#ffe88d" stroke="#fff" stroke-width="5"/>
    <path d="M0-24V24M-20 0H20" stroke="#cc746a" stroke-width="4"/>`)).join('')
  }
  const ice=config().slots.map(([x,y])=>group(x,y+30,1,`
   <rect width="${config().width-1}" height="340" rx="9" fill="url(#ice)" stroke="#bce6ff" stroke-width="2"/>
   <path d="M6 22L20 22L6 84M30 22L42 22L17 117Z" fill="#fff" opacity=".47"/>`)).join('')
  return setting('snih',`<defs>${gradient('ice','#f3ffff','#a4dbfc','#748ee5')}</defs>
   ${peak(203,112,.59)}${peak(638,89,.71)}${peak(442,28,.92)}
   <path d="M0 218Q265 166 480 245Q710 297 900 196T1200 208V281H0Z" fill="#e1edff"/>
   ${repeat(24,i=>pine(i*54,286-i*31%29,.19+i%3*.065))}`,
   cabin+pine(1128,265,1.1)+pine(866,246,.56)+pine(40,346,1.27)+pine(148,308,.76)+pine(334,300,.5)+ice+
   sides(()=>`<path d="M0 510Q101 482 194 551Q304 515 399 590H0Z" fill="#f8ffff"/>
    ${pine(27,604,.65)}${pine(98,589,.37)}`)+
   `<g class="snowflakes" fill="#fff">${repeat(43,i=>`<circle cx="${i*157%1198}" cy="${i*83%240-20}" r="${2+i%4}"/>`)}</g>`)
 }
 const crescent=(x,y,k)=>group(x,y,k,`<circle r="126" fill="url(#sunlight)" opacity=".64"/>
   <path d="M19-72A74 74 0 1 0 68 31Q-26 52-12-29Q-7-56 19-72Z" fill="#fff5ac" stroke="#fffece" stroke-width="4"/>
   ${use('shine',34,-19,.98)}${use('shine',63,-50,.47)}`)
 function castle(){
  const cloudBank=sides(i=>repeat(4,j=>use('cumulus',j*120-29,226+37*(j%2)-i*29,.8+j*.14)))
  const gate=`<path d="M432 249H762L799 294H401Z" fill="#a966be"/>
    <path d="M417 266H780L795 283H404Z" fill="#ffd1e1"/>
    <path d="M402 287H788Q732 361 667 310L610 350L571 317Q478 358 402 287" fill="#8247b6"/>
    ${palace(600,247,.97)}${tower(461,254,.68)}${tower(740,254,.69)}
    ${use('cumulus',397,307,.57)}${use('cumulus',769,272,.54)}`
  const banner=`<path d="M112 352V119" stroke="#93527b" stroke-width="10"/>
    <circle cx="112" cy="114" r="13" fill="#ffdf4a" stroke="#fffaa6" stroke-width="4"/>
    <path d="M116 132Q154 107 226 154L185 162L203 197Q152 168 116 199Z" fill="#df458d" stroke="#ffbc91" stroke-width="5"/>
    ${use('shine',152,159,1.11)}`
  return setting('zamek',crescent(326,118,.73)+cloudBank+gate,
   sides(i=>group(0,i?-11:0,.90,banner)+tower(14,329-i*68,1.38)+use('cumulus',62,560,1.44)+use('cumulus',212,594,1.09)+flowers(2,535,9,['#fff9aa','#ff749a','#faefff']))+
   `<g class="clouds distant">${use('cumulus',526,583,1.22)}${use('cumulus',751,570,.61)}</g>`)
 }
 function moonGarden(){
  const orb=group(955,291,1,`<path d="M-83 14V-52H83V14" fill="#715ba7"/>
   <path d="M-99-55A99 99 0 0 1 99-55" fill="#a89bff" stroke="#fdd5ff" stroke-width="8"/>
   <path d="M-53-57Q-40-149 4-151Q-21-99-12-54" fill="#6545a5"/>
   <path d="M-114-52H114" stroke="#ffbada" stroke-width="15" stroke-linecap="round"/>
   <path d="M0-49L-79-173" stroke="#675896" stroke-width="34"/>
   <path d="M-68-180L-95-163" stroke="#ffd573" stroke-width="21" stroke-linecap="round"/>
   ${repeat(5,i=>`<rect x="${i*30-66}" y="-28" width="13" height="27" rx="6" fill="#fff7a4"/>`)}`)
  const violetTree=(x,y,k)=>group(x,y,k,`<path d="M-18 4L-6-97L-43-151L-7-120L-3-186L12-123L53-166L13-99L23 5" fill="#473778"/>
   ${repeat(6,i=>`<circle cx="${i*37%116-48}" cy="${-146-i*29%76}" r="${54-i*3}" fill="${['#6750bc','#9158cd','#bb76e3'][i%3]}"/>`)}
   <g class="glints">${repeat(8,i=>use('shine',i*39%122-67,-135-i*23%97,.42+i%3*.2))}</g>`)
  return setting('noc',crescent(341,155,.90)+
   `<path d="M0 325Q310 205 603 290Q894 191 1200 296V322Q901 247 616 302Q310 234 0 338Z" fill="#4a3c96"/>
   <path d="M553 300Q639 333 550 358L639 378L531 430L606 489L493 590H678L636 500L730 421L670 369L717 327L605 300" fill="#bfaeff" opacity=".22"/>`+orb,
   sides(()=>violetTree(18,338,1.24)+violetTree(120,309,.66)+flowers(0,535,12,['#ff98da','#fff8a0','#b1e6ff'])+
    `<g class="glints">${repeat(12,j=>use('shine',j*61%355,470+j*31%90,.29+j%3*.17))}</g>`))
 }

 function jungle(){
  const palm=(x,y,k)=>group(x,y,k,`<path d="M-23 0Q-48-110 0-214L21-205Q-15-97 24 0Z" fill="#935249"/>
   ${repeat(6,i=>`<path d="M${-17-i*(6-i)*1.4} ${-23-i*30}l32 -5" stroke="#dc9458" stroke-width="8" stroke-linecap="round"/>`)}
   ${repeat(8,i=>`<path transform="translate(7 -205) rotate(${i*44})" d="M0 0Q36-77 141-30Q96-36 66 0L45 4L58-12L29 5Z" fill="${['#128461','#5cc84b','#1ca26c'][i%3]}" stroke="#16845d" stroke-width="2"/>`)}
   <circle cx="7" cy="-204" r="20" fill="#95593d"/><circle cx="32" cy="-196" r="17" fill="#bc7846"/>`)
  const falls=`<defs>${gradient('falls','#e7ffff','#39dedb','#1cb5e3')}</defs>
   <path d="M0 296V233Q325 129 467 188T790 187Q1046 123 1200 217V294" fill="#14877b"/>
   ${repeat(19,i=>use('shrub',i*72,232+i*19%31,.65+i%3*.32))}
   <path d="M455 228Q577 244 737 224L797 590H394Z" fill="url(#falls)"/>
   <g class="cascade" stroke="#c1ffff" stroke-linecap="round" fill="none">
    ${repeat(20,i=>`<path d="M${464+i*14} 249l${(i-10)*3} ${80+i*47%218}" stroke-width="${4+i%4*2}" opacity=".57"/>`)}
   </g>
   ${repeat(17,i=>`<circle cx="${388+i*26}" cy="${577+i*7%28}" r="${24+i%3*8}" fill="#ceffff"/>`)}`
  const fern=repeat(9,i=>`<g transform="translate(135 602) rotate(${i*18-72}) scale(${.52+i%3*.27})">
    <path d="M0 0Q-67-61-9-147Q20-109 23-81L2-87L23-63Q24-32 0 0" fill="${i%2?'#0c846c':'#30ba72'}"/>
    <path d="M0 0L-9-113" stroke="#91e762" stroke-width="5"/></g>`)
  return setting('dzungle',falls,
   sides(()=>palm(50,336,1.14)+palm(195,298,.77)+use('shrub',10,350,1.53)+fern+flowers(36,523,9,['#ff5093','#ffbb3c','#ff775c']))+
   repeat(8,i=>group(i*158,-12,1,`<path d="M0 0Q43 ${130+i%3*65} 156 0" fill="none" stroke="#197754" stroke-width="9"/>
    ${use('crown',i*13,0,.92)}<path d="M62 ${59+i%3*31}q-11 38 29 62Q113 78 62 ${59+i%3*31}" fill="#56c85f"/>`)))
 }
 function orchard(){
  const mill=group(625,250,.94,`<path d="M-64 0L-37-131H37L64 0" fill="#fff3cd" stroke="#fdd5a2" stroke-width="5"/>
   <path d="M-54-126L0-192L54-126" fill="#e36168"/>
   <rect x="-16" y="-49" width="32" height="49" rx="14" fill="#965258"/>
   <g transform="translate(0 -128)"><g class="windmill">
    ${repeat(4,i=>`<path transform="rotate(${i*90+37})" d="M0 0V-108H-24V-39H0" stroke="#9e6150" stroke-width="6" fill="#fff9dc"/>`)}
    <circle r="12" fill="#ffb63e" stroke="#fff4b8" stroke-width="5"/></g></g>`)
  const basket=group(186,556,1,`<ellipse rx="87" ry="15" fill="#67832e" opacity=".42"/>
   <path d="M-60-45Q-48-153 25-113Q57-98 59-46" fill="none" stroke="#ab6430" stroke-width="11"/>
   ${repeat(6,i=>group(i*17-46,-63-i*17%28,1,`<circle r="18" fill="${i%2?'#ff5266':'#ffd237'}"/><path d="M0-15q0-24 22-18Q19-17 0-15" fill="#318951"/><circle cx="-7" cy="-5" r="4" fill="white"/>`))}
   <path d="M-72-60H72L52 0H-52Z" fill="#e89543" stroke="#b86934" stroke-width="5"/>
   <path d="M-70-57H70M-59-35H59M-54-15H54" stroke="#ffcd73" stroke-width="10" stroke-linecap="round"/>`)
  return setting('sad',mill+`<path d="M0 265Q317 200 580 245Q872 171 1200 253V271H0Z" fill="#91cd50"/>
   ${repeat(16,i=>use('appleTree',i*84,272-i*11%21,.24+i%3*.07))}`,
   sides(()=>use('appleTree',80,329,1.18)+use('appleTree',303,286,.62)+use('shrub',4,353,1.12)+flowers(19,558,12,['#fff','#ffbbd3']))+
   basket+group(1098,375,1,`<g transform="rotate(18)"><path d="M-27 0V-210M27 0V-210" stroke="#92563a" stroke-width="10"/>
    ${repeat(6,i=>`<path d="M-26 ${-18-i*34}h52" stroke="#f8c074" stroke-width="9"/>`)}</g>`))
 }
 function coast(){
  const boat=group(523,284,.83,`<g class="boat"><path d="M0-9V-171" stroke="#72416b" stroke-width="7"/>
   <path d="M-10-157L-105-35H-10Z" fill="#fff9e2"/><path d="M10-127Q77-80 80-31H10Z" fill="#ff826b"/>
   <path d="M3-168L54-152L3-136Z" fill="#ff4974"/>
   <path d="M-111-21H102L69 14H-76Z" fill="#6a4ea8"/><path d="M-98-12H97" stroke="#fff" stroke-width="7"/>
   <path d="M-118 12Q-77 2-38 12T46 12T123 12" stroke="white" fill="none" stroke-width="8"/></g>`)
  const beacon=group(845,290,.80,`<path d="M-56 0L-31-160H31L56 0" fill="#fffbeb" stroke="#d4ecff" stroke-width="6"/>
   <path d="M-48-40L-41-83H41L48-40Z M-36-116L-31-152H31L36-116Z" fill="#ff5c68"/>
   <rect x="-29" y="-208" width="58" height="49" fill="#ffdf61" stroke="#46538a" stroke-width="7"/>
   <path d="M-45-208L0-249L45-208Z" fill="#ec4c66"/><path d="M-51-157H51" stroke="#495c98" stroke-width="12"/>
   <rect x="-13" y="-36" width="26" height="38" rx="11" fill="#575582"/>`)
  const shell=(x,y,k,c)=>group(x,y,k,`<path d="M0 4Q-71-14-48-34Q-51-57-25-57Q0-84 25-57Q51-57 48-34Q71-14 0 4" fill="${c}" stroke="white" stroke-width="4"/>
   <path d="M0 0L-39-33M0 0L-20-52M0 0V-62M0 0L20-52M0 0L39-33" stroke="#fff" stroke-width="4" opacity=".67"/>`)
  return setting('more',`<rect y="197" width="1200" height="75" fill="#43dedd"/>
   <path d="M0 198H1200" stroke="#f5fff9" stroke-width="5"/>
   ${repeat(23,i=>`<path d="M${i*149%1190} ${206+i*17%66}q12 4 43 0" stroke="#cbffff" stroke-width="4" fill="none"/>`)}
   ${boat}${beacon}
   <g class="clouds">${repeat(4,i=>`<path d="M${234+i*160} ${65+i*39%88}q20-10 34 8q18-17 37-6" fill="none" stroke="#4074a1" stroke-width="5" stroke-linecap="round"/>`)}</g>`,
   palmBeach()+sides(()=>shell(104,535,.78,'#ff968b')+shell(276,567,.45,'#c384ec')+
    repeat(26,i=>`<ellipse cx="${19+i*67%365}" cy="${485+i*23%107}" rx="${2+i%4}" ry="2.4" fill="#e29456"/>`)+
    group(191,536,.7,`<path d="M0-62L15-20L61-18L23 10L37 53L0 27L-37 53L-23 10L-61-18L-15-20Z" fill="#ff7952" stroke="#fff1bc" stroke-width="5" stroke-linejoin="round"/>`)))
 }
 function palmBeach(){
  return `<path d="M0 354Q69 286 166 171" stroke="#b5714b" stroke-width="30" fill="none"/>
   ${repeat(7,i=>`<path transform="translate(160 178) rotate(${i*49})" d="M0 0Q-57-116-172-49Q-111-54-93-28L-67-28L-81-39Z" fill="${i%2?'#27a878':'#70d957'}"/>`)}
   ${use('shrub',18,357,1.2)}${use('rock',1112,291,1.43)}${use('rock',1164,300,1)}`
 }
 function butterflies(){
  const trellis=`<path d="M405 294V214A195 171 0 0 1 795 214V294" stroke="#fffbe4" stroke-width="36" fill="none"/>
   <path d="M405 294V214A195 171 0 0 1 795 214V294" stroke="#4ab278" stroke-width="19" fill="none"/>
   ${repeat(23,i=>{
    const a=i/22*Math.PI
    return group(600-198*Math.cos(a),217-168*Math.sin(a),1,`<path d="M0 0q-10-41 27-44Q35-12 0 0" fill="#6acf66"/>
     <circle r="21" fill="${i%2?'#ff74ad':'#ae68ed'}"/><path d="M-14 3a14 14 0 1 1 21 9Q-7 19-4 0Q-1-8 7 0" fill="none" stroke="#ffe0ec" stroke-width="5"/>`)
   })}
   ${repeat(15,i=>use('shrub',i*86,271,.56+i%3*.41))}`
  return setting('motyli',trellis,
   sides(i=>use('crown',13,86,1.62)+use('crown',157,-24,1.34)+
    use('shrub',68,303,1.4)+use('shrub',13,586,1.91)+
    flowers(48,236,10,['#ffd03e','#fff','#ff88a8','#bd8bff'])+
    flowers(5,505,15,['#ff79a9','#ffc139','#fcf8ff','#b580ff'])+
    flowers(41,570,13,['#fff','#ffc0e8'])+
    butterfly(262,149,1.57,i?'#6bd4ff':'#ffb438')+
    butterfly(192,522,.88,i?'#ff84ae':'#9d89ff'))+butterfly(633,554,.75,'#ff9068'))
 }
 const painters={louka:meadow,les:forest,jezero:pond,snih:winter,zamek:castle,noc:moonGarden,dzungle:jungle,sad:orchard,more:coast,motyli:butterflies}
 return (level,id)=>{
  const scene=$('scenery')
  const fallback=['louka','les','jezero','snih','zamek','noc','dzungle'][level]
  const key=Object.hasOwn(painters,id)?id:fallback
  scene.dataset.scene=key
  scene.innerHTML=defs+painters[key]()
 }
})()
