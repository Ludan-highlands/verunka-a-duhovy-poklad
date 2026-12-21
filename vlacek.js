// Souřadnice používají stejnou scénu 1200 × 590 jako mosty.
// Mezi slovy necháme delší spřáhlo, každý vagónek nese právě jednu slabiku.
function prepareTrain(l){
 const gap=l.split>0?58:0
 l.width=Math.min(236,(1130-245-gap)/l.count)
 l.engineX=(1200-l.count*l.width-gap-245)/2
 l.slots=l.letters.map((_,i)=>[l.engineX+245+i*l.width+(i>=l.split?gap:0),344])
}
function drawTrain(l){
 $('rails').innerHTML=`
 <defs>
  <pattern id="sleepers" width="72" height="50" patternUnits="userSpaceOnUse">
   <path d="M12 0H51L43 50H3Z" fill="#703b4c"/><path d="M14 3H47L41 40H7Z" fill="#d28758"/>
   <path d="M13 33H39" stroke="#f9b271" stroke-width="4"/>
  </pattern>
  <linearGradient id="boiler" x2="0" y2="1">
   <stop stop-color="#9dfaff"/><stop offset=".38" stop-color="#30cfe6"/><stop offset="1" stop-color="#1786bb"/>
  </linearGradient>
  <g id="trainWheel" stroke-linecap="round">
   <circle r="26" fill="#43305c"/><circle r="20" fill="#8250bf" stroke="#ffe0a6" stroke-width="3"/>
   <path d="M0 -16V16M-14 -8L14 8M-14 8L14 -8" stroke="#ddafff" stroke-width="5"/>
   <circle r="8" fill="#ffb521" stroke="#ffe8a6" stroke-width="3"/>
  </g>
 </defs>
 <rect y="497" width="1200" height="45" fill="#443153" opacity=".22"/>
 <rect y="500" width="1200" height="46" fill="url(#sleepers)"/>
 <path d="M0 500H1200M0 528H1200" stroke="#443153" stroke-width="15"/>
 <path d="M0 495H1200M0 523H1200" stroke="#e1e9fa" stroke-width="6"/>`
 $('bridge').innerHTML=`
 <g transform="translate(${l.engineX} 344)" stroke="#4a286c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M50 104H${245+l.count*l.width-36+(l.split>0?58:0)}" stroke-width="14"/>
  <g fill="#fff" opacity=".87" stroke="none">
   <circle cx="65" cy="-69" r="13"/><circle cx="87" cy="-95" r="18"/><circle cx="118" cy="-98" r="11"/>
  </g>
  <path d="M50 7L42 -38H84L77 7" fill="#8151c9"/>
  <rect x="34" y="-49" width="58" height="19" rx="8" fill="#ffbd37"/>
  <rect x="25" width="141" height="88" rx="32" fill="url(#boiler)"/>
  <path d="M50 7V77M115 3V81" stroke="#174c91" stroke-width="11"/>
  <path d="M50 7V77M115 3V81" stroke="#ffd650" stroke-width="6"/>
  <circle cx="27" cy="39" r="18" fill="#ffb51c"/><circle cx="25" cy="36" r="10" fill="#fff5a2" stroke="none"/>
  <rect x="133" y="-69" width="96" height="157" rx="12" fill="#fd5d8a"/>
  <rect x="143" y="-57" width="76" height="85" rx="18" fill="#49396f"/>
  <use href="#driver" transform="translate(200 25) scale(-.61 .61)" stroke="#a57dc7" stroke-width="3.3"/>
  <path d="M119 -66Q110 -91 176 -95Q242 -95 241 -66Z" fill="#aa68f6"/>
  <path d="M142 -81Q167 -90 194 -87" stroke="#eed8ff" fill="none"/>
  <path d="M183 34L191 48L208 51L196 64L199 79L183 72L166 79L169 64L157 51L174 48Z" fill="#ffea64" stroke="#c93866" stroke-width="3"/>
  <path d="M23 90L0 127H48L70 90" fill="#ff6c5e"/>
  <rect x="15" y="82" width="219" height="20" rx="9" fill="#ffb324"/>
  <use href="#trainWheel" x="68" y="123"/><use href="#trainWheel" x="129" y="123"/><use href="#trainWheel" x="190" y="123"/>
  <path d="M68 123H190" stroke="#ffca65" stroke-width="9"/>
 </g>`
}
function drawCarriage(i,filled){
 const slot=$('slot'+i),w=config().width-16,mid=w/2
 if(filled)slot.dataset.part=i
 slot.classList.toggle('next-car',!filled&&i===nextBrick())
 slot.innerHTML=`
 <rect y="12" width="${w}" height="99" rx="19" fill="#523479"/>
 <rect y="4" width="${w}" height="94" rx="17" fill="#fffcf1" stroke="#51357e" stroke-width="5"/>
 <path d="M10 3H${w-10}" stroke="#432467" stroke-width="24" stroke-linecap="round"/>
 <path d="M10 2H${w-10}" stroke="${filled?'var(--edge)':'#ffb83d'}" stroke-width="15" stroke-linecap="round"/>
 <use href="#trainWheel" x="35" y="123"/><use href="#trainWheel" x="${w-35}" y="123"/>
 <text x="${mid}" y="75" text-anchor="middle" font-weight="900" font-size="54" fill="#947fac" class="${filled?'glyph':''}">${filled?letter(i):i+1}</text>`
}

// Jedna hlasová stopa pro celé čtení. Volba jiné slabiky nebo kola přeruší řadu.
function trainReader(ready){
 const kiki=$('kiki')
 kiki.lastChild.textContent=ready?(sound?'Přečíst':'Ukázat'):'Poradit'
 kiki.setAttribute('aria-label',ready?(sound?'Přečíst po slabikách':'Označit další slabiku'):'Papoušek Kiki poradí')
}
function readTrain(i){
 if(!railway||stage!==2||i>=config().count)return
 selectSyllable(i)
 say('slabika-'+letter(i))
 if(i+1<config().count)voice.onended=()=>readTrain(i+1)
}

function departTrain(){
 const distance=1210
 const timing={duration:2200,fill:'forwards',easing:'ease-in'}
 // Při jednom otočení ujede vláček obvod kola o poloměru 26.
 for(const wheel of $('bridge').querySelectorAll('use[href="#trainWheel"]')){
  wheel.animate([{transform:'rotate(0rad)'},{transform:`rotate(-${distance/26}rad)`}],timing)
 }
 return $('bridge').animate([{transform:'translateX(0)'},{transform:`translateX(-${distance}px)`}],timing)
}
