// Original articulated models. Local +Z is the nose, +Y is up.
// Group repeated shapes into instanced meshes so even a forest needs few draws.
function habitatArt(T,scene){
  const forms={
    ball:new T.SphereGeometry(1,16,10),
    foliage:new T.SphereGeometry(1,9,6),
    pebble:new T.DodecahedronGeometry(1,0),
    spike:new T.ConeGeometry(1,2,10),
    post:new T.CylinderGeometry(.83,1,2,10)
  }
  const paint=new T.MeshStandardMaterial({roughness:.78})
  const group=(parent,x=0,y=0,z=0)=>{
    const node=new T.Object3D()
    if(parent)parent.add(node)
    node.position.set(x,y,z)
    return node
  }
  const shape=key=>(parent,c,x,y,z,w,h=w,d=w,tilt=0,lean=0)=>{
    const node=group(parent,x,y,z)
    node.userData={key,c}
    node.scale.set(w,h,d)
    node.rotation.set(lean,0,tilt)
    return node
  }
  const ball=shape('ball'),spike=shape('spike'),post=shape('post'),pebble=shape('pebble')
  const batches=[]
  function batch(root,dynamic=false,scenery=false){
    const sets={}
    root.traverse(node=>{
      let {key}=node.userData
      if(scenery&&key==='ball')key='foliage'
      if(key)(sets[key]??=[]).push(node)
    })
    root.updateMatrixWorld(true)
    for(const [key,nodes] of Object.entries(sets)){
      const mesh=new T.InstancedMesh(forms[key],paint,nodes.length)
      mesh.frustumCulled=false
      mesh.userData.labels=nodes.map(node=>{
        let p=node
        while(p&&!p.userData.info)p=p.parent
        return p?.userData.info
      })
      nodes.forEach((node,i)=>{
        mesh.setColorAt(i,new T.Color(node.userData.c))
        mesh.setMatrixAt(i,node.matrixWorld)
      })
      scene.add(mesh)
      if(dynamic){
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        batches.push({mesh,nodes,root})
      }
    }
  }
  function sync(){
    const updated=new Set()
    for(const {mesh,nodes,root} of batches){
      if(!updated.has(root)){root.updateMatrixWorld(true);updated.add(root)}
      nodes.forEach((node,i)=>mesh.setMatrixAt(i,node.matrixWorld))
      mesh.instanceMatrix.needsUpdate=true
      mesh.boundingSphere=null
    }
  }
  return {forms,paint,group,ball,spike,post,pebble,batch,sync}
}

