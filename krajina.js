function renderScenery(level,id){
 if(id==='louka'){
  $('scenery').innerHTML=meadow()
  return
 }
 const [sky,haze,far,grass,leaf,water]=[
 ['#55caff','#fff9cd','#75cdb7','#a1e54b','#3ebb60','#23c5ed'],
 ['#6cdbd6','#fff89a','#37ad92','#99d840','#179768','#299abe'],
 ['#5dd4ff','#fff3d4','#7ed5b9','#88db66','#ff90b7','#27cce1'],
 ['#808af2','#ffd2ed','#969ad9','#ecfcff','#5bbfc1','#74bafa'],
 ['#815cd5','#ffbd97','#b171c1','#ffa5de','#ae62e0','#7952ca'],
 ['#22144d','#9952d4','#644bb7','#d7afff','#8159e9','#4f40ac'],['#4acebe','#fff499','#119880','#9cdb39','#168d49','#48e8fe']
 ][level]
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const group=(x,y,k,body)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>'
 const block=(x,y,w,h,c)=>group(x,y,1,`
 <rect width="${w}" height="${h}" rx="5" fill="${c}"/>
 <rect width="${w}" height="${h}" rx="5" fill="url(#polish)"/>
 <path d="M4 3H${w-4}" stroke="#fff" opacity=".45" stroke-width="4"/>
 ${repeat(Math.floor(w/32),i=>group(16+i*32,0,1,`<rect y="-8" x="-10" width="20" height="9" fill="${c}"/><ellipse cy="-8" rx="10" ry="4" fill="${c}"/><ellipse cy="-8" rx="10" ry="4" fill="white" opacity=".34"/>`))}`)
 const tree=(x,y,k)=>group(x,y,k,`<ellipse rx="64" ry="12" fill="#45277235"/>`+block(-16,-65,32,63,'#be7145')+repeat(3,j=>block(-80+j*16,-112-j*55,160-j*32,62,level===3&&j===2?'#fff':leaf))+block(-32,-257,64,40,grass))
 const castle=group(0,0,1,block(-96,-126,192,132,'#ffb8d7')+[-94,0,94].map(x=>group(x,x?0:-54,1,block(-32,-162,64,165,'#fff0d9')+repeat(4,j=>block(-48+j*12,-184-19*j,96-24*j,23,'#9755ec'))+'<rect x="-10" y="-132" width="20" height="38" rx="10" fill="#7843ac"/><path d="M0-246v-47l42 12-42 14" stroke="#ad5265" fill="#ff527e"/>')).join('')+'<path d="M-25 4V-40a25 25 0 0 1 50 0V4" fill="#8750be"/>')
 const flower=(x,y,k)=>group(x,y,k,`<path d="M0 26V0M0 23l-16-9M0 18l16-10" stroke="#239763" stroke-width="8"/>${repeat(5,i=>`<circle transform="rotate(${i*72})" cy="-11" r="9" fill="${x%2?'#ff5096':'#fff'}"/>`)}<circle r="8" fill="#ffbf19"/>`)
 const island=(x,y,w)=>group(x,y,1,block(0,0,w,300,far)+block(0,-14,w,43,grass)+`<rect y="25" width="${w}" height="280" fill="${grass}"/><rect y="20" width="${w}" height="260" fill="url(#studs)"/>`)
 const night=level===4||level===5
 $('scenery').innerHTML=`
 <defs><linearGradient id="polish" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".18"/><stop offset=".8" stop-color="#322263" stop-opacity=".12"/><stop offset="1" stop-color="#38195a" stop-opacity=".33"/></linearGradient>
 <linearGradient id="dawn" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".62" stop-color="${haze}"/></linearGradient>
 <linearGradient id="brook" x2="0" y2="1"><stop stop-color="${water}"/><stop offset="1" stop-color="${far}"/></linearGradient></defs>
 <rect width="1200" height="590" fill="url(#dawn)"/>
 <circle cx="828" cy="93" r="66" fill="#fff8b6" opacity=".24"/><circle cx="828" cy="93" r="48" fill="#fff6ae"/>
 ${night?'<circle cx="847" cy="77" r="44" fill="'+sky+'"/>':colors.map((c,i)=>`<path d="M${187+i*14} 304a${290-i*14} ${259-i*14} 0 0 1 ${580-i*28} 0" fill="none" stroke="${c}" stroke-width="15" opacity=".63"/>`).join('')}
 ${repeat(24,i=>group(i*139%1200,20+i*i*41%228,.22+i%4*.14,'<use href="#shine"/>'))}
 ${[[28,145],[290,105],[598,165],[1060,85]].map(([x,y])=>group(x,y,1.14,'<use href="#cloud" opacity=".83"/>')).join('')}
 ${repeat(13,i=>group(i*100,310,1,repeat(3+i*7%5,j=>`<rect x="${j*7-70}" y="${-j*31}" width="${165-j*14}" height="34" rx="6" fill="${far}" opacity=".71"/>`)))}
 <rect y="305" width="1200" height="300" fill="url(#brook)"/>
 ${repeat(35,i=>`<path d="M${i*143%1180} ${318+i*57%270}h${24+i%6*10}" stroke="white" opacity=".43" stroke-width="5" stroke-linecap="round"/>`)}
 ${level===5?'<use href="#cloud" x="540" y="540"/>':''}
 ${island(-15,323,[521,473,451,410,364,385,385][level])}
 ${island([766,778,776,806,874,824,833][level],[314,300,317,284,281,320,321][level],460)}
 ${level===4?island(570,396,88):''}
 ${level===3?config().slots.map(([x,y])=>block(x,y+30,config().width,340,'#bbdeff')).join(''):''}
 ${level===2?repeat(5,i=>group(470+i*70,476+i%2*47,1,'<ellipse rx="42" ry="14" fill="#47ba84"/>'+flower(1,-12,.72))):''}
 ${level===1?repeat(10,i=>tree(i*127,309,.6+i%3*.23)):level===3||level>=5?'':group(1008,290,level===4?.82:.8,castle)}
 ${level===6?`
 <path d="M383 303H826V590H383Z" fill="#13cbe1"/>
 ${repeat(15,i=>`<path d="M${395+30*i} 305v${70+(i*61)%208}" stroke="white" opacity=".45" stroke-width="9" stroke-linecap="round"/>`)}
 ${repeat(16,i=>`<circle cx="${380+i*30}" cy="${580-i%3*8}" r="22" fill="#dbffff"/>`)}
 ${[130,329,873,1082].map((x,i)=>group(x,301,.85+i%2*.15,repeat(6,j=>block(-22,-45-j*39,48,44,'#985533'))+repeat(7,j=>`<path transform="translate(0 -239) rotate(${j*51})" d="M0 0Q52-57 122 22Q57 33 0 0" fill="${j%2?'#086849':'#42bc4c'}"/>`)+'<text font-size="46" y="-180">🥥</text>')).join('')}
 ${repeat(11,i=>`<path d="M${i*120} -5q60 ${112+i%3*50} 120 0" fill="none" stroke="#146835" stroke-width="10"/><ellipse cx="${i*120+60}" cy="${55+i%3*25}" rx="14" ry="25" fill="#52bc45"/>`)}
 ` : ''}
 ${tree(36,360,1.13)+tree(134,330,.68)+tree(404,318,.53)+tree(1153,344,1.04)+tree(857,313,.55)}
 ${repeat(13,i=>flower(i*31,526+i*19%61,.55+i%3*.34)+flower(1199-i*24,515+i*31%75,.6+i%4*.25))}
 ${[20,1100].map(x=>block(x,545,96,55,leaf)).join('')}
 `
}

