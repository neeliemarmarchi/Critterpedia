// Location, landscape, and three neighbors. Each scene is a small, bounded diorama.
const habitats={
  octopus:['Pacific kelp forest','kelp','crab minnow fish'],
  cheetah:['Sunlit savanna','savanna','deer bird hare'],
  axolotl:['Xochimilco canals','pond','minnow beetle fish'],
  cobra:['Forest clearing','jungle','mouse bird butterfly'],
  shark:['Pacific coast','kelp','minnow jelly fish'],
  frog:['Rainforest floor','jungle','beetle butterfly bird'],
  shrimp:['Coral garden','reef','fish crab minnow'],
  croc:['Mangrove creek','mangrove','minnow crab fish'],
  dragon:['Komodo woodland','dry','deer bird beetle'],
  squid:['Twilight zone','deep','jelly lantern minnow'],
  arctic:['Arctic tundra','tundra','hare mouse owl'],
  bison:['Great Plains','prairie','hare bird mouse'],
  capy:['Riverbank meadow','river','bird butterfly beetle'],
  jaguar:['Rainforest trail','jungle','capy butterfly bird'],
  puffin:['North Atlantic','coast','fish jelly minnow'],
  hedgehog:['Wild garden','garden','beetle owl mouse'],
  fennec:['Sahara dunes','desert','beetle mouse hare'],
  giraffe:['Acacia grassland','savanna','deer bird butterfly'],
  ranger:['Bamboo forest','bamboo','bird butterfly mouse'],
  snow:['Rocky peaks','alpine','goat hare bird'],
  platypus:['Australian creek','pond','minnow beetle fish'],
  wombat:['Gum tree grove','dry','bird beetle butterfly'],
  emperor:['Antarctic sea ice','ice','emperor weddell emperor'],
  weddell:['Under the ice','polar','minnow krill emperor']
}
const neighborNotes={
  mouse:['Field mouse','Whiskers help a little rodent feel its way around rocks and grass.'],
  bird:['Songbird','A bird uses its tail to steer as it flies and to balance as it lands.'],
  hare:['Hare','Powerful back legs push a hare into long bounds.'],
  butterfly:['Butterfly','A butterfly can unroll a tiny tube to sip nectar from flowers.'],
  beetle:['Beetle','Look for a hard pair of wing covers. They protect the folded wings underneath.'],
  deer:['Deer','Watch those ears. They can turn toward a sound while the head stays still.'],
  owl:['Owl','An owl’s big eyes help it collect light when it’s dark.'],
  goat:['Mountain goat','Two toes on each foot can spread out on uneven rocks.'],
  crab:['Crab','A hard shell protects this animal. To grow bigger, it has to shed that shell.'],
  minnow:['Little fish','A line of tiny sensors along a fish’s side picks up movement in the water.'],
  fish:['Fin swimmer','Small fins help a fish steer and stop. The tail pushes it along.'],
  lantern:['Lanternfish','Tiny light organs help this fish glow in dim water.'],
  jelly:['Jellyfish','A jelly pulses its bell to move. Currents carry it along, too.'],
  krill:['Antarctic krill','These tiny relatives of shrimp gather in huge groups called swarms.'],
  emperor:['Emperor penguin','Emperor penguins use their stiff flippers like wings underwater.'],
  weddell:['Weddell seal','Seals rest on the ice and return to the water to find food.'],
  capy:['Capybara','This plant eater stays close to water so it can swim away from danger.']
}
const waters=['pond','reef','coast','deep','kelp','mangrove','polar']
const terrainTypes={
  // Ground, distant light, ground detail, things to discover
  kelp:[0xe8c387,0x4bcada,0xffdc9d,'kelp rock fan'],
  coast:[0xc5c29c,0x52b7d3,0xe6d8ab,'kelp rock shell'],
  reef:[0xffcf8c,0x37cddd,0xffe6af,'coral fan shell'],
  pond:[0xdfbc85,0x59c9bd,0xeed699,'weed rock log'],
  mangrove:[0xb39762,0x68c5aa,0xdfb878,'roots weed log'],
  deep:[0x34365f,0x163866,0x485682,'vent rock sponge'],
  polar:[0x99c7e0,0x358ab3,0xc4e4f3,'ice rock sponge'],
  tundra:[0xe8f5ff,0xa6dcfc,0xb6dcf5,'snow rock shrub'],
  alpine:[0xd8ebf8,0x99c7f5,0xfdfdfc,'rock snow shrub'],
  ice:[0xe9f9ff,0x89d2fa,0xafd8f4,'ice pool snow'],
  jungle:[0x87c868,0xa7e4cb,0xbadc75,'palm flower log'],
  river:[0x94d063,0x9fe5fb,0xb9e781,'tree pool flower'],
  bamboo:[0x8cc662,0xb7ebdc,0xb3d568,'bamboo log flower'],
  garden:[0x99cd61,0xc6e6ff,0xc5e87e,'tree flower log'],
  dry:[0xd4c066,0xffe3ad,0xf4d680,'tree rock shrub'],
  savanna:[0xf4bd59,0xffe4a2,0xffda71,'acacia shrub rock'],
  prairie:[0xd6c559,0x95dcff,0xf6dd7c,'shrub flower rock'],
  desert:[0xffbd63,0xffdfa5,0xffd683,'rock den shrub']
}
const objectNotes={
  rock:['Rock pile','Cracks between rocks are tiny shelters. What could hide in the smallest gap?'],
  shrub:['Low shrubs','Branches close to the ground can shelter small animals from wind.'],
  log:['Fallen log','Fungi and tiny animals break down old wood. Its nutrients go back into the soil.'],
  tree:['Leafy canopy','Leaves catch sunlight to make food. On the ground below, other animals can cool off in the shade.'],
  bamboo:['Bamboo grove','Bamboo looks like a tree, but it belongs to the grass family. Red pandas nibble its leaves.'],
  palm:['Rainforest palm','Big leaves catch sunlight. Rain can run down the leaves and drip to the forest floor.'],
  acacia:['Acacia tree','An acacia’s broad crown makes a shady resting place. Giraffes reach the leaves with their long tongues.'],
  flower:['Wildflowers','A visiting insect can pick up pollen on its body and carry it to another flower.'],
  den:['Underground den','A layer of sand overhead helps keep a fox’s bedroom cooler than the sunny surface.'],
  snow:['Snowdrift','Wind piles snow up in drifts. Air trapped in snow can help keep a burrow warm.'],
  ice:['Sea ice','Ocean water freezes at the surface. Tiny algae can grow on the underside of sea ice.'],
  pool:['Water’s edge','Animals visit the water to drink, cool off and look for food.'],
  kelp:['Kelp forest','Kelp is a giant seaweed. A part called a holdfast grips a rock so waves don’t wash it away.'],
  weed:['Water plants','Little fish hide between these leaves. In sunlight, the plants release oxygen into the water.'],
  logWater:['Sunken log','Tiny animals shelter under old wood in the water. A hungry swimmer might look here for lunch.'],
  roots:['Mangrove roots','A tangle of roots slows the water and gives baby fish places to hide.'],
  fan:['Sea fan','A sea fan is a colony of tiny coral animals. The fan shape catches food drifting by.'],
  coral:['Coral branches','Tiny animals called polyps build a hard skeleton. Over time their colonies can build a reef.'],
  shell:['Empty shell','A snail made this shell. After the snail is gone, a hermit crab might move in.'],
  sponge:['Sea sponge','A sponge is an animal that filters tiny bits of food from water passing through its body.'],
  vent:['Deep sea chimney','Warm water carrying minerals rises through cracks in the ocean floor. Minerals build a chimney.'],
  grass:['Grass','Grass grows from near its base. Many grasses can keep growing after an animal bites off the tips.']
}

