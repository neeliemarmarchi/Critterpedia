// Map discoveries earn a stamp when the explorer chooses to collect it.
// Each place is one example of where the species lives in the wild.
const regions = [
  {
    name:'North America', x:147, y:121,
    picks:[
      {id:'arctic',group:'Land',name:'Arctic fox',place:'Alaska’s tundra',
        fact:'Snow boots grow right on this fox! Thick fur covers its paws in winter.',
        source:['Alaska Department of Fish and Game','https://www.adfg.alaska.gov/index.cfm?adfg=arcticfox.printerfriendly']},
      {id:'bison',group:'Land',name:'American bison',place:'The Great Plains',
        fact:'A bison can jump six feet high. That’s about as tall as a grown-up!',
        source:['National Park Service','https://www.nps.gov/subjects/bison/about.htm']}
    ]
  },
  {
    name:'South America', x:226, y:281,
    picks:[
      {id:'capy',group:'Freshwater',name:'Capybara',place:'Riverbanks',
        fact:'The world’s biggest rodent can hide underwater for up to five minutes!',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/capybara']},
      {id:'jaguar',group:'Land',name:'Jaguar',place:'Rainforests',
        fact:'Look closely at this cat’s coat. A jaguar can have spots inside its spots!',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/jaguar']}
    ]
  },
  {
    name:'Europe', x:373, y:111,
    picks:[
      {id:'puffin',group:'Ocean',name:'Atlantic puffin',place:'Iceland’s coast',
        fact:'This little bird can dive about 200 feet underwater to find food!',
        source:['National Audubon Society','https://www.audubon.org/field-guide/bird/atlantic-puffin']},
      {id:'hedgehog',group:'Land',name:'European hedgehog',place:'British gardens',
        fact:'A scared hedgehog curls into a prickly ball to hide its soft belly.',
        source:['The Wildlife Trusts','https://www.wildlifetrusts.org/wildlife-explorer/mammals/european-hedgehog']}
    ]
  },
  {
    name:'Africa', x:381, y:229,
    picks:[
      {id:'fennec',group:'Land',name:'Fennec fox',place:'Sahara Desert',
        fact:'Those huge ears cool the fox and help it hear prey under the sand!',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/fennec-fox']},
      {id:'giraffe',group:'Land',name:'Giraffe',place:'Savannas',
        fact:'A giraffe’s long neck has just seven bones. You have seven too!',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/giraffe']}
    ]
  },
  {
    name:'Asia', x:539, y:124,
    picks:[
      {id:'ranger',group:'Land',name:'Red panda',place:'Mountain forests of Nepal',
        fact:'A red panda uses its fluffy tail to balance as it climbs through trees.',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/red-panda']},
      {id:'snow',group:'Land',name:'Snow leopard',place:'Central Asian mountains',
        fact:'This cat wraps its thick tail around itself like a warm blanket!',
        source:['San Diego Zoo','https://animals.sandiegozoo.org/animals/snow-leopard']}
    ]
  },
  {
    name:'Oceania', x:605, y:314,
    picks:[
      {id:'platypus',group:'Freshwater',name:'Platypus',place:'Eastern Australia',
        fact:'A platypus has fur and a bill. It’s a mammal that lays eggs!',
        source:['Australian Museum','https://australian.museum/learn/animals/mammals/platypus/']},
      {id:'wombat',group:'Land',name:'Bare-nosed wombat',place:'Southeastern Australia',
        fact:'Wombats poop cubes! They leave them on logs as messages.',
        source:['University of Tasmania','https://www.utas.edu.au/about/news-and-stories/articles/2021/scientists-get-to-the-bottom-of-wombat-cubed-poo-mystery2']}
    ]
  },
  {
    name:'Antarctica', x:364, y:417,
    picks:[
      {id:'emperor',group:'Ocean',name:'Emperor penguin',place:'Sea ice',
        fact:'Dad keeps the egg warm on his feet under a fold of skin.',
        source:['Australian Antarctic Program','https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/finding-emperor-penguin-colonies/']},
      {id:'weddell',group:'Ocean',name:'Weddell seal',place:'Icy coasts',
        fact:'This seal uses its teeth to keep a breathing hole open in the ice.',
        source:['Australian Antarctic Program','https://www.antarctica.gov.au/about-antarctica/animals/seals/weddell-seal/']}
    ]
  }
]
const mapAnimals = regions.flatMap(area=>area.picks.map((pick,i)=>({...pick,region:area.name,firstInRegion:i===0})))
const mapAnimal = id=>mapAnimals.find(a=>a.id===id)


// Original illustrated coastlines for the 720 × 470 map. Shared borders are
// deliberately simplified so small islands aren't required tap targets.
const coastlines = [
  // North America, including Greenland
  'M24 90 L37 79 27 66 51 54 77 62 98 54 123 65 149 56 164 66 182 64 174 80 155 84 158 98 174 111 185 95 202 91 218 104 232 117 218 127 230 134 205 139 188 156 189 174 178 162 157 167 152 188 169 192 183 186 183 196 208 212 203 221 180 210 170 202 146 198 127 176 122 182 110 158 100 147 95 120 78 95 62 81 44 86 33 99 16 103 41 88 Z M124 43L139 34 162 44 144 54Z M168 38L189 30 208 46 202 60 176 54Z M183 69L198 61 217 83 204 86Z M208 39L233 22 272 17 301 30 293 48 269 61 260 82 245 91 234 73 235 52Z M190 181L207 184 212 190 198 188Z M219 190L233 191 226 196Z',
  // South America
  'M202 218L216 207 245 215 256 223 259 236 289 250 281 275 264 287 259 304 245 320 230 335 218 359 226 376 211 371 204 350 205 319 201 291 184 274 176 251 190 233Z M220 382L232 378 234 385Z',
  // Europe
  'M334 132L344 122 353 111 373 105 373 92 356 97 354 84 376 55 393 50 401 59 395 73 408 67 417 55 437 62 431 92 437 112 423 129 408 128 400 148 389 153 381 141 375 148 383 159 373 156 361 141 353 145 348 161 327 161 325 145 339 145Z M332 91L337 104 344 115 325 118 328 106 324 98Z M316 109L322 114 312 120Z M303 74L319 70 323 77 305 81Z',
  // Africa
  'M329 176L351 164 372 168 383 176 405 176 414 199 432 218 450 213 441 232 423 250 423 270 411 280 415 294 397 317 377 321 367 298 361 274 364 256 355 243 333 246 314 233 305 211 313 195Z M437 272L446 265 444 286 434 299 429 290Z',
  // Asia
  'M437 62L463 49 476 61 507 45 516 31 531 43 549 39 566 54 590 43 615 57 630 50 677 60 699 77 677 80 667 96 651 88 638 117 629 122 632 99 612 105 591 120 602 138 590 158 576 147 582 169 566 190 548 193 556 211 549 226 536 202 527 200 539 233 524 223 505 186 493 193 477 223 470 215 458 178 440 170 432 177 452 188 430 202 413 180 402 163 389 160 389 153 400 148 408 128 423 129 437 112 431 92Z M608 146L621 125 620 147 605 161 597 160Z M568 201L577 214 574 225 566 215Z M508 229L530 243 546 261 529 254Z M541 234L563 224 568 246 550 246Z M553 259L580 261 587 267 557 266Z M576 239L588 231 584 249 575 253Z',
  // Australia and surrounding islands
  'M544 309L568 296 582 278 604 276 611 286 622 263 628 289 648 309 637 337 624 347 605 343 596 332 570 338 545 342 548 326Z M616 354L629 352 622 365Z M595 240L612 242 631 255 643 270 626 266 613 255 603 260Z M674 329L686 345 672 355Z M667 353L661 370 646 375Z M656 272L663 277 655 277Z',
  // Antarctica
  'M95 448L132 432 170 433 207 418 236 423 242 392 257 406 262 424 279 416 297 420 324 404 348 399 382 393 401 402 433 396 464 408 494 406 508 422 528 434 555 427 610 448 548 456 486 454 449 463 385 455 364 461 289 455 253 460 225 448 175 453 150 447Z'
]
function worldArt(){
  return `<svg class="oceans" aria-hidden="true" viewBox="0 0 720 470" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <pattern id="ripples" width="158" height="86" patternUnits="userSpaceOnUse">
        <path d="M14 26q7 7 14 0q7 7 14 0m57 43q5 5 10 0q5 5 10 0" stroke="#50b6bd" opacity=".48" stroke-width="3"/>
      </pattern>
      <g id="pines">
        <path stroke="#396e52" stroke-width="4" d="M0 1v24m14-16v17"/>
        <path fill="#228565" d="M-9 18L0 -2 9 18Z"/><path fill="#469650" d="M6 21L14 4 22 21Z"/>
      </g>
      <g id="peaks">
        <path fill="#408c78" d="M0 26L18 0 35 26Z"/><path fill="#619d75" d="M22 26L35 8 47 26Z"/>
        <path fill="#fff" d="M10 12L18 0 26 12 20 9 17 14 15 10ZM30 15L35 8 40 15Z"/>
      </g>
    </defs>
    <path fill="url(#ripples)" d="M0 0H720V470H0Z"/>
    <g fill="none" stroke="white" opacity=".53" stroke-width="2.2" stroke-dasharray="7 9">
      <path d="M0 238H720M0 124Q360 166 720 124M0 352Q360 310 720 352"/>
    </g>
    ${coastlines.map((d,i)=>`<path class="land" data-region="${i}" d="${d}"/>`).join('')}
    <g pointer-events="none">
      <use href="#pines" x="87" y="75"/><use href="#peaks" x="121" y="148"/>
      <use href="#pines" x="212" y="220"/><use href="#peaks" x="201" y="307" transform="translate(44 65) scale(.8)"/>
      <use href="#pines" x="384" y="65"/><use href="#pines" x="379" y="264"/>
      <use href="#peaks" x="473" y="146"/><use href="#pines" x="573" y="66"/>
      <path d="M326 199q15-18 29 0m-11 0q15-25 33 0" stroke="#aa7018" stroke-width="3"/>
      <g transform="translate(66 343)">
        <circle r="32" fill="#fcfff4" stroke="#408588" stroke-width="3"/>
        <path d="M0-26L7-6 25 0 6 6 0 26-6 6-25 0-7-6Z" fill="#80ced4"/>
        <path d="M0-30L8 0H-8Z" fill="#e86e35"/><path d="M0 30L8 0H-8Z" fill="#17605a"/>
        <circle r="4" fill="#fff"/><text y="-39" fill="#1b6663" font-family="Fredoka,sans-serif" text-anchor="middle" font-weight="600" font-size="23">N</text>
      </g>
      <path d="M470 315q-27 56 19 55t5-24q-30 4-20 31 7 18 53 11" stroke="#338591" stroke-width="3" stroke-dasharray="5 9"/>
      <path d="M519 376l39 8-33 17 6-14Z" fill="white" stroke="#338591" stroke-width="3"/><path d="M531 387l27-3" stroke="#338591" stroke-width="2"/>
    </g>
  </svg>`
}

function mapUnlocked(){
  return animalCount()>=tiers[2].at
}
function currentPick(){
  const last=mapAnimal(state.mapId)
  return unlocked(last)?last:mapAnimal('fennec')
}
function mapInvite(){
  if(!mapUnlocked())return ''
  return `<a href="#map" class="mapInvite">${icon('Globe2',36)}<span><strong>World map</strong>Find your next animal</span>${icon('ArrowRight')}</a>`
}
function mapView(){
  return `<section class="atlas">
    <h1>World map</h1>
    <p>Tap a place to meet a new animal.</p>
    <div class="mapAndPick">
      <div class="world" role="group" aria-label="Choose a region">
        ${worldArt()}
        ${regions.map((r,i)=>`<button data-act="region" data-id="${i}" aria-controls="discovery" style="left:${r.x/720*100}%;top:${r.y/470*100}%"><span>${r.name}</span></button>`).join('')}
      </div>
      <div id="discovery" aria-live="polite" aria-atomic="true"></div>
    </div>
  </section>`
}
function showPick(pick){
  stopReading()
  const buttons = document.querySelectorAll('.world button')
  const land = document.querySelectorAll('.land')
  regions.forEach((r,i)=>{
    land[i].classList.toggle('chosen',r.name===pick.region)
    buttons[i].setAttribute('aria-pressed',String(r.name===pick.region))
  })
  // Keep the controls in place when switching animals, including keyboard focus.
  const restoreFocus=$('#discovery').contains(document.activeElement)
  const hasAnother=mapAnimals.some(a=>a.region===pick.region&&a!==pick&&unlocked(a))
  $('#discovery').innerHTML=`<div class="pickImage">
      ${photoImage(pick.id)}${heart(pick)}${zoomButton(pick.id)}
    </div>
    <div class="pickText">
      <div>
        <h2>${pick.name}</h2>
        <p class="pickPlace">${icon('MapPin',16)} ${pick.region} · ${pick.place}</p>
        <p>${pick.fact}</p>
      </div>
      ${stamped(pick)?`<div class="pickCollected">${icon('CheckCircle2',20)} Stamp collected · ${animalCount()} of ${catalog.length}</div>`:
        `<button class="btn gold" data-act="collectPick">${icon('Medal',20)} Collect stamp</button>`}
      ${hasAnother?`<button class="${stamped(pick)?'btn gold':'link'}" data-act="another">${icon('RefreshCw',19)} Another animal</button>`:
        stamped(pick)?`<button class="btn gold" data-act="another">Next region ${icon('ArrowRight',19)}</button>`:''}
    </div>`
  if(restoreFocus)$('.pickText button').focus({preventScroll:true})
}
function collectPick(){
  const pick=currentPick()
  if(!unlocked(pick)||stamped(pick))return
  state.stamps.push(pick.id)
  save()
  showPick(pick)
  const count=animalCount()
  if(count===tiers[3].at)announce('Tier 3 unlocked! Meet a second animal in every region.',3600)
  if(count===catalog.length)announce('You collected every animal stamp!',3600)
}
function choosePick(area){
  const current=currentPick()
  let choices=mapAnimals.filter(a=>a.region===(area?.name||current.region)&&unlocked(a))
  if(!area&&choices.length===1){
    const others=mapAnimals.filter(a=>a.region!==current.region&&unlocked(a))
    choices=others.filter(a=>!stamped(a))
    if(!choices.length)choices=others
  }
  const pick=choices[(choices.indexOf(current)+1)%choices.length]
  state.mapId=pick.id
  save()
  history.replaceState(history.state,'','#map/'+pick.id)
  showPick(pick)
  // Keep the map within reach on short screens while bringing the result into view.
  const result=$('#discovery')
  if(result.getBoundingClientRect().top>window.innerHeight*.58){
    result.scrollIntoView({block:'nearest'})
  }
}
function mapCredits(){
  return `<h3>World map</h3>
    <p>Collect all ten mission stamps to unlock the map. Read a discovery and tap Collect stamp to count that animal once. At 15 animals a second pick opens in each region. The map shows one region for each species, even if it lives in several places.</p>
    <ul>${mapAnimals.map(a=>`<li>${a.name} · <a href="${a.source[1]}" target="_blank" rel="noopener noreferrer">${a.source[0]}</a></li>`).join('')}</ul>`
}
