// Location, landscape, and three neighbors. Quest trails use the same wildlife and plants as the scene.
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

// The walkable center stays level. Beyond it, rolling ridges hide the edge.
const roamRadius=14.4
function habitatFloor(T,scene,zone,water){
  const [soil,,light]=terrainTypes[zone]
  const night=zone==='deep'
  const ground=new T.Mesh(new T.PlaneGeometry(96,96),new T.ShaderMaterial({
    uniforms:{
      mist:{value:scene.fog.color},soil:{value:new T.Color(soil)},light:{value:new T.Color(light)},
      wet:{value:water&&!night?1:0},time:{value:0}
    },
    vertexShader:`varying vec2 ground;
      void main(){
        ground=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 ground;
      uniform vec3 soil,light,mist;
      uniform float wet,time;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 p=ground;
        float n=noise(p*.48)*.62+noise(p*1.3)*.26+noise(p*3.3)*.12;
        float trail=1.-smoothstep(.75,2.2,abs(p.x+sin(p.y*.46)*1.65+1.5*(n-.5)));
        float grain=hash(floor(p*110.));
        vec3 base=mix(soil*.81,light,smoothstep(.29,.79,n)*.85+trail*.28);
        base*=.88+.085*grain+.14*noise(p*7.);
        if(wet>.5){
          vec2 q=p*1.55+noise(p*.79+time*.1)*1.74;
          float ripples=sin(q.x*2.4+time*.36+cos(q.y*2.1))+sin(q.y*2.9+cos(q.x*2.-time*.38));
          base=mix(base,vec3(.067,.41,.46),.26)+vec3(.16,.22,.18)*pow(1.-abs(ripples)*.5,11.);
        }
        float depth=gl_FragCoord.z/gl_FragCoord.w;
        base=mix(base,mist,smoothstep(6.,wet>.5?20.:29.,depth));
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`
  }))
  ground.rotation.x=-Math.PI/2
  scene.add(ground)
  return ground
}