function landscape(art,zone,water,register){
  const {ball,post,spike,pebble,group}=art
  const [soil,,light,features]=terrainTypes[zone]
  const polar=['tundra','ice','alpine','polar'].includes(zone)
  const dry=['dry','prairie','desert','savanna'].includes(zone)
  const things=features.split(' ')
  let seed=753
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  const land=group()
  const near=group()
  const obstacles=[]
  const circle=(n,fn)=>{for(let i=0;i<n;i++)fn(Math.cos(6.283*i/n),Math.sin(6.283*i/n),i)}
  const floor=water?['Underwater world','Look for a place to hide. Rocks and shadows give small swimmers cover.']:
    polar?['Frozen ground','White snow reflects sunlight. Which of your neighbors blends in here?']:
    zone==='desert'?['Sand dunes','Wind picks up grains of sand and drops them in piles called dunes.']:
    ['Animal trail','A path can form when many feet follow the same route through the plants.']
  land.userData.info=register(floor)
  post(land,soil,0,-.21,0,47,.2,47)
  // Soft, broken patches of color leave the middle clear for the player.
  for(let j=0;j<94;j++){
    const x=rnd()*31-15,z=rnd()*31-15,r=.39+rnd()*1.44
    ball(land,light,x,-.024,z,r,.027+rnd()*.012,r*(.23+.42*rnd()))
    if(j<60)for(let i=0;i<3;i++)pebble(land,polar?0xffffff:water?0xffe7c4:dry?0xc98b46:0x678d48,x+i*.24,.018,z+rnd()*.28,.05+rnd()*.086,.058,.085)
  }
  const distant=group(land)
  distant.userData.info=register(water?['Farther away','Water scatters light, so things in the distance can look hazy and blue.']:
    ['Beyond the trail','The distant hills mark the edge of this little habitat. Turn around to see what’s behind you.'])
  circle(24,(x,z,i)=>{
    const r=18+rnd()*5,h=(polar?5:2)+rnd()*(polar?6:3)
    if(polar){
      spike(distant,0x8eafd0,x*r,1,z*r,6,h,6)
      spike(distant,0xeaf9ff,x*r,1+h*.67,z*r,2.07,h*.34,2.07)
    }else ball(distant,water?0x469497:dry?0xc88649:0x498e63,x*r,-.5,z*r,6,h,6)
    if(!water&&i%2===0){
      const cloud=group(distant,x*17,4+rnd()*2,z*17)
      for(let j=-1;j<=1;j++)ball(cloud,0xfffdf0,j*1.17,-Math.abs(j)*.36,0,1.4,j?.53:.98,1.03)
    }
  })
  function plant(parent,what,x,z,size,rot=0){
    const p=group(parent,x,0,z)
    p.scale.setScalar(size)
    p.rotation.y=rot
    let note=objectNotes[what]
    if(water&&what==='log')note=objectNotes.logWater
    if(what==='pool'&&zone==='ice')note=['Breathing hole','A Weddell seal needs to reach the air. It scrapes ice away with its teeth to keep a hole open.']
    p.userData.info=register(note)
    const stone=polar?0x7993b2:dry?0xb96b40:water?0x526488:0x7c7463
    const greens=dry?[0x87aa36,0x58802a,0xb0be3b]:[0x40a84a,0x126940,0x7bd345]
    const shade=(w,d)=>ball(p,polar?0xa5cfe6:water?zone==='deep'?0x222449:0x937d6a:dry?0xc89446:0x568e45,0,.014,0,w,.022,d)
    if(what==='tree'||what==='acacia'||what==='palm'){
      const acacia=what==='acacia',palm=what==='palm'
      shade(1.18,.88)
      post(p,0x85472b,0,1.49,0,.232,1.57,.24,-.06)
      circle(7,(u,v,j)=>{
        const limb=group(p,0,palm?2.94:2.29,0)
        limb.rotation.y=j*6.283/7
        if(palm)ball(limb,greens[j%3],1.04,j%2*.45,0,1.399,.154,.48,-.35+j%2*.45)
        else{
          post(limb,0x85472b,.56,.29,0,.098,.836,.124,-.91)
          ball(limb,greens[j%3],acacia?1.26:.824,.85+rnd()*.39,0,1.36,acacia?.495:1.19,1.066)
        }
      })
      ball(p,greens[2],0,palm?3.21:3.81,0,1.288,palm?.38:acacia?.55:1.185,1.21)
    }else if(what==='rock'||what==='snow'||what==='ice'){
      shade(1.12,.85)
      for(let i=-1;i<=1;i++){
        const h=i?.49:what==='ice'?1.692:.997
        const c=what==='snow'?0xf9fdff:what==='ice'?0x80e1ff:stone
        pebble(p,c,i*.651,h*.33,i*.191,.663,h,.693,i*.36)
        if(polar&&what!=='snow')ball(p,0xedfcff,i*.651,h*.967,i*.191,.521,h*.23,.533)
      }
    }else if(what==='coral'||what==='fan'){
      shade(.881,.59)
      const branch=what==='fan'?0xf35289:0xff592e
      for(let i=-2;i<=2;i++){
        const arm=group(p,i*.212,.092,rnd()*.317)
        arm.rotation.z=-i*.305
        const h=.77-.066*Math.abs(i)
        post(arm,branch,0,h,0,.121,h,.123)
        ball(arm,0xff9477,0,h*2,0,.125)
        for(const side of [-1,1]){
          post(arm,branch,side*.106,h*1.2,0,.077,.295,.078,-side*.453)
          ball(arm,0xffa878,side*.234,h*1.2+.258,0,.08)
        }
      }
    }else if(what==='sponge'||what==='vent'){
      shade(.9,.67)
      for(let i=-1;i<=1;i++){
        const h=i?.49:.79,c=what==='vent'?0x615678:0xcc61d7
        post(p,c,i*.369,h,0,.198,h,.21)
        ball(p,0x57265c,i*.369,2*h,0,.152,.019,.163)
      }
    }else if(what==='pool'||what==='den'){
      if(what==='den')ball(p,0xcc843c,0,0,0,1.02,.683,.714)
      ball(p,what==='den'?0x532c28:0x27a7cf,0,.021,what==='den'?.551:0,.99,what==='den'?.445:.043,.667)
      if(what==='pool')for(let j=-1;j<=1;j++)ball(p,0xbbfaff,j*.29,.061,j*.23,.242,.009,.038)
    }else if(what==='log'||what==='roots'){
      shade(1.23,.44)
      if(what==='log'){
        post(p,0x79462e,0,.273,0,.327,1.13,.327,1.57)
        ball(p,0xffbe72,1.12,.286,0,.039,.305,.301)
        post(p,0x7d4c36,.22,.54,0,.107,.351,.098,-.382)
      }else circle(6,(u,v,i)=>{
        const stem=group(p,0,1.71,0)
        stem.rotation.y=i*1.047
        post(stem,0x804326,.53,-.84,0,.13,1.176,.136,.563)
        post(p,0x78432b,0,2.751,0,.281,1.091,.276)
      })
    }else if(what==='bamboo'||what==='kelp'){
      shade(.92,.72)
      const aquatic=what==='kelp'
      for(let i=-1;i<=1;i++){
        const stem=group(p,i*.31,0,i*.19)
        stem.rotation.z=-i*.187
        const h=aquatic?2.73+rnd():4+rnd()
        post(stem,aquatic?0x328349:0x8dc229,0,h/2,0,.082,h/2,.083)
        for(let j=1;j<=6;j++){
          const dir=j%2?1:-1
          ball(stem,greens[(j+1)%3],dir*.256,j*h/6,0,aquatic?.53:.432,.115,.175,dir*.861)
          if(!aquatic)post(stem,0x457335,0,h*j/6,0,.093,.033,.096)
        }
      }
    }else if(what==='shell'){
      shade(.68,.39)
      for(let j=-3;j<=3;j++)ball(p,j%2?0xffb39c:0xffebc9,j*.109,.324,0,.112,.418,.186,-j*.277)
    }else{
      const h=what==='grass'?.37:what==='weed'?1.37:.67
      if(what!=='grass')shade(.67,.46)
      circle(8,(u,v,j)=>{
        const leaf=group(p)
        leaf.rotation.y=j*.785
        ball(leaf,what==='grass'&&dry?0xc79928:greens[j%3],.21,h*.347,0,.11,h*(.44+rnd()*.21),.077,-.634)
      })
      if(what==='flower')for(let j=-1;j<=1;j++){
        const bud=group(p,j*.357,.72-rnd()*.23,.199)
        post(bud,0x2f8037,0,-.286,0,.037,.34,.037)
        circle(6,(u,v)=>ball(bud,j?0xff6688:0xfff9dc,u*.128,v*.128,0,.092))
        ball(bud,0xffba19,0,0,.043,.107)
      }
    }
    if(parent===near){
      obstacles.push({p,x,z,size,canopy:['acacia','palm','tree'].includes(what),solid:!['flower','pool','shell','shrub','weed','grass'].includes(what)})
    }
  }
  circle(24,(u,v,i)=>plant(near,things[i%3],u*12,v*12,1.12+rnd()*.9,-i*.21))
  circle(14,(u,v,i)=>plant(near,things[(i+2)%3],u*7.64,v*7.64,.7+rnd()*.55,-i*.45))
  ;[[-2.22,-1.95,0,1.08],[2.04,-1.27,1,.86],[-1.31,.58,2,.55],[1.58,.917,2,.46],[.44,-4.6,1,.68],[-4.68,2.5,1,.95],[4.69,2.21,0,1.1],[-3.51,-4.49,1,.86],[3.93,-4.58,2,.91],[1.22,5.7,0,.8]].forEach(([x,z,i,s])=>plant(near,things[i],x,z,s,x*.4))
  if(!polar&&zone!=='deep')for(let i=0;i<52;i++){
    const x=rnd()*21-10,z=rnd()*21-10
    if(Math.abs(x)<1.2&&z>0)continue
    plant(land,water?'weed':'grass',x,z,water?.19+rnd()*.32:.55+rnd()*.82)
  }
  art.batch(land,false,true)
  art.batch(near,true,true)
  return obstacles
}