function makeCritter(art,id){
  const {group,ball,post,spike}=art
  const root=group(),body=group(root)
  const dark=0x242234,cream=0xfff3ce,white=0xfffcf3,pink=0xff907f
  const pair=fn=>{fn(-1);fn(1)}
  const anim=[]
  const swing=(node,axis,amplitude,phase=0,rate=1)=>{
    const start=node.rotation[axis]
    anim.push((t,k)=>node.rotation[axis]=start+amplitude*k*Math.sin(t*rate+phase))
    return node
  }
  const eye=(part,x,y,z,r)=>{
    ball(part,dark,x,y,z,r,r*1.13,r*.86)
    ball(part,white,x-r*.26,y+r*.39,z+r*.73,r*.32)
  }
  const face=(part,x,y,z,r,cheeks=false)=>{
    pair(s=>{
      eye(part,s*x,y,z,r)
      if(cheeks)ball(part,pink,s*x*1.16,y-r*1.48,z-.02,r*.81,r*.38,r*.37)
    })
  }
  function smile(part,y,z,w){
    pair(s=>ball(part,dark,s*w*.48,y,z,w*.57,.019,.022,s*.3))
  }
  function legs(color,feet,y=.55,w=.28,l=.4,r=.135){
    pair(s=>pair(f=>{
      const leg=group(body,s*w,y,f*l)
      ball(leg,color,0,-y*.4,0,r,y*.61,r*1.04)
      ball(leg,feet,0,-y+.1,.045,r*1.12,.114,r*1.34)
      swing(leg,'x',.47,s*f>0?0:Math.PI)
    }))
  }
  function flippers(color,y,z,w,length){
    pair(s=>{
      const fin=group(body,s*w,y,z)
      ball(fin,color,s*length*.4,0,-length*.19,length*.68,.085,length*.31,0,.22)
      swing(fin,'z',.49*s)
    })
  }
  function tail(color,y,z,len,thick,tip=color,stripes=false){
    const joint=group(body,0,y,z)
    swing(joint,'y',.44,0,.54)
    joint.rotation.x=.35
    ball(joint,color,0,0,-len*.48,thick,thick,len*.63)
    if(tip!==color)ball(joint,tip,0,0,-len*.91,thick*.8,thick*.8,len*.29)
    if(stripes)for(let j=1;j<5;j++)ball(joint,tip,0,0,-len*j*.18,thick*(j===1||j===4?.95:1.06),thick*1.05,len*.052)
    return joint
  }
  const fur={
    cheetah:0xf4ab39,jaguar:0xf29b28,snow:0xd1d7e4,arctic:0xfafcff,fennec:0xf5c377,
    ranger:0xd6531d,capy:0xad6534,wombat:0x997668,hedgehog:0x76412c,giraffe:0xfeba39,
    bison:0x69392c,hare:0xe5ccb0,mouse:0x967163,goat:0x9f9080,deer:0xca7343
  }[id]
  const cat=['cheetah','jaguar','snow'].includes(id)
  const fox=id==='arctic'||id==='fennec', panda=id==='ranger', long=id==='giraffe'
  const horn=id==='bison'||id==='goat',hedge=id==='hedgehog'
  const spots=id==='snow'?0x59617b:id==='giraffe'?0x9b4a1b:0x432b24
  if(fur){
    const y=long?1.12:horn?.72:hedge?.32:cat?.65:.51
    const width=horn?.58:hedge?.5:.45
    const height=long?2.41:horn?.9:y+.34
    const foot=panda||horn||long?dark:fox||cat?cream:fur
    ball(body,panda?0x882e19:fur,0,y,0,width,hedge?.38:horn?.55:.43,.71)
    legs(panda?dark:fur,foot,y,width*.6,.39,long?.096:horn?.17:.135)
    if(!['capy','wombat','hedgehog','hare'].includes(id)){
      const end=id==='arctic'?0xd1dfed:id==='ranger'?0x8c2e17:id==='fennec'?0x533733:dark
      tail(fur,y+.05,-.48,cat||panda?1:.7,panda||fox?.215:id==='snow'?.147:.082,end,panda||cat)
    }
    if(id==='deer')pair(s=>spike(body,0x542e21,s*.27,1.434,.51,.058,.313,.064,-s*.24,-.32))
    if(id==='hare')ball(body,white,0,y,-.68,.2)
    if(long){
      post(body,fur,0,1.82,.41,.192,.78,.19,0,.22)
      for(let i=0;i<4;i++)pair(s=>ball(body,spots,s*.167,1.43+i*.211,.323+i*.046,.024,.079,.074))
    }
    if(horn)ball(body,0x4d2b25,0,y+.18,.27,.6,.63,.56)
    if(cat||long||id==='deer'){
      pair(s=>{
        for(let j=0;j<9;j++){
          const a=(j%3-1)*.53,b=(Math.floor(j/3)-1)*.68+.5
          const x=width*Math.cos(a)*Math.cos(b),h=y+.43*Math.sin(b),z=.71*Math.sin(a)*Math.cos(b)
          const r=long?.096:id==='cheetah'?.048:.076
          const mark=group(body,s*x,h,z)
          mark.rotation.order='YXZ'
          mark.rotation.y=s*(Math.PI/2-a*.7)
          mark.rotation.x=-b
          ball(mark,spots,0,0,-.012,r,r*1.14,.029)
          if(id==='jaguar'||id==='snow')ball(mark,fur,0,0,.011,r*.66,r*.67,.014)
          if(id==='jaguar')ball(mark,spots,0,0,.022,.018,.022,.013)
        }
      })
    }
    if(hedge){
      for(let i=0;i<7;i++)for(let j=-3;j<=3;j++){
        const a=j*.4,b=(i-4)*.35
        spike(body,(i+j)%2?0x9c5832:0x59382d,.48*Math.sin(a)*Math.cos(b),y+.4*Math.cos(a)*Math.cos(b),.67*Math.sin(b),.116,.215,.116,-a,b)
      }
    }
    const head=group(body,0,height,hedge?.44:.56)
    const main=hedge?0xe6ad76:id==='bison'?0x583126:fur
    if(hedge)head.scale.setScalar(.68)
    if(long)head.scale.setScalar(.84)
    if(id==='capy')head.scale.set(.91,.94,1.13)
    ball(head,main,0,0,0,.57,.49,.5)
    pair(s=>{
      if(horn){
        spike(head,cream,s*.49,.36,0,.101,.27,.132,-s*.42)
        ball(head,main,s*.54,.14,0,.18,.1,.09)
      }else if(long){
        post(head,fur,s*.21,.52,0,.046,.13,.046,-s*.18)
        ball(head,spots,s*.237,.66,0,.084)
        ball(head,fur,s*.55,.27,0,.24,.123,.092,s*.54)
      }else if(fox||panda||id==='hare'||id==='deer'){
        const h=id==='fennec'||id==='hare'?.5:.26
        const ear=group(head,s*.369,.32,0)
        ear.rotation.z=-s*.36
        ball(ear,main,0,h*.43,0,.203,h,.141)
        ball(ear,id==='arctic'?0xdda6bc:panda?0x57232a:0xf7856a,0,h*.56,.079,.13,h*.76,.071)
      }else{
        const r=id==='mouse'?.288:id==='capy'?.113:.167
        ball(head,main,s*.382,.314,0,r,r,r*.7)
        ball(head,cat?0x5b362c:0x673c36,s*.382,.316,.069,r*.61,r*.61,r*.51)
      }
      if(panda||fox){
        ball(head,white,s*.274,-.137,.31,.272,.145,.119,-s*.23)
        if(panda){
          ball(head,0x652a23,s*.27,.017,.403,.145,.158,.057,-s*.3)
          ball(head,cream,s*.257,.214,.403,.1,.054,.041,s*.25)
        }
      }
      if(id==='cheetah')ball(head,spots,s*.246,-.119,.429,.032,.164,.039,s*.28)
      if(cat||long)for(let i=0;i<3;i++){
        const x=.075+.093*i,y=.332-.031*i
        const z=.501*Math.sqrt(1-(x/.57)**2-(y/.49)**2)
        const spot=ball(head,spots,s*x,y,z,.037,.041,.015,0,-.63)
        spot.rotation.y=s*x*1.38
      }
    })
    const wide=horn||long||id==='capy'
    const muzzle=wide?0xc18156:id==='wombat'?0xb99072:cream
    ball(head,muzzle,0,-.147,.438,wide?.344:.235,wide?.214:.157,fox||wide?.226:.14)
    if(wide)pair(s=>ball(head,dark,s*.117,-.11,.646,.042,.036,.026))
    else ball(head,dark,0,-.082,fox?.65:.566,id==='wombat'?.15:.088,id==='wombat'?.114:.061,.053)
    face(head,.256,.036,.436,.084)
    smile(head,-.21,wide||fox?.656:.573,.093)
    if(id==='bison')for(let i=-1;i<=1;i++)ball(head,0x402328,i*.19,.359,.199,.176)
    if(long)root.scale.setScalar(.63)
    if(horn)root.scale.setScalar(.9)
  }else if(id==='octopus'||id==='squid'){
    const squid=id==='squid',color=squid?0xc2426b:0xf05c35
    ball(body,color,0,.85,0,.635,squid?.82:.62,.564)
    if(squid){
      pair(s=>ball(body,0xff81a2,s*.37,1.37,-.085,.203,.401,.138,s*.85))
      spike(body,color,0,1.51,0,.43,.39,.37)
    }else{
      for(let i=-1;i<=1;i++)ball(body,0xffab58,i*.128,1.25,.419,.059)
    }
    face(body,.282,.865,.51,.104,true)
    smile(body,.703,.561,.107)
    for(let i=0;i<8;i++){
      const pivot=group(body,0,.447,0)
      pivot.rotation.y=(i+.5)*Math.PI/4
      let part=group(pivot,0,0,.23)
      for(let j=0;j<4;j++){
        const r=.159-j*.024
        part=group(part,0,0,j===0?0:.189)
        ball(part,color,0,0,.09,r,r,.213)
        ball(part,0xffc4a5,0,-r,.12,r*.68,.045,r*.63)
        part.rotation.x=[.66,.26,-.43,-.64][j]
        swing(part,'x',.187,i*1.6-j*.83,.78)
      }
    }
    if(squid)pair(s=>{
      const arm=group(body,s*.29,.52,0)
      ball(arm,color,s*.24,-.19,-.71,.068,.074,.95,s*.28,-.2)
      ball(arm,0xff98b2,s*.24,-.39,-1.61,.131,.137,.226)
      swing(arm,'y',.21,s)
    })
    root.scale.setScalar(.85)
  }else if(id==='shark'||id==='fish'||id==='minnow'||id==='lantern'){
    const shark=id==='shark',color=shark?0x547eaa:id==='fish'?0xff9736:id==='lantern'?0x533486:0x30b6c9
    ball(body,color,0,.64,0,.52,.49,1)
    ball(body,0xfff8df,0,.469,.04,.485,.37,.934)
    if(shark)spike(body,color,0,1.215,-.18,.136,.389,.28,0,-.43)
    else ball(body,color,0,1.046,-.161,.07,.213,.376,0,-.4)
    const fin=group(body,0,.64,-.7)
    ball(fin,color,0,0,-.31,.177,.177,.588)
    pair(s=>ball(fin,color,0,s*.265,-.704,.114,.462,.142,0,-s*.46))
    swing(fin,'y',.56)
    flippers(color,.54,.043,.389,.65)
    face(body,.321,.746,.728,.094)
    smile(body,.536,.985,.151)
    pair(s=>{
      for(let i=0;i<3;i++)ball(body,shark?0x315070:cream,s*(.515-i*.009),.719,-i*.141,.029,.13,.03,0,-.18)
      if(id==='lantern')for(let i=0;i<6;i++)ball(body,0x99fff0,s*.445,.484,.46-i*.15,.054)
    })
    if(shark)root.scale.setScalar(.89)
  }else if(id==='cobra'){
    const head=group(body,0,1.337,.31)
    ball(head,0x876439,0,-.37,-.16,.63,.661,.24)
    ball(head,0xffd471,0,-.37,-.051,.532,.546,.21)
    ball(head,0x957137,0,0,.08,.449,.365,.436)
    ball(head,0xffdf94,0,-.116,.231,.416,.22,.38)
    face(head,.268,.051,.451,.076)
    pair(s=>ball(head,dark,s*.085,-.047,.59,.025))
    pair(s=>ball(head,0xeb4d69,s*.039,-.146,.69,.022,.025,.139).rotation.y=s*.35)
    for(let j=0;j<9;j++)ball(body,j%2?0xfdd889:0xd5964c,0,.25+j*.101,.2,.216,.15,.203)
    for(let j=0;j<18;j++){
      const seg=ball(body,j%4?0x947038:0x483628,0,.165,.21-.12*j,.232-j*.009,.174-j*.006,.216)
      anim.push((t,k)=>seg.position.x=Math.min(.39,j*.081)*Math.sin(j*.482-t*.63))
    }
    swing(head,'z',.11)
  }else if(id==='shrimp'||id==='krill'){
    const krill=id==='krill'
    for(let j=0;j<8;j++){
      ball(body,krill?0xff865d:[0x14ad91,0x31d0ba,0x497bcb][j%3],0,.59-j*.039,.43-j*.175,.4-j*.024,.33-j*.017,.236)
      pair(s=>{
        const leg=group(body,s*.19,.48-j*.031,.43-j*.175)
        ball(leg,0xff6541,.2*s,-.106,0,.253,.047,.051,-s*.48)
        swing(leg,'x',.68,j*.96)
      })
    }
    pair(s=>{
      ball(body,0xff733c,s*.24,.864,.442,.091,.264,.088,-s*.32)
      ball(body,0x80efbf,s*.308,1.09,.513,.199,.21,.184)
      eye(body,s*.301,1.09,.664,.131)
      ball(body,0xff553d,s*.354,.473,.696,.154,.28,.151,-s*.42)
      ball(body,0xffcc38,s*.4,.59,.821,.124,.127,.09)
      ball(body,0x2b9de0,s*.164,.25,-.996,.24,.092,.279).rotation.y=-s*.42
    })
    smile(body,.599,.671,.082)
  }else if(['puffin','emperor','bird','owl'].includes(id)){
    const puff=id==='puffin',penguin=id==='emperor',owl=id==='owl'
    const c=penguin||puff?0x24314b:owl?0x956448:0x198dae
    ball(body,c,0,.701,0,.496,.632,.445)
    ball(body,white,0,.658,.135,.442,.55,.364)
    ball(body,c,0,1.238,.052,.514,.494,.45)
    pair(s=>{
      if(!penguin)ball(body,cream,s*.189,1.25,.35,.238,.264,.143)
      else ball(body,0xffb933,s*.36,1.03,.264,.102,.228,.08,-s*.59)
      eye(body,s*.215,1.291,penguin?.451:.474,.074)
      const wing=group(body,s*.392,.961,0)
      ball(wing,c,s*.132,-.231,0,.122,.453,.234,s*.45)
      if(!penguin&&!puff)wing.rotation.z=s*1.32
      swing(wing,'z',s*(penguin||puff?.23:.74),0,1.65)
      const foot=ball(body,penguin?dark:0xff7436,s*.193,.089,.158,.174,.084,.248)
      swing(foot,'x',s*.48)
    })
    ball(body,0xffad20,0,1.157,.498,.149,puff?.239:.092,.201)
    ball(body,0xff5b29,0,1.148,.626,.117,puff?.189:.068,.152)
    root.scale.setScalar(.91)
    if(owl||id==='bird')body.rotation.x=.43
  }else if(id==='frog'){
    ball(body,0x076bd9,0,.436,0,.47,.396,.59)
    ball(body,0x13a0ff,0,.771,.267,.61,.411,.466)
    pair(s=>{
      ball(body,0x2482f7,s*.337,1.04,.367,.241)
      eye(body,s*.337,1.069,.542,.132)
      const leg=group(body,s*.33,.46,-.26)
      ball(leg,0x093ca6,s*.125,-.06,0,.194,.232,.458,0,.56)
      swing(leg,'x',.585)
      ball(body,0x1459cf,s*.37,.326,.38,.096,.34,.111,s*.36)
      for(let i=0;i<3;i++)ball(body,0x0a4bb2,s*(.377+i*.086),.085,.562-i*.039,.058,.045,.153)
      for(let i=0;i<4;i++)ball(body,0x171745,s*(.19+i*.069),.77,.704-i*.034,.032+i*.007)
    })
    smile(body,.679,.72,.15)
    for(let j=0;j<6;j++)ball(body,dark,.151*Math.sin(j*3.71),.81-j*.024,-j*.086,.072)
  }else if(id==='butterfly'||id==='beetle'){
    const fly=id==='butterfly'
    ball(body,dark,0,.33,0,.152,.158,.469)
    pair(s=>{
      const wing=group(body,0,.381,0)
      ball(wing,fly?0xfa6731:0x248772,s*(fly?.44:.137),0,0,fly?.484:.164,.116,.393)
      if(fly){
        ball(wing,0xffbc26,s*.398,0,-.359,.323,.124,.268)
        ball(wing,cream,s*.525,.108,.048,.133,.032,.115)
      }else for(let i=-1;i<=1;i++)ball(body,dark,s*.274,.214,i*.206,.162,.053,.041,s*.7)
      swing(wing,'z',s*(fly?.91:.064),0,1.7)
    })
    face(body,.116,.352,.391,.067)
  }else if(id==='crab'){
    ball(body,0xfe562b,0,.388,0,.589,.309,.432)
    pair(s=>{
      eye(body,s*.204,.686,.153,.12)
      for(let i=-1;i<=1;i++)ball(body,0xff8232,s*.548,.223,i*.234,.253,.079,.062,-s*.699)
      const claw=group(body,s*.554,.46,.325)
      ball(claw,0xff4b25,s*.132,.167,0,.208,.202,.176)
      ball(claw,0xffad3d,s*.084,.319,0,.056,.14,.123)
      swing(claw,'x',s*.54)
    })
  }else if(id==='jelly'){
    ball(body,0xc181fa,0,.889,0,.553,.472,.553)
    ball(body,0xff92df,0,.68,0,.633,.192,.623)
    for(let i=-2;i<=2;i++)swing(ball(body,0xf0cfff,i*.186,.422,0,.049,.48,.047),'z',.274,i)
    face(body,.21,.932,.509,.066)
  }else{
    // Low-slung animals share a spine but have different jaws, feet, fins and tails.
    const ax=id==='axolotl',croc=id==='croc',seal=id==='weddell',plat=id==='platypus'
    const color=ax?0xffaaca:croc?0x528640:seal?0x8997ac:plat?0x84482e:0x978356
    const y=seal?.601:.433
    ball(body,color,0,y,0,.448,.378,.798)
    if(seal)flippers(color,y-.103,.194,.27,.59)
    else legs(color,plat?0x413035:color,y,.349,.363,.108)
    const joint=tail(color,y,-.528,.941,seal?.224:.151)
    joint.rotation.x=0
    if(ax)ball(joint,0xfe789e,0,.067,-.492,.063,.294,.67)
    if(plat)ball(joint,0x583527,0,0,-.634,.303,.082,.61)
    if(seal)pair(s=>ball(joint,color,s*.142,0,-1.05,.184,.081,.377).rotation.y=-s*.43)
    if(croc||id==='dragon'){
      for(let j=0;j<6;j++)pair(s=>spike(body,croc?0x35582f:0x614e37,s*.133,y+.34-j*.02,.22-j*.149,.084,.131,.094))
    }
    const head=group(body,0,y+.226,.576)
    ball(head,color,0,0,0,.564,.389,.449)
    face(head,.288,.09,.381,.08,ax)
    if(ax){
      pair(s=>{
        for(let j=-1;j<=1;j++){
          const gill=group(head,s*.422,.048,0)
          gill.rotation.z=s*(j*.632+.366)
          swing(gill,'z',.117,j*.47)
          ball(gill,0xf34078,s*.218,0,0,.325,.064,.072)
          for(let i=0;i<4;i++)pair(v=>ball(gill,0xff5790,s*(.174+i*.093),.071*v,0,.043,.121,.043,-v*s*.45))
        }
      })
      smile(head,-.054,.451,.129)
    }else if(seal){
      pair(s=>{
        ball(head,cream,s*.117,-.101,.377,.163,.126,.108)
        for(let j=0;j<3;j++)ball(head,dark,s*.329,-.095-j*.041,.447,.212,.01,.008,s*(.117-j*.102))
        for(let j=0;j<6;j++)ball(body,0xbac6d4,s*(j%2?.23:.382),y+(j%2?.281:.133),.25-j*.129,.081)
      })
      ball(head,dark,0,-.022,.47,.082,.055,.04)
    }else{
      ball(head,plat?0x473747:cream,0,-.186,.495,.372,.101,.489)
      ball(head,plat?0x634d52:color,0,-.077,.486,.411,plat?.081:.163,.529)
      pair(s=>{
        ball(head,dark,s*.173,plat?-.027:.064,.754,.038,.022,.04)
        if(!plat)for(let j=0;j<4;j++)spike(head,white,s*(.33-j*.035),-.168,.42+j*.122,.039,.092,.049,Math.PI)
      })
      if(id==='dragon')pair(s=>ball(head,0xfe6375,s*.048,-.184,1.108,.029,.025,.229).rotation.y=s*.179)
    }
    root.scale.setScalar(.88)
  }
  return {root,pose(t,k,idle){
    anim.forEach(fn=>fn(t,k))
    if(id==='puffin')body.rotation.x=k*.8
    body.position.y=idle+Math.abs(Math.sin(t))*k*(id==='frog'?.31:.051)
    body.rotation.z=Math.sin(t)*k*(id==='emperor'?.163:.035)
  }}
}