// Soft contact shadows on the floor are batched independently of the foliage.
function softShadows(T,scene,spots){
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 circle;
      void main(){circle=position.xy;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 circle;
      void main(){
        float haze=1.-smoothstep(8.,18.,gl_FragCoord.z/gl_FragCoord.w);
        gl_FragColor=vec4(.055,.12,.17,.33*haze*(1.-smoothstep(.16,1.,length(circle))));
      }`
  })
  const shades=new T.InstancedMesh(new T.PlaneGeometry(2,2),material,spots.length)
  const node=new T.Object3D()
  node.rotation.x=-Math.PI/2
  spots.forEach(([x,z,w,d],i)=>{
    node.position.set(x,.012,z)
    node.scale.set(w,d,1)
    node.updateMatrix()
    shades.setMatrixAt(i,node.matrix)
  })
  scene.add(shades)
}
function landscape(T,scene,art,zone,water,register,goal,sites){
  const {ball,post,pebble,group,form,blade}=art
  const features=terrainTypes[zone][3]
  const polar=['tundra','ice','alpine','polar'].includes(zone)
  const dry=['dry','prairie','desert','savanna'].includes(zone)
  const things=features.split(' ')
  let seed=753+zone.charCodeAt(1)
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  const land=group(),near=group()
  const obstacles=[],shades=[]
  const circle=(n,fn)=>{for(let i=0;i<n;i++)fn(Math.cos(6.283*i/n),Math.sin(6.283*i/n),i)}
  const floor=water?['Underwater world','Look for a place to hide. Rocks and shadows give small swimmers cover.']:
    polar?['Frozen ground','White snow reflects sunlight. Which of your neighbors blends in here?']:
    zone==='desert'?['Sand dunes','Wind picks up grains of sand and drops them in piles called dunes.']:
    ['Animal trail','A path can form when many feet follow the same route through the plants.']
  land.userData.info=register(floor)
  const ground=habitatFloor(T,scene,zone,water)
  const distant=group(land)
  distant.userData.info=register(water?['Farther away','Water scatters light, so things in the distance can look hazy and blue.']:
    ['Beyond the trail','The distant hills mark the edge of this habitat. Turn around to see what’s behind you.'])
  // Stagger ridges in two layers to break up the skyline.
  circle(46,(x,z,i)=>{
    const r=24+rnd()*5+(i%2)*6,h=(polar?5:2)+rnd()*(polar?8:6)
    const grey=polar?0x7893b0:water?0x275b77:dry?0xb56641:0x306c59
    const ridge=form(distant,grey,[[0,1,1],[.34,.86,.71,0,.09],[.66,.54,.45,.08,.06],[.92,.26,.24,-.07,.19],[1,.004,.004,0,.27]],'',12)
    ridge.position.set(x*r,-.6,z*r)
    ridge.scale.set(5+rnd()*4,6,h)
    ridge.rotation.set(-Math.PI/2,i*2.42,0,'YXZ')
    if(polar)ball(distant,0xeaf9ff,x*r,h*.856,z*r,2.17,h*.187,1.93,.12)
    if(!water&&i%3===0){
      const cloud=group(distant,x*21,5+rnd()*4,z*21)
      for(let j=-2;j<=2;j++)ball(cloud,0xfffdf0,j*1.17,-Math.abs(j)*.268,0,1.724,.52+rnd()*.63,1.37)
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
    const shade=(w,d)=>shades.push([x,z,w*size*1.55,d*size*1.63])
    if(what==='tree'||what==='acacia'||what==='palm'){
      const acacia=what==='acacia',palm=what==='palm'
      shade(1.58,1.23)
      circle(6,(u,v,i)=>{
        const sprig=group(p,u*.417,0,v*.417)
        sprig.rotation.y=i*1.72
        blade(sprig,greens[i%3],0,0,0,.112,.31+i*.035,.145,0,.58)
      })
      const trunk=form(p,0x82442b,[[-.08,.443,.382],[.42,.281,.263,0,-.086],[1.31,.201,.211,.044],[2.14,.168,.152,0,.12],[3.24,.091,.124]])
      trunk.rotation.x=-Math.PI/2
      circle(5,(u,v,j)=>ball(p,0x804329,u*.262,.144,v*.262,.118,.412,.12,-u*.88,v*.86))
      circle(7,(u,v,j)=>{
        const limb=group(p,0,palm?2.94:2.29,0)
        limb.rotation.y=j*6.283/7
        if(palm){
          blade(limb,greens[j%3],0,0,0,.472,1.906,.89,0,.879+j%2*.32)
          blade(limb,greens[(j+1)%3],0,0,0,.397,1.45,.51,0,.39+j%2*.34)
        }
        else{
          post(limb,0x85472b,.56,.29,0,.098,.836,.124,-.91)
          for(let k=0;k<4;k++){
            const leaf=pebble(limb,greens[(j+k)%3],(acacia?1.21:.83)+rnd()*.84,.68+rnd()*.57,rnd()*.98-.49,.83+rnd()*.54,acacia?.28+rnd()*.21:.82+rnd()*.35,.79+rnd()*.18)
            leaf.rotation.y=j*.63
          }
        }
      })
      ball(p,greens[2],0,palm?3.21:3.81,0,1.288,palm?.38:acacia?.55:1.185,1.21)
    }else if(what==='rock'||what==='snow'||what==='ice'){
      shade(1.12,.85)
      for(let i=-1;i<=1;i++){
        const h=i?.49:what==='ice'?1.692:.997
        const c=what==='snow'?0xf9fdff:what==='ice'?0x80e1ff:stone
        pebble(p,c,i*.651,h*.29,i*.191,.663,h,.693,i*.36).rotation.y=rnd()*6
        if(!polar&&zone!=='desert'){
          for(let j=0;j<4;j++)blade(p,greens[j%3],i*.687,.01,.562,.096,.23+rnd()*.47,.18,(j-2)*.53)
        }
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
        for(let i=-1;i<=1;i+=2)for(let j=0;j<5;j++){
          const r=(.312-j*.063)*(i>0?.84:1)
          ball(p,j%2?0xb56b41:0xffc383,i*(1.13+j*.006),.276,0,.013,r,r)
        }
        for(let j=0;j<5;j++)ball(p,greens[j%3],-.74+j*.12,.562,.054,.151,.089,.163)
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
        if(aquatic){
          const kelp=form(stem,0x267951,[[0,.062,.051],[1,.051,.052,0,.12],[2,.061,.051,0,-.112],[3,.035,.03,0,.056],[4,.01,.01,0,.089]])
          kelp.rotation.x=-Math.PI/2
          kelp.scale.z=h/4
        }else post(stem,0x8dc229,0,h/2,0,.082,h/2,.083)
        for(let j=1;j<=6;j++){
          const dir=j%2?1:-1
          blade(stem,aquatic?[0x248747,0x78c445,0x39a355][j%3]:greens[(j+1)%3],0,j*h/6,0,aquatic?.169:.112,aquatic?1.07:.756,.162,-dir*.79,j%3*.29)
          if(aquatic)ball(stem,0xbecc49,dir*.098,j*h/6+.086,0,.084,.129,.083)
          if(!aquatic)post(stem,0x457335,0,h*j/6,0,.093,.033,.096)
        }
      }
    }else if(what==='shell'){
      shade(.68,.39)
      for(let j=-3;j<=3;j++)ball(p,j%2?0xffb39c:0xffebc9,j*.109,.324,0,.112,.418,.186,-j*.277)
    }else{
      const h=what==='weed'?1.37:.67
      shade(.67,.46)
      if(what==='weed'&&zone==='pond'){
        for(let i=0;i<3;i++){
          const stem=group(p,i*.16-.162,0,-.22)
          stem.rotation.z=.21-.16*i
          const ribbon=form(stem,i%2?0x329463:0x238060,[[0,.071,.046],[.51,.113,.04,0,.092],[1.13,.12,.039,.083,-.076],[1.85,.066,.037,-.057,.124],[2.51,.01,.005,0,.091]],'',10)
          ribbon.rotation.x=-Math.PI/2
          ribbon.scale.z=.73+i*.19
        }
      }
      circle(8,(u,v,j)=>{
        const leaf=group(p)
        leaf.rotation.y=j*.785
        blade(leaf,water?[0x117d65,0x2aa678,0x6fbe58][j%3]:greens[j%3],0,0,0,.132,h*(.71+rnd()*.56),.192,0,.21+rnd()*.87)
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
  // Put fixed quest sites first. Reserve space around them and the spawn.
  const reserved=[[0,2.69],...sites.flat()]
  for(let i=0;i<goal.count;i++){
    const [x,z]=sites[1][i]
    plant(near,goal.kind,x,z,goal.kind==='acacia'?.96:1.16,rnd()*6)
  }
  for(let i=0;i<47;i++){
    const a=i*2.4,r=16.3+rnd()*3.5
    plant(near,things[i%3],Math.cos(a)*r,Math.sin(a)*r,1.15+rnd()*1.23,-a)
  }
  const cluster=(x,z,kind,size,rot)=>{
    if(reserved.some(([u,v])=>Math.hypot(x-u,z-v)<1.72*size+.66))return
    plant(near,kind,x,z,size,rot)
    reserved.push([x,z])
  }
  ;[[-2.62,-1.94,0,1.13],[2.31,-1.68,1,.98],[-1.77,.69,2,.6],[2.1,1.26,2,.66],[-4.58,2.6,1,.92],[4.69,2.21,0,1.1],[-3.91,-5.4,1,.9],[3.93,-4.58,2,.91],[1.22,5.9,0,.82]].forEach(([x,z,i,s])=>cluster(x,z,things[i],s,x*.4))
  for(let i=0;i<130;i++){
    const a=rnd()*6.28,r=5.35+rnd()*9.56
    cluster(Math.sin(a)*r,Math.cos(a)*r,things[i%3],.56+rnd()*.71,rnd()*6.28)
  }
  // Clumps of ground cover and little flurries of stones trace the path.
  for(let j=0;j<245;j++){
    const x=rnd()*32-16,z=rnd()*32-16
    if(Math.hypot(x,z-2.69)<1.6||(Math.abs(x-Math.sin(z*.46)*1.65)<1.15&&rnd()<.87))continue
    const scale=.38+rnd()*.94
    if(j%3===0||polar||zone==='deep'){
      const color=polar?0xf2feff:zone==='deep'?0x696696:water?0xdcc9a4:dry?0xc38f51:0x8ba264
      for(let k=0;k<3;k++){
        const s=(.062+rnd()*.118)*scale
        pebble(land,color,x+rnd()*.61,.018,z+rnd()*.33,s,s*.63,s*.72,rnd())
      }
    }else{
      const grass=group(land,x,0,z)
      grass.userData.info=register(water?objectNotes.weed:objectNotes.grass)
      grass.rotation.y=rnd()*6.28
      for(let k=-2;k<=2;k++){
        const c=water?[0x127e70,0x35bf82,0x6ace74]:dry?[0xc89925,0xe0ad34,0xf7ce65]:[0x429246,0x67b744,0x98ca45]
        blade(grass,c[(k+2)%3],k*.053,0,rnd()*.134,.049*scale,(.18+rnd()*.306)*scale,.14*scale,-k*.41)
      }
      if(!water&&j%5===0)for(let k=0;k<3;k++)ball(grass,k?0xffec94:0xfff9e3,k*.12-.13,.19+rnd()*.07,.08,.061,.053,.064)
    }
  }
  art.batch(land,false,true)
  art.batch(near,true,true)
  softShadows(T,scene,shades)
  return {obstacles,ground,floor}
}

// A gold star and a white border stay legible against snow, leaves and water.
function trailMarkers(T,scene,art,cast,register,goals,water,shadow,sites){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d')
  ctx.translate(64,59)
  ctx.beginPath()
  for(let i=0;i<10;i++){
    const a=i*.62831853,r=i%2?27:49
    ctx.lineTo(Math.sin(a)*r,-Math.cos(a)*r)
  }
  ctx.closePath()
  ctx.lineJoin='round'
  ctx.strokeStyle='#653916'
  ctx.lineWidth=19
  ctx.stroke()
  ctx.strokeStyle='white'
  ctx.lineWidth=13
  ctx.stroke()
  const gold=ctx.createLinearGradient(0,-40,0,43)
  gold.addColorStop(0,'#fff179')
  gold.addColorStop(1,'#ff9909')
  ctx.fillStyle=gold
  ctx.fill()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const badge=new T.SpriteMaterial({map,depthWrite:false,transparent:true,fog:false})
  const markers=[]
  const wildlife=[]
  for(let i=0;i<goals[0].count;i++){
    const id=goals[0].kind,b=makeCritter(art,id)
    const airborne=['bird','butterfly'].includes(id)
    const little=['beetle','krill','butterfly'].includes(id)
    const [x,z]=sites[0][i]
    const y=airborne?1.12:water&&!['crab','beetle'].includes(id)?.85:0
    b.root.position.set(x,y,z)
    b.root.scale.multiplyScalar(little?.56:.61)
    b.root.rotation.y=i*2.05-.84
    b.root.userData.info=register(id==='goat'?['Ibex','Look for the split hooves on this mountain climber.']:neighborNotes[id])
    cast.add(b.root)
    wildlife.push({...b,mark:shadow(.46),size:b.root.scale.x,y,vanish:0})
  }
  for(let s=0;s<2;s++){
    const goal=goals[s]
    for(let i=0;i<goal.count;i++){
      const [x,z]=sites[s][i]
      const marker=new T.Sprite(badge)
      const height=s?({acacia:2.31,bamboo:2.22,kelp:2.04,roots:2.1,ice:2.8,vent:2.24,fan:2.18,sponge:2.29,rock:2.05}[goal.kind]||1.45):
        wildlife[i].y+(['hare','emperor','goat','capy'].includes(goal.kind)?1.68:1.19)
      marker.position.set(x,height,z)
      scene.add(marker)
      markers.push({marker,s,i,height})
    }
  }
  return {map,update(tracker,camera,elapsed,still){
    for(const {marker,s,i,height} of markers){
      marker.visible=tracker.stage===s&&!tracker.found(s,i)
      if(!marker.visible)continue
      marker.position.y=height+Math.sin(elapsed*2.6+i)*.085
      const d=camera.position.distanceTo(marker.position)
      marker.scale.setScalar(Math.max(.444,Math.min(.94,d*.061)))
    }
    wildlife.forEach((b,i)=>{
      const pos=b.root.position
      // Wildlife moves out of the player's way once its star is collected.
      if(tracker.found(0,i)){
        if(!b.vanish)b.vanish=still||!elapsed?-1:elapsed
        const fade=b.vanish<0?0:Math.max(0,1-(elapsed-b.vanish)*2.5)
        b.root.scale.setScalar(Math.max(.00001,b.size*fade))
        b.mark.visible=false
        pos.x=sites[0][i][0]+(1-fade)*1.78
      }
      pos.y=b.y+(b.y?.099*Math.sin(elapsed*2+i):0)
      b.root.rotation.y=i*2.05-.92+.32*Math.sin(elapsed+i)
      b.pose(elapsed*3.2+i,still?0:.4,0)
      b.mark.position.set(pos.x,.037,pos.z)
    })
  }}
}

function moveEffect(T,scene,power){
  const burst=new T.Group()
  const color=power==='dig'?0xba7442:['dive','jet','splash'].includes(power)?0x99ffff:0xffed7b
  const glitter=new T.MeshBasicMaterial({color,transparent:true,depthWrite:false})
  const bit=new T.SphereGeometry(1,7,5)
  for(let i=0;i<15;i++)burst.add(new T.Mesh(bit,glitter))
  scene.add(burst)
  const pulse=new T.Mesh(new T.RingGeometry(.953,1,56),new T.MeshBasicMaterial({color,transparent:true,side:T.DoubleSide,depthWrite:false}))
  pulse.rotation.x=-Math.PI/2
  scene.add(pulse)
  return (pos,amount,t)=>{
    burst.visible=pulse.visible=amount>0
    if(!amount)return
    burst.position.copy(pos)
    pulse.position.set(pos.x,.075,pos.z)
    const phase=t%1
    pulse.scale.setScalar(phase*(power==='scan'?3.8:1.5)+.3)
    pulse.material.opacity=.77*(1-phase)
    glitter.opacity=amount
    burst.children.forEach((m,i)=>{
      const u=(t+i*.271)%1,r=.43+u*.91
      m.position.set(r*Math.sin(i*5),.09+Math.sin(u*Math.PI)*(.23+.19*(i%4)),r*Math.cos(i*5))
      m.scale.setScalar(.056*(1-u*.8))
    })
  }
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
    ${questControls(a)}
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
    if($('.questShade').hidden)canvas.focus({preventScroll:true})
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
  const {goals,power:skill}=trailFor(a.id)
  const sites=trailSpots(a.id)
  const [,sky]=terrainTypes[zone]
  const background=new T.Color(sky)
  scene.background=background
  scene.fog=new T.Fog(sky,water?7.8:12,water?26:36)
  scene.add(new T.HemisphereLight(0xfffaff,water?0x9bcfee:0xffd0af,1.67))
  const sun=new T.DirectionalLight(0xfff4dc,2.33)
  sun.position.set(-6,10,4)
  scene.add(sun)
  // A gradual sky/water gradient above the horizon.
  const dome=new T.Mesh(new T.SphereGeometry(42,24,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{aquatic:{value:water?1:0},low:{value:background},high:{value:new T.Color(water?(zone==='deep'?0x1166a1:0xb9fff9):0x309cea)}},
    vertexShader:`varying vec3 dir;
      void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 low,high;
      uniform float aquatic;
      varying vec3 dir;
      void main(){
        float h=dir.y;
        vec3 tint=mix(low,high,smoothstep(-.075,.38,h));
        if(aquatic>.5){
          float a=atan(dir.x+h*.48,dir.z);
          float ray=pow(abs(.52*sin(13.*a)+.31*cos(23.*a)+.17*sin(59.*a)),3.);
          tint+=ray*vec3(.18,.28,.24)*smoothstep(-.26,.16,h);
        }
        gl_FragColor=vec4(tint,1.);
        #include <colorspace_fragment>
      }`
  }))
  scene.add(dome)
  const art=habitatArt(T,scene)
  const notes=new Map()
  function register(note){notes.set(note[0],note);return note}
  const {obstacles,ground,floor}=landscape(T,scene,art,zone,water,register,goals[1],sites)
  const effect=moveEffect(T,scene,skill)
  const cast=art.group()
  const actor=makeCritter(art,a.id)
  cast.add(actor.root)
  actor.root.userData.info=register([a.name,a.facts[0][1]])
  const pos=actor.root.position
  pos.set(0,water?.61:0,2.69)
  actor.root.rotation.y=-.57
  const shadowGeometry=new T.PlaneGeometry(2,2)
  const shadowMaterial=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 circle;
      void main(){circle=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 circle;
      void main(){gl_FragColor=vec4(.037,.068,.129,.33*(1.-smoothstep(.19,1.,length(circle))));}`
  })
  function shadow(radius){
    const mesh=new T.Mesh(shadowGeometry,shadowMaterial)
    mesh.rotation.x=-Math.PI/2
    mesh.scale.set(radius,radius*.79,1)
    scene.add(mesh)
    return mesh
  }
  const playerShadow=shadow(.772)
  const friends=neighbors.filter(id=>id!==goals[0].kind).map((id,i)=>{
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
    const [x,z]=[[-3.54,-4.84],[3.28,-4.54],[1.97,-7.94]][i]
    return {...buddy,id,mark:shadow(size*.74),x,z,y:elevated?(i===0?1.41:i===1?1.93:1.26):0}
  })
  const stars=trailMarkers(T,scene,art,cast,register,goals,water,shadow,sites)
  art.batch(cast,true)
  const bubbles=[]
  if(water){
    const ring=new T.RingGeometry(.84,1,16)
    const glass=new T.MeshBasicMaterial({color:0xe3ffff,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false})
    for(let j=0;j<84;j++){
      const b=new T.Mesh(ring,glass)
      b.position.set(Math.sin(j*17.7)*(2+j%15),(j*1.717)%6,Math.cos(j*17.7)*(2+j%15))
      b.scale.setScalar(.024+(j%7)*.009)
      scene.add(b);bubbles.push(b)
    }
  }
  let redraw=true
  let yaw=0,pitch=.33,depth=pos.y,elapsed=0,stride=0,last=0,raf,drag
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
  card.hidden=true
  let noteIndex=0,remaining=0
  const duration={jump:.86,run:3.4,jet:2.6,slide:3,dive:2.8}[skill]||1.9
  const tracker=questTracker(a,sites,canvas,on,()=>{
    keys.clear();center();drag=null
  },()=>{
    if(remaining>0)return
    startMoving()
    remaining=duration
    $('.powerButton').classList.add('active')
    playEffect('pop')
  })
  function startMoving(){
    redraw=true
    tracker.dismiss()
    card.hidden=true
  }
  on($('button',card),'click',()=>{card.hidden=true;stopReading()})
  on($('.habDiscover'),'click',()=>{
    tracker.dismiss()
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
    if(tracker.paused||e.altKey||e.metaKey||e.ctrlKey)return
    if(e.code==='Space'&&!e.target.closest('button,a')){
      e.preventDefault()
      if(!e.repeat)$('.powerButton').click()
      return
    }
    const k=e.key.toLowerCase()
    if(!['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d','q','e'].includes(k))return
    e.preventDefault();startMoving();keys.add(k)
  })
  on(window,'keyup',e=>keys.delete(e.key.toLowerCase()))
  const ray=new T.Raycaster()
  function inspect(x,y){
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(x-rect.x)/rect.width-1,y:1-2*(y-rect.y)/rect.height},camera)
    const hits=ray.intersectObjects(scene.children.filter(m=>m.userData.labels),false)
    const hit=hits.find(h=>h.object.userData.labels[h.instanceId])
    tracker.dismiss()
    const groundHit=ray.intersectObject(ground,false)[0]
    show(hit?hit.object.userData.labels[hit.instanceId]:groundHit?floor:water?['Drifting bubbles','Air bubbles rise because air is less dense than water.']:['Look up','Clouds form when water vapor cools into tiny drops of water or crystals of ice.'])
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
    if((tracker.paused&&!redraw)||(still&&!remaining&&!redraw&&keys.size===0&&joy.pointer===null&&!drag)){
      raf=requestAnimationFrame(frame);return
    }
    redraw=false
    if(!still)elapsed+=dt
    ground.material.uniforms.time.value=elapsed
    if(remaining>0){
      remaining=Math.max(0,remaining-dt)
      if(!remaining)$('.powerButton').classList.remove('active')
    }
    const active=remaining>0,phase=1-remaining/duration
    const strength=active?(still?1:Math.min(1,phase*6,(1-phase)*6)):0
    const jump=active&&skill==='jump'
    const lift=jump?(still?0:4*phase*(1-phase)*1.38):0
    const boost=active?({run:2.28,slide:2.06,jet:2.12,jump:1.57,dive:1.7,curl:.5}[skill]||1):1
    yaw+=dt*2*(down('q')-down('e'))
    const cx=Math.cos(yaw),sx=Math.sin(yaw)
    const x=joy.x+down('d','arrowright')-down('a','arrowleft')
    const z=joy.z+down('s','arrowdown')-down('w','arrowup')
    const power=Math.min(1,Math.hypot(x,z))
    const turn=(x*cx+z*sx),forward=(z*cx-x*sx)
    if(power>.025){
      const rate=dt*boost*(water?3.26:3.62)/Math.max(1,Math.hypot(x,z))
      pos.x+=turn*rate;pos.z+=forward*rate
      let angle=Math.atan2(turn,forward)-actor.root.rotation.y
      actor.root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(still?1:Math.min(1,dt*14))
      stride+=dt*power*Math.sqrt(boost)*(water?4.2:8)
      for(const {solid,x,z,size} of obstacles){
        if(!solid||jump)continue
        const dx=pos.x-x,dz=pos.z-z,d=Math.hypot(dx,dz)
        const radius=.5+size*.48
        if(d<radius&&d>.0001){
          pos.x=x+dx*radius/d;pos.z=z+dz*radius/d
        }
      }
      const r=Math.max(1,Math.hypot(pos.x,pos.z)/roamRadius)
      pos.x/=r;pos.z/=r
    }
    const level=skill==='dive'&&active?.08:depth
    pos.y+=(level-pos.y)*(still?1:Math.min(1,dt*6))
    if(!still&&Math.abs(pos.y-level)<.001)pos.y=level
    const bob=water?.063*Math.sin(elapsed*2.22):0
    actor.pose(stride+elapsed*.96,still?0:Math.max(water?.36:.09,power),bob+lift,active?skill:'',strength)
    tracker.update(pos,yaw,active)
    effect(pos,still?0:strength,phase*2)
    playerShadow.scale.set(.95-lift*.14,.81-lift*.104,1)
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
    aim.set(pos.x,pos.y+(a.id==='giraffe'?1.19:canvas.clientHeight<720?.87:1.055)+lift*.25,pos.z)
    camera.position.set(pos.x+sx*dist*Math.cos(pitch),aim.y+dist*Math.sin(pitch),pos.z+cx*dist*Math.cos(pitch))
    camera.lookAt(aim)
    dome.position.copy(camera.position)
    stars.update(tracker,camera,elapsed,still)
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
    const release=new Set([stars.map])
    scene.traverse(obj=>{
      if(obj.isInstancedMesh)obj.dispose()
      if(obj.geometry&&!obj.isSprite)release.add(obj.geometry)
      if(obj.material?.map)release.add(obj.material.map)
      if(obj.material)release.add(obj.material)
    })
    release.forEach(resource=>resource.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
  }
}