let libraryReady
function loadRenderer(){
  if(window.THREE)return Promise.resolve(window.THREE)
  return libraryReady??=new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    tag.src='assets/three.min.js'
    tag.onload=()=>resolve(window.THREE)
    tag.onerror=()=>{libraryReady=null;tag.remove();reject(new Error('3D library unavailable'))}
    document.head.append(tag)
  })
}
async function openHabitat(a){
  const [name,zone,neighbors]=habitats[a.id]
  const water=waters.includes(zone)
  const move=water?'Swim':a.id==='cobra'?'Slither':a.id==='frog'?'Hop':'Walk'
  modal(`<canvas tabindex="0" aria-label="Explore as ${a.name}. Use the joystick or arrow keys to move. Drag to look around, or press Q and E."></canvas>
    <div class="habTop">
      <div class="habName">${icon(water?'Waves':'Trees',26)}<div><h2 id="dialogTitle">${name}</h2><span>${a.name}</span></div></div>
      <button type="button" data-act="close" class="leaveHab">${icon('X',19)} Exit</button>
    </div>
    <div class="habLoad" role="status">Opening your habitat…</div>
    <div class="habCard" role="status"><strong></strong><p></p><button aria-label="Dismiss fact">${icon('X',18)}</button></div>
    <div class="stickZone">
      <div class="stick" role="group" aria-label="Movement joystick">
        <i></i><i></i><i></i><i></i><span>${icon(water?'Waves':'PawPrint',25)}</span>
      </div>
      <strong>${move}</strong>
    </div>
    <button class="habDiscover" aria-label="Discover a habitat fact">${icon('Search',21)} Discover</button>
    <div class="habTurns">
      ${water?`<div><button aria-label="Swim up" data-depth="1">${icon('ArrowUp')}</button><button aria-label="Swim down" data-depth="-1">${icon('ArrowDown')}</button></div>`:''}
      <div><button aria-label="Look left" data-turn="-1">${icon('RotateCcw')}</button><button aria-label="Look right" data-turn="1">${icon('RotateCw')}</button></div>
    </div>`,'habitat')
  const canvas=$('canvas',popup)
  const close=new AbortController()
  let dispose
  exitHabitat=()=>{close.abort();dispose?.()}
  try{
    const T=await loadRenderer()
    if(close.signal.aborted)return
    dispose=runHabitat(T,canvas,a,zone,water,neighbors.split(' '),close.signal)
    $('.habLoad').hidden=true
    canvas.focus({preventScroll:true})
  }catch(error){
    if(close.signal.aborted)return
    console.warn('Habitat could not start',error)
    $('.habLoad').textContent='3D needs WebGL. Try opening Critterpedia in a browser with graphics enabled. Your stamp is safe.'
    popup.classList.add('habError')
  }
}

