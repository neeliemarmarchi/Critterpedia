'use strict'
const $ = (selector, root = document) => root.querySelector(selector)
const main = $('#main')
const popup = $('#popup')
const byId = id => catalog.find(a => a.id === id)
const icon = (name, size = 22) => `<svg class="icon i-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`
const closeButton = '<button class="circle close" data-act="close" aria-label="Close">'+icon('X')+'</button>'
const storageKey = 'creature-protocol-v1'
// A calendar day in local time, so a clock change won't swap missions early.
function day(){
  const now = new Date()
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}
const preferences = [
  {key:'bigText', label:'Bigger text', hint:'Make words easier to read.', glyph:'Type'},
  {key:'colorblind', label:'Colorblind colors', hint:'Use blue, orange and extra symbols.', glyph:'Palette'},
  {key:'effects', label:'Sound effects', hint:'Play button pops, quest sounds and badge chimes.', glyph:'Volume2'},
  {key:'calm', label:'Minimal distractions', hint:'Stop animations and play videos only when you tap.', glyph:'PauseCircle'}
]
const state = { first:day(), readingGrade:defaultGrade, saved:[], stories:[], stamps:[], questionStars:[], steps:{}, weeks:{}, quests:{}, questIntro:false, focus:null, mapId:null, avatar:'ranger', auto:false, effects:true, bigText:false, colorblind:false, calm:false }
let permanent = true
try { Object.assign(state, JSON.parse(localStorage.getItem(storageKey))) } catch { permanent = false }
if(!readingGrades.includes(state.readingGrade)) state.readingGrade=defaultGrade
function save(){
  try { localStorage.setItem(storageKey, JSON.stringify(state)) } catch { permanent = false }
}
function applyPreferences(){
  for (const {key} of preferences) document.documentElement.classList.toggle(key,state[key])
  if (state.calm) $('video',main)?.pause()
}
// All progress comes from distinct animal stamps, including those from older versions.
// Each region has a first discovery at 10 and another at 15.
const tiers = [
  {at:0, label:'Rookie', title:'Rookie Explorer', list:animals.slice(0,5)},
  {at:5, label:'Junior', title:'Junior Explorer', list:animals.slice(5)},
  {at:10, label:'Senior', title:'Senior Explorer', list:mapAnimals.filter(a=>a.firstInRegion)},
  {at:15, label:'Grand', title:'Grand Master', list:mapAnimals.filter(a=>!a.firstInRegion)}
]
const catalog=tiers.flatMap(t=>t.list)
const unlockAt=new Map(tiers.flatMap(t=>t.list.map(a=>[a.id,t.at])))
const animalCount=()=>catalog.filter(stamped).length
const unlocked=a=>!!a && (stamped(a)||animalCount()>=unlockAt.get(a.id))
const tierName=i=>i?'Tier '+i:'Starter'
const currentTier=n=>tiers.findLastIndex(t=>n>=t.at)
function explainLock(id){
  const text=`Unlocks at ${unlockAt.get(id)} stamps.`
  announce(text,3800)
  if(state.auto){stopReading();speak(text)}
}
applyPreferences()
save()
$('#settings').innerHTML=icon('Settings',23)
let today, tomorrow, current, page, step, query = '', filter = 'All', toastTimer
function refreshDay(){
  const index = Math.max(0, day()-state.first)
  const available = catalog.filter(unlocked)
  today = available[index % available.length]
  tomorrow = available[(index+1) % available.length]
}
refreshDay()
function announce(message,duration=2500){
  clearTimeout(toastTimer)
  $('#message').textContent = message
  toastTimer = setTimeout(()=>$('#message').textContent='',duration)
}
function picture(animal,alt=false){
  const id=animal?.id||'ranger'
  return photoImage(id,alt)
}
function photoImage(id,alt=true){
  const photo=photos[id]
  const position=photo.position||{fox:'82% 50%',ranger:'28% 50%',otter:'24% 50%',lion:'72% 0%',shark:'38% 50%',shrimp:'66% 43%',cobra:'48% 22%',squid:'42% 50%',cheetah:'58% 50%',octopus:'56% 45%'}[id]||'50% 50%'
  return `<img class="art photo-${id}" src="assets/photos/${id}.webp" style="object-position:${position}" alt="${alt?photo.alt:''}">`
}
function album(id){
  return Object.keys(photos).filter(key=>key===id||key.startsWith(id))
}
function zoomButton(id,first=id){
  return `<button class="zoom" aria-label="Open photos" data-act="photos" data-id="${id}" data-first="${first}">${icon('Search',17)} Photos</button>`
}
function showPhoto(id,n=0){
  const keys=album(id)
  const key=keys[n]
  const p=photos[key]
  modal(`<div class="viewerFrame"><img src="assets/photos/${key}.webp" alt="${p.alt}"></div>
    <div class="dialogPad"><h2 id="dialogTitle">${byId(id)?.name||mapAnimal(id)?.name||rescues.find(a=>a.photo===id)?.species||'Red panda'}</h2>
    <p>${p.alt}</p>
    <small>${p.author} · ${p.license}</small>
    <div class="photoNav"><button class="circle" data-act="magnify" aria-label="Zoom photo" aria-pressed="false">${icon('Search')}</button>
      ${keys.length>1?`<button class="circle" data-act="photos" data-id="${id}" data-n="${(n+keys.length-1)%keys.length}" aria-label="Previous photo">${icon('ChevronLeft')}</button>
      <span>${n+1} of ${keys.length}</span>
      <button class="circle" data-act="photos" data-id="${id}" data-n="${(n+1)%keys.length}" aria-label="Next photo">${icon('ChevronRight')}</button>`:''}
    </div></div>`,'viewer')
}
function rescueShelf(){
  return `<section class="rescueShelf">
    <div class="sectionTitle"><h2>${icon('Heart',30)} Rescue stories</h2><button class="link storyToggle" data-act="toggleStories" aria-expanded="false">View all ${icon('ChevronDown',18)}</button></div>
    <div class="stories">${rescues.map(r=>`<a href="#story/${r.id}" class="storyLink"><div>${photoImage(r.photo,true)}<span>${r.individual?'Photo of '+r.name:'Species photo'}</span></div>
      <h3>${r.name} ${icon('ArrowRight',19)}</h3><p>${r.species}</p><small>${r.organization}</small></a>`).join('')}</div>
  </section>`
}
function storyView(r){
  const finished=state.stories.includes(r.id)
  const next=rescues[(rescues.indexOf(r)+1)%rescues.length]
  const update=r.followUp
  const checked=new Date(update.checked).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'})
  return `<section class="storyPage">
    <a href="#today" class="link back">${icon('ArrowLeft',18)} Today</a>
    <div class="storyTop">
      <div class="rescuePhoto">${photoImage(r.photo,true)}${zoomButton(r.photo)}</div>
      <div class="storyTitle"><div class="kicker">${icon('Heart',20)} Rescue story</div>
        <h1>${r.name}</h1><h2>${r.species}</h2><p>${r.organization}<br>${r.place}</p>
        <small>${r.individual?'This photo shows '+r.name+'.':'This photo shows the same species as '+r.name+'. It’s a different animal.'}</small>
      </div>
    </div>
    <div class="storyBody"><h2>${r.title}</h2>
    ${r.story.map((_,i)=>readingParagraph(r,i)).join('')}
    <details class="storyFollow">
      <summary>${icon('RefreshCw',20)} Follow Up ${icon('ChevronDown')}</summary>
      <p>${update.text}</p>
      <div class="followMeta">
        <small>Checked <time datetime="${update.checked}">${checked}</time></small>
        <a class="link" href="${update.url||r.url}" target="_blank" rel="noopener noreferrer"
          aria-label="Check for updates on ${r.name} at ${r.organization} (opens in a new tab)">Check for updates ${icon('ArrowRight',17)}</a>
      </div>
    </details>
    <details class="storyQuestion"><summary>${r.question} ${icon('ChevronDown')}</summary><p>${r.answer}</p></details>
    <div class="actions">
      ${finished?'<a class="btn green" href="#passport" data-badges="stories">'+icon('Check')+' In my passport</a>':'<button class="btn gold" data-act="storyStamp" data-id="'+r.id+'">Collect badge '+icon('Medal')+'</button>'}
      <a class="link" href="#story/${next.id}">Meet ${next.name} ${icon('ArrowRight',18)}</a></div>
      ${askMore.button(r,true)}
      <button class="link storySource" data-act="credits">${icon('Info',17)} Grown-ups · Original story &amp; credits</button>
    </div>
  </section>`
}