// Zkušební louka. Polohu mostu, truhly a Hvězdičky určuje banks[0].
function meadow(){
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
 const palace=group(984,273,.91,`
  ${tower(0,-35,.98)}
  <path d="M-77-68V-94H-52V-79H-26V-94H-11V-79H11V-94H26V-79H52V-94H77V0H-77Z" fill="url(#tower)"/>
  ${tower(-74,0,.81)}${tower(74,0,.77)}
  <path d="M-25 0V-30A25 25 0 0 1 25-30V0" fill="#995398" stroke="#ffedb9" stroke-width="7"/>
  <path d="M0 0V-52" stroke="#613d8a" stroke-width="3"/>
  <path d="M0-59C-27-74-8-87 0-77C8-87 27-74 0-59Z" fill="#ff5789"/>
  ${use('shrub',-121,5,.64)}${use('shrub',115,6,.49)}`)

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
 const butterfly=group(909,534,1,`<g class="butterfly">
   <g class="wings" stroke="#833ca0" stroke-width="2.5">
    ${[1,-1].map(s=>`<g transform="scale(${s} 1)">
     <path d="M0 0C-34-47-41-6-21 1C-44 14-13 30 0 6Z" fill="#ff8bc1"/>
     <ellipse cx="-18" cy="-9" rx="6" ry="5" fill="#fff5a2" stroke="none"/>
     <circle cx="-17" cy="10" r="4" fill="#ab53db" stroke="none"/>
    </g>`).join('')}
   </g>
   <path d="M-7-15L0-6L7-15M0-6V10" fill="none" stroke="#553669" stroke-linecap="round" stroke-width="4"/>
  </g>`)
 return defs+sky+palace+river+banks+near+butterfly
}