function runHabitat(T,canvas,a,zone,water,neighbors,signal){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(46,1,.15,64)
  const on=(element,event,fn)=>element.addEventListener(event,fn,{signal})
  const still=quietMotion()
  const [,sky]=terrainTypes[zone]
  const background=new T.Color(sky)
  scene.background=background
  scene.fog=new T.Fog(sky,water?8:11,water?22:29)
  scene.add(new T.HemisphereLight(0xfffaff,water?0xbde5ff:0xffd0af,1.87))
  const sun=new T.DirectionalLight(0xfff4dc,2.08)
  sun.position.set(-6,10,4)
  scene.add(sun)
  // A gradual sky/water gradient above the horizon.
  const dome=new T.Mesh(new T.SphereGeometry(42,24,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{low:{value:background},high:{value:new T.Color(water?(zone==='deep'?0x1166a1:0xb9fff9):0x309cea)}},
    vertexShader:'varying float h; void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 low;uniform vec3 high;varying float h;void main(){gl_FragColor=vec4(mix(low,high,smoothstep(-0.08,0.39,h)),1.);\n#include <colorspace_fragment>\n}'
  }))
  scene.add(dome)
  const art=habitatArt(T,scene)
  const notes=new Map()
  function register(note){notes.set(note[0],note);return note}
  const obstacles=landscape(art,zone,water,register)
  const cast=art.group()
  const actor=makeCritter(art,a.id)
  cast.add(actor.root)
  actor.root.userData.info=register([a.name,a.facts[0][1]])
  const pos=actor.root.position
  pos.set(0,water?.61:0,2.69)
  actor.root.rotation.y=-.49
  const shadowGeometry=new T.CircleGeometry(1,24)
  const shadowMaterial=new T.MeshBasicMaterial({color:0x182444,transparent:true,opacity:water?.17:.235,depthWrite:false})
  function shadow(radius){
    const mesh=new T.Mesh(shadowGeometry,shadowMaterial)
    mesh.rotation.x=-Math.PI/2
    mesh.scale.set(radius,radius*.79,1)
    scene.add(mesh)
    return mesh
  }
  const playerShadow=shadow(.772)
  const friends=neighbors.map((id,i)=>{
    const buddy=makeCritter(art,id)
    cast.add(buddy.root)
    const little=['butterfly','beetle','mouse','krill'].includes(id)
    const airborne=['butterfly','bird','owl'].includes(id)
    const elevated=water?!['crab','beetle'].includes(id):airborne
    const size=little?.41:id==='emperor'?.68:.58
    buddy.root.scale.multiplyScalar(size)
    buddy.root.userData.info=register(neighborNotes[id])
    if(zone==='tundra'&&id==='mouse')buddy.root.userData.info=register(['Lemming','This small rodent can tunnel underneath the snow.'])
    if(zone==='savanna'&&id==='deer')buddy.root.userData.info=register(['Antelope','Antelopes graze or browse on plants. Long legs help them run across the savanna.'])
    if(zone==='alpine'&&id==='goat')buddy.root.userData.info=register(['Ibex','Split hooves give this wild goat a grip on steep mountain ledges.'])
    const [x,z]=[[-1.58,-2.84],[2.58,-3.54],[.37,-5.94]][i]
    return {...buddy,id,mark:shadow(size*.74),x,z,y:elevated?(i===0?1.41:i===1?1.93:1.26):0}
  })
  art.batch(cast,true)
  const bubbles=[]
  if(water){
    const ring=new T.RingGeometry(.84,1,16)
    const glass=new T.MeshBasicMaterial({color:0xe3ffff,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false})
    for(let j=0;j<45;j++){
      const b=new T.Mesh(ring,glass)
      b.position.set(Math.sin(j*17.7)*(2+j%7),(j*1.717)%6,Math.cos(j*17.7)*(2+j%7))
      b.scale.setScalar(.024+(j%7)*.009)
      scene.add(b);bubbles.push(b)
    }
  }
  let redraw=true
  let yaw=0,pitch=.296,depth=pos.y,elapsed=0,stride=0,last=0,raf,drag
  const card=$('.habCard'),stick=$('.stick'),thumb=$('span',stick)
  const keys=new Set(),joy={x:0,z:0,pointer:null}
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
  function show([title,body],speakIt=true){
    stopReading()
    card.hidden=false
    $('strong',card).textContent=title
    $('p',card).textContent=body
    if(state.auto&&speakIt)speak(title+'. '+body)
  }
  const help=['Look around!','Drag to turn. Tap to discover.']
  show(help,false)
  let hint=true,noteIndex=0
  function startMoving(){
    redraw=true
    if(hint){card.hidden=true;hint=false}
  }
  on($('button',card),'click',()=>{card.hidden=true;stopReading()})
  on($('.habDiscover'),'click',()=>{
    hint=false
    const all=[...notes.values()]
    show(all[noteIndex++%all.length])
  })
  for(const b of popup.querySelectorAll('[data-turn]'))on(b,'click',()=>{
    yaw-=Number(b.dataset.turn)*Math.PI/4
    startMoving()
  })
  for(const b of popup.querySelectorAll('[data-depth]'))on(b,'click',()=>{
    depth=clamp(depth+Number(b.dataset.depth)*.65,.13,2.73)
    startMoving()
  })
  function steer(e){
    if(e.pointerId!==joy.pointer)return
    const rect=stick.getBoundingClientRect()
    const dx=e.clientX-rect.x-rect.width/2,dz=e.clientY-rect.y-rect.height/2
    const radius=rect.width*.305
    const m=Math.max(radius,Math.hypot(dx,dz))
    joy.x=dx/m;joy.z=dz/m
    thumb.style.transform='translate('+joy.x*radius+'px,'+joy.z*radius+'px)'
  }
  function center(){
    joy.x=joy.z=0;joy.pointer=null
    thumb.style.transform=''
  }
  on(stick,'pointerdown',e=>{
    if(joy.pointer!==null)return
    e.preventDefault()
    joy.pointer=e.pointerId
    stick.setPointerCapture(e.pointerId)
    startMoving()
    steer(e)
  })
  on(stick,'pointermove',steer)
  for(const event of ['lostpointercapture','pointerup','pointercancel'])on(stick,event,e=>{
    if(e.pointerId===joy.pointer)center()
  })
  on(window,'blur',()=>{keys.clear();center();drag=null})
  on(document,'visibilitychange',()=>{if(document.hidden){keys.clear();center();drag=null}})
  on(window,'keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return
    const k=e.key.toLowerCase()
    if(!['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d','q','e'].includes(k))return
    e.preventDefault();startMoving();keys.add(k)
  })
  on(window,'keyup',e=>keys.delete(e.key.toLowerCase()))
  const ray=new T.Raycaster()
  function inspect(x,y){
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(x-rect.x)/rect.width-1,y:1-2*(y-rect.y)/rect.height},camera)
    const hits=ray.intersectObjects(scene.children.filter(m=>m.isInstancedMesh),false)
    const hit=hits.find(h=>h.object.userData.labels[h.instanceId])
    hint=false
    show(hit?hit.object.userData.labels[hit.instanceId]:water?['Drifting bubbles','Air bubbles rise because air is less dense than water.']:['Look up','Clouds form when water vapor cools into tiny drops of water or crystals of ice.'])
  }
  on(canvas,'pointerdown',e=>{
    if(drag)return
    drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId,moved:false}
    canvas.setPointerCapture(e.pointerId)
  })
  on(canvas,'pointermove',e=>{
    if(e.pointerId!==drag?.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved&&Math.hypot(dx,dy)<6)return
    drag.moved=true;startMoving()
    yaw=drag.yaw-dx*.009
    pitch=clamp(drag.pitch-dy*.006,.1,.88)
  })
  on(canvas,'pointerup',e=>{
    if(e.pointerId!==drag?.id)return
    if(!drag.moved)inspect(e.clientX,e.clientY)
    drag=null
  })
  on(canvas,'lostpointercapture',e=>{if(e.pointerId===drag?.id)drag=null})
  function resize(){
    redraw=true
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    camera.aspect=w/h
    camera.fov=clamp(45/Math.max(.82,camera.aspect*1.43),36,51)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8,Math.sqrt(1800000/(w*h))))
    renderer.setSize(w,h,false)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  const down=(k,k2)=>Number(keys.has(k)||keys.has(k2))
  const aim=new T.Vector3()
  function frame(now){
    const dt=last?Math.min(.06,(now-last)/1000):0
    last=now
    if(still&&!redraw&&keys.size===0&&joy.pointer===null&&!drag){
      raf=requestAnimationFrame(frame);return
    }
    redraw=false
    if(!still)elapsed+=dt
    yaw+=dt*2*(down('q')-down('e'))
    const cx=Math.cos(yaw),sx=Math.sin(yaw)
    const x=joy.x+down('d','arrowright')-down('a','arrowleft')
    const z=joy.z+down('s','arrowdown')-down('w','arrowup')
    const power=Math.min(1,Math.hypot(x,z))
    const turn=(x*cx+z*sx),forward=(z*cx-x*sx)
    if(power>.025){
      const rate=dt*(water?2.37:2.81)/Math.max(1,Math.hypot(x,z))
      pos.x+=turn*rate;pos.z+=forward*rate
      let angle=Math.atan2(turn,forward)-actor.root.rotation.y
      actor.root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(still?1:Math.min(1,dt*14))
      stride+=dt*power*(water?4.2:8)
      for(const {solid,x,z,size} of obstacles){
        if(!solid||Math.hypot(x,z)>9)continue
        const dx=pos.x-x,dz=pos.z-z,d=Math.hypot(dx,dz)
        const radius=.5+size*.48
        if(d<radius&&d>.0001){
          pos.x=x+dx*radius/d;pos.z=z+dz*radius/d
        }
      }
      const r=Math.max(1,Math.hypot(pos.x,pos.z)/6.54)
      pos.x/=r;pos.z/=r
    }
    pos.y+=(depth-pos.y)*(still?1:Math.min(1,dt*6))
    const bob=water?.063*Math.sin(elapsed*2.22):0
    actor.pose(stride+elapsed*.96,still?0:Math.max(water?.36:.044,power),bob)
    playerShadow.position.set(pos.x,.067,pos.z)
    friends.forEach((b,i)=>{
      const t=elapsed*(.39+i*.07)+i*2.77
      const r=.51+i*.23
      b.root.position.set(b.x+Math.cos(t)*r,b.y+(b.y?.12*Math.sin(t*4):0),b.z+Math.sin(t)*r)
      b.root.rotation.y=-t
      if(b.id==='emperor'&&water)b.root.rotation.x=1.18
      b.pose(elapsed*4.2+i,still?0:.6,0)
      b.mark.position.set(b.root.position.x,.064,b.root.position.z)
    })
    const dist=clamp(5.48/Math.max(.71,camera.aspect*1.43),6.17,8.25)
    aim.set(pos.x,pos.y+(canvas.clientHeight<720?.81:1.006),pos.z)
    camera.position.set(pos.x+sx*dist*Math.cos(pitch),aim.y+dist*Math.sin(pitch),pos.z+cx*dist*Math.cos(pitch))
    camera.lookAt(aim)
    dome.position.copy(camera.position)
    for(const {p,x,z,size,canopy} of obstacles){
      const dx=x-pos.x,dz=z-pos.z
      const along=dx*sx+dz*cx,across=dx*cx-dz*sx
      // Keep foreground scenery from covering the player or the camera.
      const inWay=along>.2&&along<dist+(canopy?3:1.2)&&Math.abs(across)<size*(canopy?2.64:1.27)+.58
      p.scale.setScalar(inWay?.00001:size)
    }
    for(const b of bubbles){
      if(!still)b.position.y=(b.position.y+dt*.39)%6
      b.quaternion.copy(camera.quaternion)
    }
    art.sync()
    renderer.render(scene,camera)
    raf=requestAnimationFrame(frame)
  }
  frame(performance.now())
  return ()=>{
    cancelAnimationFrame(raf)
    observer.disconnect()
    const release=new Set()
    scene.traverse(obj=>{
      if(obj.isInstancedMesh)obj.dispose()
      if(obj.geometry)release.add(obj.geometry)
      if(obj.material)release.add(obj.material)
    })
    release.forEach(resource=>resource.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
  }
}