function licenseLink(license){
  const href = license==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':
    license.startsWith('CC ')?'https://creativecommons.org/licenses/'+license.slice(3).toLowerCase().replaceAll(' ','/')+'/':''
  return href?`<a href="${href}" target="_blank" rel="noopener noreferrer">${license}</a>`:license
}
const navigation = [
  ['today','Sun','Today'],['explore','Compass','Explore'],['favorites','Heart','Favorites'],['passport','BookOpen','Passport']
]
function updateHeader(){
  const active = page==='map'?'passport':page==="story"?"today":page==='animal'||page==='week'||page==='mission' ? (history.state?.origin || 'explore') : page
  $('nav').innerHTML = navigation.map(([id,g,label])=>`<a href="#${id}" ${active===id?'aria-current="page"':''}>${icon(g)}${label}</a>`).join('')
  $('#profile').innerHTML = picture(byId(state.avatar))
  setReading(false)
}
// Ask More is an offline mock. Only the animal and the kind of question
// earned go in the passport. Do not put a child's words in storage or URLs.
const hasPersonalDetails=q=>/@|https?:|www\.|\d(?:[\s().+\-]*\d){5,}|\b(my (name|address|phone|school|email) is|i live at)\b/i.test(q)

const askMore=(()=>{
  const points=5
  const kinds=[
    {id:'imagine',label:'Imagine',starter:'What if',glow:'You imagined a new possibility!',
      pattern:/\b(what if|if .+ (could|had|couldn.t|were|was|lost|grew|lived|became|turned|didn.t)|imagine|suppose|would .+ if|what would happen|could .+ (fly|talk|grow wings|live on mars))\b/},
    {id:'compare',label:'Compare',starter:'How is it like',glow:'You connected two ideas!',
      pattern:/\b(like|unlike|compare\w*|different from|differ\w* (from|between)|same as|similar to|instead of|than|versus|vs)\b/},
    {id:'invent',label:'Invent',starter:'How could we test',glow:'You thought like an inventor!',
      pattern:/\b(design|make|create|invent|build|test|experiment|measure|prove|find out|figure out|how (can|could|would|might) (i|we|you|someone|scientists))\b/}
  ]
  const has=(a,k)=>state.questionStars.includes(a.id+'/'+k.id)
  const total=()=>state.questionStars.length*points
  const possible=a=>kinds.filter(k=>!has(a,k))
  const button=(a,compact=false)=>`<button type="button" data-act="ask" data-id="${a.id}" aria-haspopup="dialog" class="askLaunch ${compact?'askShort':''}">
    <span class="askIcon">${icon('MessageCircleQuestion',24)}</span>
    <span><strong>Ask More</strong>${compact?'':'<small>Ask your own question and earn creativity points.</small>'}</span>
    ${icon('ChevronRight',21)}</button>`

  // This is the replaceable mock boundary. Match words to the current
  // lesson only. Treat a related fact as a clue, never as proof of a guess.
  function preview(a,question){
    const q=question.toLowerCase().replace(/[^\p{L}\p{N}’']+/gu,' ').trim()
    const tokens=s=>s.toLowerCase().match(/\p{L}+/gu)?.map(t=>t.replace(/s$/,''))||[]
    const stop=new Set(tokens(a.name+' what why this does when have would could should these their where there then with that they from your animal about like some very other them much many than will into were which how'))
    const words=[...new Set(tokens(q).filter(t=>t.length>2&&!stop.has(t)))]
    const topics=a.story?[...a.story.map(p=>['',p]),[a.question,a.answer],['Follow Up',a.followUp.text]]:
      [...a.facts,a.lab,a.extra,[a.quiz[0],a.quiz[5]]]
    const related=topics.map(([title,body])=>{
      const terms=new Set(tokens(title+' '+body))
      return {body,score:words.filter(w=>terms.has(w)).length}
    }).sort((x,y)=>y.score-x.score)[0]
    let clue=related.score?related.body:null
    let next=null
    if(!a.story&&/\b(where .*live|where .*found|habitat|where .*from|home)\b/.test(q))clue='One place to find this animal is '+a.place+'.'
    if(a.id==='duncan'&&/\b(free|release\w*|home|wild|outside|fence|escape\w*|enclosure)\b/.test(q)){
      clue='Duncan practiced moving in an outdoor enclosure. The ranch said he still needed more practice. This story doesn’t tell us if he went free later.'
      next='What would you look for in a new report to find out if Duncan went back to the wild?'
    }
    if(a.story&&/\b(latest|updates?|follow up|happened next|how is .+ now)\b/.test(q)){
      clue=a.followUp.text
      next=null
    }
    if(a.id==='axolotl'&&/\b(gill\w*|frill\w*|breath\w*|feather\w*|oxygen)\b/.test(q)){
      clue='The pink frills are gills. Their tiny threads give water lots of places to touch, so oxygen can move into the blood.'
      if(/\b(tiny|smaller|shorter|fewer|shrank|shrink|little)\b/.test(q)){
        next='With fewer threads, less water could touch the gills at once. What might that mean for breathing?'
      }else if(/\b(bigger|larger|longer|giant|more|huge|twice)\b/.test(q)){
        next='More threads could give water more places to touch. How could you fit them into a small space?'
      }else if(/\b(like|compare|different|similar)\b/.test(q)){
        next='Try tracing your hand with your fingers together and then spread out. Which outline has more edge?'
      }
    }
    if(a.id==='octopus'&&/\b(invisible|hide|hides|hiding|camouflage|disappear|colou?r)\b/.test(q))clue=a.facts[2][1]
    const onTopic=!!clue||tokens(a.name+' '+(a.species||'')).some(t=>tokens(q).includes(t))||
      /\b(it|its|they|their|them|this animal|this creature|these animals)\b/.test(q)
    const kind=onTopic&&words.length&&q.split(' ').length>=4?kinds.find(k=>k.pattern.test(q)):null
    return {kind,clue,next}
  }
  function shell(a,contents){
    modal(`<div class="askPad">
      <div class="askHeading"><div class="askPhoto">${a.story?photoImage(a.photo,false):picture(a)}</div>
        <div><h2 id="dialogTitle">Ask More</h2><span>${a.name}${a.story?' · '+a.species:''}</span></div>
      </div>
      ${contents}
      <p class="askInfo">${icon('Info',16)}<span>Demo mode. We use lesson clues and simple rules. No live AI. Your question stays on this device.</span></p>
    </div>`,'askDialog')
  }
  function open(a){
    if(!unlocked(a)&&!rescues.includes(a))return
    $('video',main)?.pause()
    shell(a,`<form id="askForm" autocomplete="off">
      <label for="askInput">What do you wonder?</label>
      <textarea id="askInput" maxlength="180" rows="3" placeholder="Type your own animal question…" aria-describedby="askHint askError" autocapitalize="sentences" spellcheck="false"></textarea>
      <div class="askMeta"><span id="askHint">Leave out names and personal details.</span><span id="askCount">0/180</span></div>
      <p id="askError" role="alert"></p>
      <div class="askChallenge">
        <strong>${icon('Star',19)} Creativity points</strong>
        <p>Earn +${points} for each new way you ask about this animal. Tap a starter or use your own words.</p>
        <div class="askChoices">${kinds.map(k=>`<button type="button" data-starter="${k.id}">${has(a,k)?icon('CheckCircle2',16):''}${k.label}</button>`).join('')}</div>
      </div>
      <button class="btn gold" type="submit">${icon('Sparkles',23)} Ask my question</button>
    </form>`)
    const input=$('#askInput')
    const error=$('#askError')
    const update=()=>{
      $('#askCount').textContent=input.value.length+'/180'
      error.textContent=''
      input.removeAttribute('aria-invalid')
    }
    input.oninput=update
    for(const b of popup.querySelectorAll('[data-starter]')){
      b.onclick=()=>{
        const k=kinds.find(k=>k.id===b.dataset.starter)
        const draft=input.value.trim()
        const old=kinds.find(item=>draft===item.starter||draft.startsWith(item.starter+' '))
        const rest=old?draft.slice(old.starter.length).trim():draft
        const suggestion=k.starter+' '+rest
        if(suggestion.length<=input.maxLength)input.value=suggestion
        input.focus()
        input.setSelectionRange(input.value.length,input.value.length)
        update()
      }
    }
    $('#askForm').onsubmit=e=>{
      e.preventDefault()
      const q=input.value.trim().replace(/\s+/g,' ')
      const warn=msg=>{
        input.setAttribute('aria-invalid','true')
        error.textContent=msg
        input.focus()
      }
      if(hasPersonalDetails(q))
        return warn('Keep personal details private. Try asking just about the animal.')
      if((q.match(/\p{L}+/gu)||[]).length<2||kinds.some(k=>q.toLowerCase().replace(/[^\p{L} ]/gu,'').trim()===k.starter.toLowerCase()))
        return warn('Add a little more. What would you like to find out?')
      show(a,q,preview(a,q))
    }
  }
  function show(a,question,{kind,clue,next}){
    const earned=kind&&!has(a,kind)
    if(earned){
      state.questionStars.push(a.id+'/'+kind.id)
      save()
      for(const el of document.querySelectorAll('[data-creativity]'))el.textContent=total()
      playEffect('badge')
    }
    const other=possible(a)[0]
    const hint=other?{
      imagine:'What if this animal lived somewhere else?',
      compare:'How is this animal like a pet you know?',
      invent:'How could we build a home for this animal?'
    }[other.id]:'What else would you like to find out?'
    const message=earned?kind.glow:kind?'You already earned these points for this animal.':other?'Try a new kind of question for points.':'You tried all three kinds of questions!'
    const content=clue||'I don’t have that answer in this lesson yet. Look at the original source with a grown-up. What else can you find?'
    const follow=next||(clue&&earned?(a.try||a.question):hint)
    shell(a,`<div class="askResult" role="status">
      <h3 id="askedWords"></h3>
      <div class="askClue"><strong>${icon('Lightbulb',20)} ${clue?'A clue from the lesson':'Still a mystery'}</strong>
        <p>${content}</p>
        ${clue?`<small>${a.story?'Story from '+a.organization:'Lesson sources · '+a.sources.map(s=>s[0]).join(', ')}</small>`:''}
      </div>
      <div class="askPrize ${earned?'newPrize':''}">${icon('Star',28)}
        <div><strong>${earned?'+'+points+' creativity points':total()+' creativity points'}</strong><p>${message}</p></div>
      </div>
      <p class="askNext">${follow}</p>
    </div>
    <button type="button" class="btn green" id="askAgain">${icon('MessageCircleQuestion',22)} Ask another</button>
    <a class="link askPassport" href="#passport">Passport · ${total()} points ${icon('ArrowRight',16)}</a>`)
    // The child's input is plain text, separate from trusted lesson markup.
    $('#askedWords').textContent=question
    $('#askAgain').onclick=()=>open(a)
    popup.querySelector('.close').focus({preventScroll:true})
    popup.scrollTop=0
    if(state.auto)speak([content,message,follow].join(' '))
  }
  return {button,open,total}
})()

function isSaved(a){return state.saved.includes(a.id)}
function stamped(a){return state.stamps.includes(a.id)}
function heart(a){
  return `<button class="heart circle" data-act="save" data-id="${a.id}" aria-label="Favorite ${a.name}" aria-pressed="${isSaved(a)}">${icon('Heart',22)}</button>`
}
function card(a){
  if(!unlocked(a))return `<article class="card locked">
    <button class="lockedCard" data-act="locked" data-id="${a.id}" aria-label="${a.name}, locked until ${unlockAt.get(a.id)} stamps">
      ${picture(a)}<span class="padlock">${icon('LockKeyhole',18)}</span><span class="name">${a.name}</span>
    </button></article>`
  const badge=stamped(a)?'Check':''
  return `<article class="card"><a href="#animal/${a.id}" aria-label="${a.name}">${picture(a)}
    ${badge?'<span class="earned">'+icon(badge,18)+'</span>':''}<span class="name">${a.name}</span></a>${heart(a)}</article>`
}
const rays = '<svg class="rays" aria-hidden="true" viewBox="0 0 50 50"><path fill="#ffda53" d="M5 27Q2 26 5 18L10 4Q14 -1 19 4Q21 7 15 14L8 25ZM16 34Q13 32 18 27L37 12Q43 9 46 15Q48 20 40 22L20 33ZM19 42Q18 39 24 39L42 37Q49 37 47 44Q46 48 39 46Z"/></svg>'
function habitatButton(a){
  return stamped(a)?`<button class="btn green habitatButton" data-act="habitat" data-id="${a.id}">${icon('Box',23)} Explore in 3D ${icon('ArrowRight',20)}</button>`:''
}
function action(a,theme='gold'){
  const label = state.steps[a.id] !== undefined?'Continue mission':stamped(a)?'Play again':'Start mission'
  return `<a class="btn ${theme}" href="#mission/${a.id}">${label} ${icon('ArrowRight',23)}</a>`
}
function film(a){
  return `<button class="btn glass" data-act="film" data-id="${a.id}">${icon('Play',18)} Watch video</button>`
}
function feature(a, daily){
  const wide = a.id==='octopus'
  const split = a.name.lastIndexOf(' ')
  const title = split===-1?a.name:a.name.slice(0,split)+'<br>'+a.name.slice(split+1)
  return `<section class="feature ${wide?'wide':'portrait'} scene-${a.id}">
    <div class="scene">${picture(a,true)}</div>
    ${zoomButton(a.id)}
    ${heart(a)}
    <div class="featureCopy">
      <div class="tag">${icon(daily?'Sun':'MapPin',19)}${daily?'Today’s creature':a.group+' • '+a.kind}</div>
      <h1 class="${a.name.length>18&&!wide?'long':''}">${title}${rays}</h1>
      ${readingParagraph(a,'hook')}
      <div class="actions">${action(a)}${film(a)}</div>
    </div>
  </section>`
}
function todayPage(){
  const picks = catalog.filter(a=>a!==today&&unlocked(a)).slice(0,5)
  return feature(today,true)+askMore.button(today)+mapInvite()+`
    ${unlocked(byId(state.focus)) ? weekPanel(byId(state.focus),true) : ''}
    ${rescueShelf()}
    <section class="homeBrowse">
      <div class="sectionTitle"><h2>${icon('Binoculars',31)} Explore creatures</h2><a class="link" href="#explore">View all ${icon('ArrowRight',19)}</a></div>
      <div class="cards shelf">${picks.map(card).join('')}</div>
    </section>
    <aside class="mystery">
      <div class="question" aria-hidden="true">?</div>
      <div><h2>Tomorrow’s mystery</h2><p>${tomorrow.clue}</p>
      <details><summary>Get a hint ${icon('ChevronDown',16)}</summary><p>My name starts with “${tomorrow.name[0]}”. You can find me in ${tomorrow.place}.</p></details></div>
    </aside>
    <button class="askLaunch askShort feedbackLaunch" data-act="feedback" aria-haspopup="dialog">
      <span class="askIcon">${icon('MessageCircleQuestion',20)}</span><strong>Feedback</strong>${icon('ChevronRight',18)}
    </button>`
}
function filteredAnimals(){
  return catalog.filter(a=>(page!=='favorites'||isSaved(a)) &&
    (filter==='All'||filter===a.group) &&
    [a.name,a.kind,a.group,a.place,a.region].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
}
function drawGrid(){
  const list = filteredAnimals()
  const available = list.filter(unlocked)
  const locked = list.filter(a=>!unlocked(a))
  const cards=items=>items.length?`<div class="cards">${items.map(card).join('')}</div>`:''
  const lockedGroups=tiers.map((tier,i)=>{
    const group=locked.filter(a=>unlockAt.get(a.id)===tier.at)
    return group.length?`<section class="lockedTier">
      <h2>${icon('LockKeyhole',21)}${tierName(i)} <span>${tier.at} stamps</span></h2>
      ${cards(group)}
    </section>`:''
  }).join('')
  $('#results').innerHTML = list.length ? cards(available)+lockedGroups:`
    <div class="empty noMatches"><h2>No creatures found</h2>
    <img src="assets/axolotl-search.png" width="720" height="480" alt="A puzzled axolotl with a magnifying glass finds only sand and seaweed.">
    <button class="link" data-act="clear">${icon('RotateCcw',18)} Clear search and filters</button></div>`
}
function library(){
  const fav = page==='favorites'
  return `<section class="library">
    <div class="pageTitle"><h1>${fav?'My favorites':'Explore creatures'}</h1>
    ${!fav?`<label class="search">${icon('Search',21)}<input id="query" type="search" autocomplete="off" aria-label="Search creatures" placeholder="Search creatures"></label>`:''}</div>
    ${!fav?`<div class="filters">${['All','Ocean','Land','Freshwater'].map(f=>`<button data-act="filter" data-id="${f}" aria-pressed="${filter===f}">${f}</button>`).join('')}</div>`:''}
    ${!fav?mapInvite():''}
    ${fav&&!state.saved.length?`<div class="empty">${icon('Heart',42)}<h2>Who do you love?</h2>
    <p>Tap a heart on any creature to save it here.</p><a class="btn green" href="#explore">Explore creatures ${icon('ArrowRight')}</a></div>`:
    '<div id="results" aria-live="polite"></div>'}
  </section>`
}
function weekPanel(a,showArt=false){
  const active = state.focus===a.id
  const count = state.weeks[a.id]?.done.length||0
  return `<section class="weekPanel">
    ${showArt?`<div class="avatar">${picture(a)}</div>`:icon('Sparkles',34)}
    <div><h2>${active?a.name+' week':'Creature week'}</h2>
    ${count?'<p>'+count+' of 7 activities</p>':''}</div>
    <a class="btn green" href="#week/${a.id}">${active?'Open week':'See activities'} ${icon('ArrowRight',18)}</a>
  </section>`
}
let selectedDay
function weekView(a){
  const week=state.weeks[a.id]
  const finished = week?.done.includes(selectedDay)
  const last = week?.done.length===7
  return `<section class="weekPage">
    <a href="#animal/${a.id}" class="back link">${icon('ArrowLeft',18)} ${a.name}</a>
    <h1>Creature week</h1>
    ${week?`<p>${last?'Week badge earned!':week.done.length+' of 7 activities'}</p>`:''}
    <div class="dayPicker">${weekTopics.map((topic,i)=>`<button aria-label="Day ${i+1}, ${topic}" aria-pressed="${i===selectedDay}" data-act="day" data-id="${i}">${i+1}${week?.done.includes(i)?icon('Check',14):''}</button>`).join('')}</div>
    <article class="lesson">
      <div class="lessonImage">${selectedDay===1?video(a):picture(a,true)+zoomButton(a.id)}</div>
      <div class="lessonText">
      <div class="kicker">${icon('Sparkles',19)} Day ${selectedDay+1}</div>
      <h2>${weekTopics[selectedDay]}</h2><p>${weekTasks[a.id][selectedDay]}</p>
      ${!finished?`<button class="btn gold" data-act="finishDay">I did it! ${icon('Check')}</button>`:
        `<strong class="finished">${icon('CheckCircle2',19)} Activity complete</strong>
        ${!last?`<button class="btn gold" data-act="day" data-id="${weekTopics.findIndex((t,i)=>!week.done.includes(i))}">Next activity ${icon('ArrowRight')}</button>`:'<a class="btn green" data-badges="weeks" href="#passport">See my badges '+icon("Medal",20)+'</a>'}`}
      </div>
    </article>
    ${askMore.button(a,true)}
    <button class="link" data-act="pin">${icon('Sun',19)}${state.focus===a.id?'Remove week from Today':'Add this week to Today'}</button>
  </section>`
}
function startWeek(){
  state.weeks[current.id] ||= {start:day(),done:[]}
}

function levelProgress(n){
  const current=currentTier(n)
  const max=tiers.at(-1).at
  return `<div class="levelProgress">
    <div class="levelTrack" role="progressbar" aria-label="Tier progress" aria-valuemin="0" aria-valuemax="${max}"
      aria-valuenow="${Math.min(n,max)}" aria-valuetext="${tiers[current].title}, ${n} stamps">
      ${tiers.map((tier,i)=>{
        const previous=tiers[i-1]?.at
        const fill=i?Math.max(0,Math.min(1,(n-previous)/(tier.at-previous))):0
        return `${i?`<div class="trail"><div style="width:${fill*100}%"></div></div>`:''}
          <div class="milestone ${n>=tier.at?'reached':''} ${i===current?'currentRank':''}">
            <span>${tier.at||icon('PawPrint',20)}</span>
            <b>${tier.label}</b>
          </div>`
      }).join('')}
    </div>
  </div>`
}
function passportStamp(a){
  const locked=!unlocked(a)
  const stamp=`<div class="seal">${picture(a)}${stamped(a)||locked?'<span>'+icon(locked?'LockKeyhole':'Check',18)+'</span>':''}</div>${a.name}`
  if(locked)return `<button class="stamp stampLocked" data-act="locked" data-id="${a.id}" aria-label="${a.name}, locked until ${unlockAt.get(a.id)} stamps">${stamp}</button>`
  return `<a class="stamp ${stamped(a)?'won':''}" href="#animal/${a.id}" aria-label="${a.name}, ${stamped(a)?'collected':'not collected'}">${stamp}</a>`
}
function passport(){
  const n = animalCount()
  const next = catalog.find(a=>unlocked(a)&&!stamped(a))
  return `<section class="library">
    <h1>My passport</h1>
    <div class="passportTop">
      <div class="avatar">${picture(byId(state.avatar))}</div>
      <div class="explorerLevel"><h2>${tiers[currentTier(n)].title}</h2>
        <p class="animalCount">${icon('PawPrint',17)} <strong>${n}/${catalog.length}</strong> stamps</p>
        <p class="askScore">${icon('Star',17)} <strong data-creativity>${askMore.total()}</strong> creativity points</p>
      </div>
      ${levelProgress(n)}
      ${next?`<a class="btn gold" href="#mission/${next.id}">${n?'Next mission':'Start mission'} ${icon('ArrowRight')}</a>`:'<a class="btn gold" href="#map">'+icon('Globe2',22)+' World map '+icon('ArrowRight')+'</a>'}
    </div>
    ${next?mapInvite():''}
    ${badgeBook()}
    <h2>Creature stamps</h2>
    <div class="stamps">${catalog.map(passportStamp).join('')}</div>
  </section>`
}
function backLink(){
  const origin = navigation.find(n=>n[0]===history.state?.origin)||navigation[1]
  return `<a class="link back" href="#${origin[0]}">${icon('ArrowLeft',19)} ${origin[2]}</a>`
}
function dossier(a){
  return backLink()+feature(a,false)+askMore.button(a)+`
    ${habitatButton(a)}
    ${weekPanel(a)}
    <section class="dossier">
      <h2>Get to know me</h2>
      <p class="location">${icon('MapPin',19)} ${a.place}</p>
      ${[...a.facts,a.lab,a.extra,['Try it yourself',a.try]].map(([q,answer],i)=>`<details ${i===0?'open':''}><summary>${q}${icon('ChevronDown')}</summary>${i<5?readingParagraph(a,i):"<p>"+answer+"</p>"}</details>`).join('')}
    </section>`
}
function video(a){
  return `<video controls playsinline muted preload="metadata" aria-label="${a.scene}" src="assets/video/${a.id}.mp4#t=0.1">Your browser cannot play this video.</video>`
}
function videoInfo(a){
  return `<details class="transcript"><summary>Clip description &amp; credit ${icon('ChevronDown',16)}</summary><p>${a.scene}</p><small>Footage by ${a.clip[1]} · ${a.clip[2]}</small></details>`
}
function openFilm(a){
  modal(`${video(a)}<div class="dialogPad"><h2 id="dialogTitle">${a.name}</h2><p>${a.watch}</p>${videoInfo(a)}${page==='mission'?'':action(a)}</div>`,'cinema')
  $('video',popup).play().catch(()=>{})
}
const steps = ['Fun fact 1','Fun fact 2','Fun fact 3','Watch closely','Science lab','Quick quiz']
const forward = ['Next fact','Next fact','See it in action','How it works','Take the quiz']
function mission(a,earnedStamp){
  const done = step === steps.length
  const count=animalCount()
  const tier=currentTier(count)
  const promotion=earnedStamp&&tiers[tier].at===count
  const complete=earnedStamp&&count===catalog.length
  const title = step<3 ? a.facts[step][0] : step===3 ? 'Watch closely' :
    step===4 ? a.lab[0] : step===5 ? a.quiz[0] :
    promotion ? tiers[tier].title : complete ? `All ${count} stamps collected!` : 'Mission complete!'
  const body = step<3 ? readingParagraph(a,step) : step===3 ? '<p>'+a.watch+'</p>' :
    step===4 ? readingParagraph(a,3) : ''
  const result=promotion?tierName(tier)+' unlocked!':earnedStamp?'Stamp collected!':tiers[tier].title
  const offset = (catalog.indexOf(a)+1)%3
  const choices = [0,1,2].map(i=>(i+offset)%3)
  const images=album(a.id)
  const key=images[step%images.length]
  const image = step===3?video(a):done?`<div class="seal big">${picture(a)}<span>${icon('Check',26)}</span></div>`:photoImage(key)+zoomButton(a.id,key)
  return `<section class="mission">
    <div class="missionTitle"><a href="#animal/${a.id}" class="circle" aria-label="Exit mission">${icon('X')}</a>
      <strong>${a.name}</strong>${heart(a)}</div>
    <div class="track" aria-label="Step ${Math.min(step+1,6)} of 6">${steps.map((_,i)=>`<div class="${i<step?'past':i===step?'here':''}"></div>`).join('')}</div>
    <article class="lesson ${done?'celebrate':''} ${step===3?'movie':''} ${step===5?'test':''}">
      <div class="lessonImage">${image}</div>
      <div class="lessonText">
        <div class="kicker">${icon(done?'Medal':step<3?'Zap':step===3?'Eye':step===4?'FlaskConical':'CircleHelp',20)}${done?result:steps[step]+' · '+(step+1)+' / 6'}</div>
        <h1>${title}</h1>
        ${body}
        ${step===3?videoInfo(a):''}
        ${step===5?`<div class="answers">${choices.map((v,i)=>`<button data-act="answer" data-id="${v}"><b>${'ABC'[i]}</b>${a.quiz[v+1]}</button>`).join('')}</div><div role="status" id="response"></div>`:''}
        ${done?habitatButton(a)+askMore.button(a,true):''}
        ${promotion?`<div class="mapReward">
          <a class="btn gold" href="${mapUnlocked()?'#map':'#explore'}">${mapUnlocked()?icon('Globe2',22)+' World map':'New animals'} ${icon('ArrowRight',20)}</a>
        </div>`:''}
        ${done?`<div class="try"><strong>${icon('Lightbulb',19)} Try it yourself</strong><p>${a.try}</p></div>
          <div class="actions"><a class="btn green" href="#passport">My passport ${icon('BookOpen',20)}</a>
          <a class="link" href="#animal/${a.id}">Learn more ${icon('ArrowRight',18)}</a></div>`:`
          <div class="stepActions">
            ${step?`<button class="circle" data-act="prev" aria-label="Previous step">${icon('ArrowLeft')}</button>`:''}
            <button class="btn gold" data-act="next" ${step===5?'hidden':''}>${forward[step]||'Collect stamp'} ${icon(step===5?'Medal':'ArrowRight')}</button>
          </div>`}
      </div>
    </article>
    ${done?'':askMore.button(a,true)}
  </section>`
}
function changeStep(n){
  stopReading()
  const a = current
  step=n
  const earnedStamp=n===steps.length && !stamped(a)
  if(n===steps.length){
    if(earnedStamp) state.stamps.push(a.id)
    delete state.steps[a.id]
  } else state.steps[a.id] = n
  save()
  main.innerHTML = mission(a,earnedStamp)
  if(earnedStamp)celebrateBadge()
  window.scrollTo(0,0)
  main.focus({preventScroll:true})
  if (step===3 && !state.calm) $('video',main).play().catch(()=>{})
  if(state.auto) speak()
}
function checkAnswer(button){
  const correct=button.dataset.id==='0'
  button.classList.add(correct?'right':'retry')
  button.disabled=true
  const reply = (correct?'You got it! ':'Try again. ')+current.quiz[correct?5:4]
  $('#response').textContent=reply
  if(correct){
    document.querySelectorAll('.answers button').forEach(b=>b.disabled=true)
    $('[data-act="next"]').hidden=false
  }
  $('#response').className = correct?'correct':''
  $('.stepActions').scrollIntoView({block:'nearest'})
  stopReading()
  if(state.auto) speak(reply)
}

function modal(contents, cls=''){
  stopReading()
  popup.className=cls
  popup.innerHTML=(cls==='habitat'?'':closeButton)+contents
  if(!popup.open)popup.showModal()
  popup.scrollTop=0
}
let exitHabitat
function closePopup(){
  if(popup.open&&popup.classList.contains('askDialog'))stopReading()
  if(exitHabitat){
    exitHabitat();exitHabitat=null;stopReading()
    if($('#badges'))$('#badges').outerHTML=badgeBook()
  }
  if(popup.open)popup.close()
  popup.replaceChildren()
}
popup.addEventListener('cancel',event=>{event.preventDefault();closePopup()})
popup.addEventListener('click',e=>{
  if(e.target!==popup)return
  const box=popup.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closePopup()
})
// Drafts live only for the lifetime of the dialog. User text stays out of HTML.
function feedback(){
  const topics=[
    ['PawPrint','Request an animal','Which animal should we add?','A black-footed ferret'],
    ['MapPin','Add my hometown zoo','What’s the zoo called?','Just the zoo name, like Lincoln Park Zoo'],
    ['Lightbulb','Suggest a feature','What should Critterpedia do?','I’d love a nighttime map…'],
    ['Heart','Share feedback','What did you like or want to change?','My favorite part was…']
  ]
  modal(`<div class="askPad">
    <div class="askHeading"><div class="askPhoto">${photoImage('ranger',false)}</div>
      <h2 id="dialogTitle">Feedback</h2></div>
    <div class="feedbackTopics">${topics.map(([glyph,label],i)=>`
      <button type="button" data-topic="${i}"><span class="askIcon">${icon(glyph,22)}</span>
        ${label}${icon('ChevronRight',19)}</button>`).join('')}
    </div>
    <form id="feedbackForm" autocomplete="off" hidden>
      <button type="button" class="link" id="topicBack">${icon('ArrowLeft',18)} All topics</button>
      <label for="feedbackInput"></label>
      <textarea id="feedbackInput" rows="4" maxlength="300" spellcheck="false" aria-describedby="feedbackHint feedbackError"></textarea>
      <div class="askMeta"><span id="feedbackHint">Leave out your name, school and contact details.</span><span id="feedbackCount"></span></div>
      <p id="feedbackError" role="alert"></p>
      <button type="submit" class="btn gold">Review with a grown-up ${icon('ArrowRight',20)}</button>
    </form>
    <div id="feedbackReview" hidden>
      <button type="button" class="link" id="feedbackEdit">${icon('ArrowLeft',18)} Edit</button>
      <label for="feedbackMessage">For a grown-up</label>
      <textarea id="feedbackMessage" rows="5" readonly></textarea>
      <p class="askInfo">Copy this note to share it. Critterpedia doesn’t send or save it.</p>
      <button type="button" class="btn gold" id="feedbackCopy">Copy feedback</button>
      <p role="status" id="copyStatus"></p>
      <button type="button" class="link" data-act="close">Done ${icon('Check',18)}</button>
    </div>
  </div>`,'askDialog feedbackDialog')
  const menu=$('.feedbackTopics',popup)
  const form=$('#feedbackForm')
  const input=$('#feedbackInput')
  const error=$('#feedbackError')
  const review=$('#feedbackReview')
  const message=$('#feedbackMessage')
  const status=$('#copyStatus')
  const drafts=[]
  let topic
  function display(panel,focus){
    for(const part of [menu,form,review])part.hidden=part!==panel
    popup.scrollTop=0
    focus.focus({preventScroll:true})
  }
  function update(){
    drafts[topic]=input.value
    $('#feedbackCount').textContent=input.value.length+'/'+input.maxLength
    input.removeAttribute('aria-invalid')
    error.textContent=''
  }
  input.oninput=update
  for(const button of menu.children){
    button.onclick=()=>{
      topic=Number(button.dataset.topic)
      $('label',form).textContent=topics[topic][2]
      input.placeholder=topics[topic][3]
      input.value=drafts[topic]||''
      update()
      display(form,input)
    }
  }
  $('#topicBack').onclick=()=>display(menu,menu.children[topic])
  $('#feedbackEdit').onclick=()=>display(form,input)
  form.onsubmit=event=>{
    event.preventDefault()
    const text=input.value.trim()
    const privateInfo=hasPersonalDetails(text)
    if(!/\p{L}/u.test(text)||privateInfo){
      error.textContent=privateInfo?'Please remove personal details and links.':'Write your idea first.'
      input.setAttribute('aria-invalid','true')
      input.focus()
      return
    }
    message.value='Critterpedia · '+topics[topic][1]+'\n\n'+text
    status.textContent=''
    display(review,$('#feedbackCopy'))
  }
  $('#feedbackCopy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(message.value)
      status.textContent='Copied! Paste it into your message.'
    }catch{
      message.focus()
      message.select()
      status.textContent='Select the note and choose Copy.'
    }
  }
}

function settings(){
  modal(`<div class="dialogPad">
    <h2 id="dialogTitle">Settings</h2>
    <div class="readingSetting">
      <label for="readingGrade">${icon('BookOpen',21)} Reading level</label>
      <div class="gradePicker">
        <select id="readingGrade">
          ${readingGrades.map(grade=>`<option value="${grade}" ${grade===state.readingGrade?'selected':''}>Grade ${grade||'K'}</option>`).join('')}
        </select>
        ${icon('ChevronDown',20)}
      </div>
    </div>
    <div class="preferences">${preferences.map(({key,label,hint,glyph})=>`
      <label class="preference">
        <span class="prefIcon">${icon(glyph,23)}</span>
        <span><strong id="${key}-label">${label}</strong><small id="${key}-hint">${hint}</small></span>
        <input type="checkbox" role="switch" data-pref="${key}" aria-labelledby="${key}-label" aria-describedby="${key}-hint" ${state[key]?'checked':''}>
      </label>`).join('')}
    </div>
    <button class="btn green" data-act="close">Done ${icon('Check',21)}</button>
  </div>`,'settings')
}
function profile(){
  modal(`<div class="dialogPad"><h2 id="dialogTitle">${tiers[currentTier(animalCount())].title}</h2>
    <p>Pick a buddy</p>
    <div class="buddies">${['ranger',...animals.map(a=>a.id)].map(id=>`<button class="avatar" data-act="buddy" aria-label="${byId(id)?.name||'Red panda ranger'}" data-id="${id}" aria-pressed="${id===state.avatar}">${picture(byId(id))}</button>`).join('')}</div>
    <label class="switch"><input id="auto" type="checkbox" ${state.auto?'checked':''}> Read mission steps aloud</label>
    <button data-act="credits" class="link">${icon('Info',19)} Grown-ups &amp; credits</button>
    <button data-act="close" class="btn green">Done ${icon('Check',21)}</button></div>`)
}
function credits(){
  const entry = a=>{
    const [name,author,license,url] = a.clip
    const source = url || 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name.replaceAll(' ','_'))
    const link = (label,href)=>`<a target="_blank" rel="noopener noreferrer" href="${href}">${label}</a>`
    return `<li><strong>${a.name}</strong><br>${a.sources.map(([n,u])=>link(n,u)).join(' · ')}
    <br>Video · ${link(name,source)} by ${author} · ${licenseLink(license)}</li>`
  }
  modal(`<div class="dialogPad"><h2 id="dialogTitle">For grown-ups</h2>
    <p>Each new explorer starts with five missions. Finish all five to open five more. The featured creature rotates daily among unlocked missions. Each animal counts once. Rescue badges and weekly activities are separate.</p>
    <p>${permanent?'Favorites, progress and settings stay in this browser.':'Browser storage is off. Progress may disappear when you leave.'} No sign-in, ads or tracking. Read-aloud uses your device’s speech service.</p>
    <h3>Ask More</h3>
    <p>This demo matches questions to the animal’s lesson. It uses simple word patterns to award five creativity points once per animal for imagining, comparing or inventing. No model runs here. Only the animal and completed question types go into the passport. The app never saves or sends the question.</p>
    <h3>Original rescue stories</h3>
    <p>These are short retellings of published accounts, not live updates or partnerships. The links below go to the organizations’ websites and may include difficult topics. Only Rosa’s photo shows the individual in the story.</p>
    <ul>${rescues.map(r=>`<li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.name} · ${r.organization}</a>
      ${(r.followUp.sources||[]).map(([label,url])=>` · <a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}</li>`).join('')}</ul>
    ${mapCredits()}
    <h3>Photographs</h3>
    <p>Photos from Wikimedia Commons were resized, converted to WebP and framed to fit each screen. Each keeps its original license. The giant squid photo is a scientific specimen. The app icon uses the red panda photo.</p>
    <ul>${Object.values(photos).map(p=>`<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}" target="_blank" rel="noopener noreferrer">${p.file.replaceAll('_',' ')}</a> · ${p.author} · ${licenseLink(p.license)}</li>`).join('')}</ul>
    <h3>Field notes &amp; film credits</h3>
    <p>Links below open external websites. Silent excerpts were trimmed and transcoded. The fennec clip was also cropped. Each clip retains the license shown below.</p>
    <ul>${catalog.map(entry).join('')}</ul>
    <p>3D play uses <a href="assets/three-license.txt">Three.js</a>. Animals, distances and landforms are simplified for play. See <a href="https://oceanservice.noaa.gov/facts/kelplives.html">NOAA kelp forests</a> and <a href="https://www.antarctica.gov.au/about-antarctica/animals/food-web/">the Antarctic food web</a>.</p>
    <p>Fonts · <a href="assets/fredoka-license.txt">Fredoka</a> and <a href="assets/nunito-license.txt">Nunito</a>. Icons · <a href="assets/lucide-license.txt">Lucide</a>.</p>
    <button class="btn green" data-act="close">Done</button></div>`,'credits')
}

let voice
function setReading(active){
  const b=$('#sound')
  b.innerHTML=icon(active?'VolumeX':'Volume2',23)
  b.setAttribute('aria-pressed',String(active))
  b.title=active?'Stop reading':'Read aloud'
  b.setAttribute('aria-label',b.title)
}
function stopReading(){
  if(voice)window.speechSynthesis?.cancel()
  voice=null
  setReading(false)
}
function speak(text){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
    announce('Read-aloud is unavailable on this device.')
    return
  }
  const narrator = window.speechSynthesis
  const lesson = $('.lessonText')
  const content = text || (lesson ? current.name+'. '+[...lesson.querySelectorAll('.celebrate .kicker, h1, h2, p, .answers button, #response')].filter(el=>el.offsetHeight).map(el=>el.innerText).join('. ') :
    page==='story'?[current.name,current.species,current.organization,current.title,...current.story.map((_,i)=>readingText(current,i)),
      $('.storyFollow').open?current.followUp.text:'',current.question,$('.storyQuestion').open?current.answer:''].filter(Boolean).join('. '):
    page==='today'?today.name+'. '+readingText(today,'hook')+' Start mission or watch video. Explore rescue stories about '+rescues.map(r=>r.name).join(', ')+'. Tomorrow’s mystery. '+tomorrow.clue:
    page==='animal'?current.name+'. '+readingText(current,'hook')+' '+[...document.querySelectorAll('.dossier details[open]')].map(el=>el.innerText).join(' '):
    page==='map' ? ['World map', $('.pickText').innerText].join('. '):
    page==='passport' ? $('.passportTop').innerText:
    [$('h1').innerText,...filteredAnimals().map(a=>a.name+(unlocked(a)?'':', unlocks at '+unlockAt.get(a.id)+' stamps')),$('.empty')?.innerText].filter(Boolean).join('. '))
  const u = new SpeechSynthesisUtterance(content)
  voice=u
  u.lang='en-US'
  u.rate=0.9
  u.onend=u.onerror=e=>{
    if(voice!==u)return
    voice=null
    setReading(false)
    if(e.error)announce('No voice available. Check your device’s speech settings.')
  }
  setReading(true)
  narrator.speak(u)
}
function render(){
  closePopup()
  stopReading()
  refreshDay()
  let [route,id] = location.hash.slice(1).split('/')
  const openAsk=route==='ask'
  if(openAsk)route=rescues.some(r=>r.id===id)?'story':'animal'
  const prior = page
  const requested=route==='map'?mapAnimal(id):['mission','animal','week'].includes(route)?byId(id):null
  if(requested&&!unlocked(requested)){
    explainLock(id)
    route='explore'
    id=undefined
    history.replaceState({},'','#explore')
  }
  current = route==='story'?rescues.find(r=>r.id===id):byId(id)
  if(route==='map'){
    page=mapUnlocked()?'map':'passport'
    current=null
    if(page==='map'&&mapAnimal(id)&&state.mapId!==id){state.mapId=id;save()}
  }else if(['mission','animal','week','story'].includes(route)&&current){
    page=route
    if(!history.state?.origin)history.replaceState({origin:navigation.some(n=>n[0]===prior)?prior:'explore'},'')
  }else page=navigation.some(n=>n[0]===route)?route:'today'
  if(!['mission','animal','week'].includes(page))history.replaceState({origin:page},'')
  if(page==='favorites'||(page==='explore'&&prior!=='animal')) {query=''; filter='All'}
  updateHeader()
  document.title = (page==='map'?'World map':current?.name||navigation.find(n=>n[0]===page)?.[2])+' · Critterpedia'
  if(page==='mission'){changeStep(state.steps[id]??0);return}
  if(page==='week'){
    const week = state.weeks[current.id]
    selectedDay=week?Math.min(6,Math.max(0,day()-week.start)):0
    if(week?.done.includes(selectedDay)&&week.done.length<7) selectedDay=weekTopics.findIndex((t,i)=>!week.done.includes(i))
  }
  const view = {map:mapView,story:()=>storyView(current),week:()=>weekView(current),today:todayPage,explore:library,passport,favorites:library,animal:()=>dossier(current)}
  main.innerHTML = view[page]() + `<footer><button class="link" data-act="credits">${icon('Info',16)} Grown-ups &amp; credits</button></footer>`
  if(page==='map')showPick(currentPick())
  if($('#results'))drawGrid()
  if($('#query'))$('#query').value=query
  main.focus({preventScroll:true})
  window.scrollTo(0,0)
  if(page==='passport'&&onNextPassport){
    onNextPassport=false
    $('#badges').scrollIntoView({block:'start'})
  }
  if(route==='settings'||route==='feedback'){
    history.replaceState(history.state,'','#today')
    if(route==='feedback')feedback()
    else settings()
  }
  if(openAsk&&(page==='animal'||page==='story')){
    history.replaceState(history.state,'','#'+page+'/'+current.id)
    askMore.open(current)
  }
}

document.addEventListener('change',e=>{
  if(e.target.id!=='readingGrade')return
  state.readingGrade=Number(e.target.value)
  save()
  refreshReading()
})
document.addEventListener('input',e=>{
  if(e.target.dataset.pref){
    state[e.target.dataset.pref]=e.target.checked
    applyPreferences()
    save()
  }
  if(e.target.id==='query'){query=e.target.value; drawGrid()}
  if(e.target.id==='auto'){state.auto=e.target.checked;save()}
})
document.addEventListener('click',e=>{
  const primary=e.target.closest('.btn.gold,.btn.green,.feature .btn.glass')
  if(primary&&!primary.matches('[data-act="close"],[data-act="storyStamp"]')&&
    !(primary.dataset.act==='next'&&step===steps.length-1&&!stamped(current))) playEffect('pop')
  const link=e.target.closest('a[href^="#"]')
  if(link){
    if(link.dataset.badges){badgeCategory=link.dataset.badges;onNextPassport=true}
    closePopup()
    if(link.hash===location.hash){e.preventDefault();render()}
    return
  }
  const land=e.target.closest('.land[data-region]')
  if(land){choosePick(regions[land.dataset.region]);return}
  const b=e.target.closest('button[data-act]')
  if(!b)return
  const {act,id}=b.dataset
  switch(act){
    case 'ask':askMore.open(byId(id)||rescues.find(r=>r.id===id));break
    case 'locked':explainLock(id);break
    case 'badgeTab':
      badgeCategory=id
      $('#badges').outerHTML=badgeBook()
      $('.awardTabs [aria-pressed=true]').focus({preventScroll:true})
      break
    case 'habitat':if(stamped(byId(id)))openHabitat(byId(id));break
    case 'region':choosePick(regions[id]);break
    case 'another':choosePick();break
    case 'read': voice?stopReading():speak();break
    case 'toggleStories':{
      const all=$('.stories').classList.toggle('expanded')
      b.setAttribute('aria-expanded',String(all))
      b.innerHTML=(all?'Show less':'View all')+' '+icon('ChevronDown',18)
      break
    }
    case 'photos':showPhoto(id,b.dataset.first?album(id).indexOf(b.dataset.first):Number(b.dataset.n||0));break
    case 'magnify':{
      const frame=$('.viewerFrame')
      const enlarged=frame.classList.toggle('enlarged')
      b.setAttribute('aria-pressed',String(enlarged))
      frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2
      frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2
      break
    }
    case 'storyStamp':
      badgeCategory='stories'
      if(!state.stories.includes(id)){state.stories.push(id);celebrateBadge()}
      save()
      b.outerHTML='<a class="btn green" href="#passport" data-badges="stories">'+icon('Check')+' In my passport</a>'
      announce('Rescue badge collected!')
      break
    case 'feedback':feedback();break
    case 'settings':settings();break
    case 'profile':profile();break
    case 'credits':
      credits()
      if(page==='story'){
        const source=$('.credits ul').children[rescues.indexOf(current)]
        source.classList.add('highlight')
        source.scrollIntoView({block:'center'})
      }
      break
    case 'close':closePopup();break
    case 'film':openFilm(byId(id));break
    case 'buddy':
      state.avatar=id
      save()
      $('#profile').innerHTML=picture(byId(id))
      document.querySelectorAll('.buddies button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
      break
    case 'save':{
      const adding=!state.saved.includes(id)
      state.saved=adding?[...state.saved,id]:state.saved.filter(k=>k!==id)
      save()
      b.setAttribute('aria-pressed',String(adding))
      if(page==='favorites')render()
      announce(adding?'Added to favorites':'Removed from favorites')
      break
    }
    case 'filter':
    case 'clear':
      filter=id||'All'
      if(!id){query='';$('#query').value=''}
      document.querySelectorAll('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.id===filter)))
      drawGrid()
      if(act==='clear')$('#query').focus()
      break
    case 'pin':
      startWeek()
      state.focus=state.focus===current.id?null:current.id
      save()
      render()
      announce(state.focus?'Added to Today':'Removed from Today')
      break
    case 'finishDay':
    case 'day':
      stopReading()
      if(act==='day') selectedDay=Number(id)
      else {
        startWeek()
        const days=state.weeks[current.id].done
        if(!days.includes(selectedDay)){
          days.push(selectedDay)
          if(days.length===7){
            celebrateBadge()
            badgeCategory='weeks'
            announce(current.name+' week badge earned!')
          }
        }
        save()
      }
      $('.weekPage').outerHTML=weekView(current)
      if(state.auto&&act==='day')speak()
      break
    case 'prev':changeStep(step-1);break
    case 'next':changeStep(step+1);break
    case 'answer':checkAnswer(b);break
  }
})
window.addEventListener('hashchange',render)
window.addEventListener('pagehide',stopReading)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stopReading();$('video')?.pause()}
  else if(page==='today'){
    const previous=today
    refreshDay()
    if(today!==previous)render()
  }
})
render()
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(()=>{})
