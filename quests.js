// Each trail starts with wildlife to meet, then uses the animal's special move.
// The order of the locations stays fixed so a saved find always identifies the same spot.
const trails={
  octopus:['Octopus Escape Artist','Jet','jet','Meet 3 crabs','crab',3,'Jet past 3 kelp beds','kelp',3],
  cheetah:['Savanna Speedster','Sprint','run','Find the hare','hare',1,'Sprint past 3 acacias','acacia',3],
  axolotl:['Pro Axolotl Gamer','Tail flick','jet','Find 5 fish','fish',5,'Flick past 2 sunken logs','log',2],
  cobra:['Cobra Lookout','Hood up','rise','Spot 3 field mice','mouse',3,'Raise your hood by 2 logs','log',2],
  shark:['Great White Glider','Surge','jet','Follow 4 little fish','minnow',4,'Surge past 3 sea fans','fan',3],
  frog:['Rainforest High Jumper','Leap','jump','Meet 3 beetles','beetle',3,'Leap by 3 wildflowers','flower',3],
  shrimp:['Rainbow Reef Scout','Eye scan','scan','Find 3 crabs','crab',3,'Scan 3 seashells','shell',3],
  croc:['Mangrove Master','Dive','dive','Spot 4 fish','fish',4,'Dive by 2 mangrove roots','roots',2],
  dragon:['Komodo Tracker','Tongue flick','scan','Find 3 beetles','beetle',3,'Taste the air by 3 shrubs','shrub',3],
  squid:['Deep Sea Rocket','Jet','jet','Find 4 lanternfish','lantern',4,'Jet past 3 deep sea vents','vent',3],
  arctic:['Snowdrift Sleuth','Pounce','jump','Find the snow hare','hare',1,'Pounce by 3 snowdrifts','snow',3],
  bison:['Prairie Powerhouse','Gallop','run','Visit 3 songbirds','bird',3,'Gallop past 3 shrubs','shrub',3],
  capy:['Capybara Pool Pal','Splash','splash','Greet 3 butterflies','butterfly',3,'Splash in 3 pools','pool',3],
  jaguar:['Jungle Jumper','Pounce','jump','Track 2 capybaras','capy',2,'Pounce by 3 fallen logs','log',3],
  puffin:['Puffin Dive Pro','Dive','dive','Find 5 fish','fish',5,'Dive by 2 shells','shell',2],
  hedgehog:['Garden Roller','Curl up','curl','Find 4 beetles','beetle',4,'Curl up by 2 logs','log',2],
  fennec:['Desert Detective','Listen','scan','Find 2 field mice','mouse',2,'Listen at 3 dens','den',3],
  giraffe:['Treetop Taster','Reach','rise','Spot 3 butterflies','butterfly',3,'Reach into 3 acacias','acacia',3],
  ranger:['Bamboo Acrobat','Bound','jump','Meet 3 songbirds','bird',3,'Bound by 3 bamboo groves','bamboo',3],
  snow:['Peak Pouncer','Leap','jump','Track 2 ibex','goat',2,'Leap by 3 rocky outcrops','rock',3],
  platypus:['Platypus Pathfinder','Bill scan','scan','Find 4 water beetles','beetle',4,'Scan 2 sunken logs','log',2],
  wombat:['Grove Excavator','Dig','dig','Spot 3 songbirds','bird',3,'Dig by 3 shrubs','shrub',3],
  emperor:['Emperor Ice Racer','Belly slide','slide','Meet 3 penguins','emperor',3,'Slide past 3 ice piles','ice',3],
  weddell:['Seal Dive Star','Dive','dive','Find 4 krill','krill',4,'Dive by 3 sponges','sponge',3]
}
function trailFor(id){
  const [badge,move,power,first,animal,n,second,landmark,m]=trails[id]
  return {badge,move,power,goals:[{label:first,kind:animal,count:n},{label:second,kind:landmark,count:m}]}
}
const moveTips={
  run:'Move faster for a few seconds.', jet:'Swim in a burst of speed.',
  jump:'Spring into the air and clear obstacles.', dive:'Dip down and swim faster.',
  rise:'Stretch up for a better view.',scan:'Sense stars from farther away.',
  splash:'Kick up a spray of water.',curl:'Tuck into a prickly ball.',
  dig:'Scratch up a cloud of dirt.',slide:'Glide faster on your belly.'
}
// Each animal gets its own route with the first find in sight at spawn.
function trailSpots(id){
  const seed=Object.keys(trails).indexOf(id)
  const direction=seed%2?-1:1
  const turn=(seed%7-3)*.138
  const sites=[
    [[0,-3.48],[7.3,-8.4],[11.4,2.5],[2.8,10.6],[-8.9,6.9]],
    [[-6.8,-4.3],[-10.7,3.1],[1.8,11.6]]
  ]
  return sites.map(row=>row.map(([x,z])=>x===0?[x,z]:[
    direction*(x*Math.cos(turn)-z*Math.sin(turn)),x*Math.sin(turn)+z*Math.cos(turn)
  ]))
}
function questProgress(id){
  const {goals}=trailFor(id)
  const log=state.quests[id]
  const found=goals.map((g,i)=>log?.found[i].length||0)
  const stage=goals.findIndex((g,i)=>found[i]<g.count)
  return {found,stage,earned:!!log?.claimed,ready:stage===-1&&!log?.claimed}
}

function medal(photo,glyph){
  return `<div class="rosette">${photoImage(photo,false)}<span>${icon(glyph,18)}</span></div>`
}
let badgeCategory='3d'
function badgeBook(){
  const games=[],activities=[]
  for(const a of catalog){
    const q=questProgress(a.id),{badge,goals}=trailFor(a.id)
    const n=q.stage
    const progress=q.ready?'Claim badge':q.earned?'Earned':n===1||q.found[0]?`${goals[n].label} · ${q.found[n]}/${goals[n].count}`:'Start quests'
    if(stamped(a))games.push({id:a.id,title:badge,earned:q.earned,status:progress,href:null,ready:q.ready,started:!!q.found[0]})
    const days=state.weeks[a.id]?.done.length||0
    if(days)activities.push({id:a.id,title:a.name+' week',earned:days===7,status:days===7?'Earned':days+' of 7 activities',href:'#week/'+a.id})
  }
  const stories=rescues.map(r=>({id:r.photo,title:r.name+'’s helper',earned:state.stories.includes(r.id),href:'#story/'+r.id,status:state.stories.includes(r.id)?'Earned':'Read story'}))
  const categories=[
    ['3d','3D quests','Box',games,catalog.length,'Earn a stamp to open a habitat. Finish both quests there and claim your badge.'],
    ['stories','Rescues','Heart',stories,rescues.length,'Collect a badge at the end of each rescue story.'],
    ['weeks','Activities','Sun',activities,catalog.length,'Finish all seven activities in an animal’s Creature week to earn a badge.']
  ]
  const earned=list=>list.filter(x=>x.earned).length
  const total=categories.reduce((sum,c)=>sum+earned(c[3]),0)
  const [,label,glyph,list,max,hint]=categories.find(c=>c[0]===badgeCategory)
  const priority=item=>item.ready?3:item.earned?2:item.started?1:0
  const cards=list.sort((a,b)=>priority(b)-priority(a)).map(item=>{
    const tag=item.href?'a':'button'
    return `<${tag} class="awardTile ${item.earned?'awarded':item.ready?'claimable':''}" ${item.href?'href="'+item.href+'"':'data-act="habitat" data-id="'+item.id+'"'}>
      ${medal(item.id,glyph)}<span>${item.title}<small>${item.earned?icon('Check',15):''}${item.status}</small></span>
    </${tag}>`
  }).join('')
  return `<section class="badgeBook" id="badges">
    <div class="bookTitle"><h2>${icon('Medal',30)} My badges</h2><strong>${total} earned</strong></div>
    <div class="awardTabs" role="group" aria-label="Badge categories">${categories.map(([id,name,symbol,items])=>
      `<button data-act="badgeTab" data-id="${id}" aria-pressed="${badgeCategory===id}">${icon(symbol,19)} ${name} <b>${earned(items)}</b></button>`).join('')}</div>
    <div aria-live="polite"><p><strong>${earned(list)} of ${max}</strong> · ${hint}</p>
    <div class="awardGrid" aria-label="${label}">${cards}</div>
    ${!list.length?`<a class="link" href="#${badgeCategory==='3d'?'explore':'week/'+catalog[0].id}">${badgeCategory==='3d'?'Find an animal':'Try Octopus week'} ${icon('ArrowRight',18)}</a>`:''}</div>
  </section>`
}

function questControls(a){
  const {move}=trailFor(a.id)
  return `<div class="questDock">
    <button class="questButton" aria-controls="questSheet" aria-expanded="false">
      <span class="questEmblem">${icon('BookMarked',24)}</span>
      <span class="tracker"><b>Quests</b><span></span><i><i></i></i></span>
      <span class="bearing">${icon('ArrowUp',20)}<small></small></span>
    </button>
    <button class="questHint" hidden>Tap Quests to start your adventure! ${icon('ArrowUp',19)}</button>
  </div>
  <div class="questToast" role="status" hidden></div>
  <button class="powerButton" aria-keyshortcuts="Space">${icon('Zap',20)} ${move}<kbd>Space</kbd></button>
  <div class="questShade" hidden><section id="questSheet" role="dialog" aria-modal="true" aria-label="${a.name} quests" tabindex="-1"></section></div>`
}

// The game owns motion and rendering. This controller owns saved finds and the HUD.
function questTracker(a,sites,canvas,on,pause,activate){
  const {id}=a,{goals,badge,move,power}=trailFor(id)
  const log=state.quests[id]??={found:[[],[]],claimed:false}
  const button=$('.questButton'),hint=$('.questHint'),ability=$('.powerButton')
  const sheet=$('#questSheet'),shade=$('.questShade'),toast=$('.questToast')
  const arrow=$('.bearing svg'),range=$('.bearing small')
  let stage=questProgress(id).stage,timer,near=false
  const inform=(text,ms=2200)=>{
    clearTimeout(timer)
    toast.textContent=text
    toast.hidden=false
    if(state.auto){stopReading();speak(text)}
    timer=setTimeout(()=>toast.hidden=true,ms)
  }
  function updateTracker(){
    const goal=goals[stage],count=goal?log.found[stage].length:0
    const title=goal?`Quests · ${count}/${goal.count}`:log.claimed?'Badge earned!':'Claim badge!'
    $('.tracker b').textContent=title
    $('.tracker span').textContent=goal?goal.label:badge
    $('.tracker i i').style.width=(goal?100*count/goal.count:100)+'%'
    $('.bearing').hidden=!goal
    $('.questEmblem').innerHTML=icon(goal?'BookMarked':log.claimed?'Medal':'Trophy',24)
    button.classList.toggle('rewardReady',!goal&&!log.claimed)
    button.setAttribute('aria-label',`Quests. ${goal?goal.label+', '+count+' of '+goal.count:title+' '+badge}`)
  }
  function drawSheet(){
    const won=log.claimed,ready=stage===-1&&!won
    sheet.innerHTML=`<button class="sheetX" aria-label="Close quests">${icon('X',20)}</button>
      <div class="questPrize">${medal(id,'Star')}<div><small>${won?'Badge earned!':ready?'You did it!':'Quest reward'}</small><h2>${badge}</h2></div></div>
      <ol>${goals.map((g,i)=>{
        const n=log.found[i].length,done=n===g.count
        return `<li class="${done?'questDone':stage===i?'questNow':''}">
          <span>${done?icon('Check',20):stage===i?i+1:icon('LockKeyhole',17)}</span>
          <div><strong>${g.label}</strong><div class="questMeter"><i style="width:${100*n/g.count}%"></i></div></div><b>${n}/${g.count}</b>
        </li>`
      }).join('')}</ol>
      ${won?'<p>Find this badge in <strong>My passport → 3D quests</strong>.</p>':ready?'<p>Both quests complete. Add your badge to your passport!</p>':`<p>${stage===0?'Follow the arrow to each star. Drag to look around and tap things to learn about them.':'Get close to each gold star and tap <strong>'+move+'</strong>.'}</p>
      <div class="moveTip">${icon('Zap',20)}<span><b>${move}</b> · ${moveTips[power]} Tap the button or press Space.</span></div>`}
      <button class="questPrimary" data-choice="${ready?'claim':'play'}">${ready?'Claim badge':won?'Keep exploring':log.found[0].length?'Continue quest':'Let’s go!'} ${icon(ready?'Medal':'ArrowRight',21)}</button>
      ${won?'<a class="link" href="#passport" data-choice="passport">See my badges '+icon('BookOpen',19)+'</a>':''}`
    $('.questPrimary',sheet).focus({preventScroll:true})
  }
  function open(){
    if(!shade.hidden)return
    pause()
    hint.hidden=toast.hidden=true
    $('.habCard').hidden=true
    stopReading()
    for(const item of popup.children)if(item!==shade)item.inert=true
    shade.hidden=false
    button.setAttribute('aria-expanded','true')
    drawSheet()
    if(!state.questIntro){
      state.questIntro=true
      save()
      if(stage!==-1)celebrateBadge('quest')
    }
    if(state.auto)speak(sheet.innerText)
  }
  function close(){
    shade.hidden=true
    for(const item of popup.children)item.inert=false
    button.setAttribute('aria-expanded','false')
    stopReading()
    canvas.focus({preventScroll:true})
  }
  on(shade,'click',event=>{
    const target=event.target.closest('button,a')
    if(!target&&event.target!==shade)return
    if(target?.dataset.choice==='claim'){
      if(stage!==-1||log.claimed)return
      log.claimed=true
      badgeCategory='3d'
      save()
      updateTracker()
      drawSheet()
      celebrateBadge()
      if(state.auto)speak('Badge earned! '+badge)
    }else if(target?.dataset.choice==='passport'){
      badgeCategory='3d'
      onNextPassport=true
    }else close()
  })
  on(button,'click',open)
  on(hint,'click',open)
  on(ability,'click',()=>{activate();canvas.focus({preventScroll:true})})
  on(shade,'keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
    if(e.key==='Tab'){
      const items=[...sheet.querySelectorAll('a,button')]
      const end=e.shiftKey?0:items.length-1
      if(document.activeElement===items[end]){
        e.preventDefault();items[items.length-1-end].focus()
      }
    }
  })
  updateTracker()
  hint.hidden=!!state.questIntro
  if(stage===-1&&!log.claimed)open()
  function collect(i){
    const goal=goals[stage],found=log.found[stage]
    found.push(i)
    save()
    if(found.length===goal.count){
      stage=questProgress(id).stage
      hint.hidden=true
      if(stage===-1)open()
      else inform('New quest! '+goals[stage].label,3000)
      celebrateBadge('quest')
    }else{
      inform(`${goal.label} · ${found.length}/${goal.count}`,1300)
      playEffect('find')
    }
    updateTracker()
  }
  return {
    get paused(){return !shade.hidden},
    get stage(){return stage},
    found:(s,i)=>log.found[s].includes(i),
    dismiss:()=>{hint.hidden=true},
    update(pos,yaw,active){
      if(stage===-1)return
      const spots=sites[stage]
      let distance=Infinity,angle=0,index
      for(let i=0;i<goals[stage].count;i++){
        if(log.found[stage].includes(i))continue
        const dx=spots[i][0]-pos.x,dz=spots[i][1]-pos.z,d=Math.hypot(dx,dz)
        if(d<distance){
          distance=d;index=i
          angle=Math.atan2(dx*Math.cos(yaw)-dz*Math.sin(yaw),-dz*Math.cos(yaw)-dx*Math.sin(yaw))
        }
      }
      arrow.style.transform='rotate('+angle+'rad)'
      const text=Math.ceil(distance)+' m'
      if(range.textContent!==text)range.textContent=text
      const inRange=stage===1&&distance<=(power==='scan'?3.8:2.55)
      if(inRange!==near){
        near=inRange
        ability.classList.toggle('nearStar',near)
        if(near)inform('Tap '+move+' here!',3800)
        else toast.hidden=true
      }
      if((stage===0&&distance<1.65)||(inRange&&active)){
        near=false
        ability.classList.remove('nearStar')
        collect(index)
      }
    }
  }
}
let onNextPassport=false
