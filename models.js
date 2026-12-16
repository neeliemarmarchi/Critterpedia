// Original articulated models. Local +Z is the nose, +Y is up.
// Group repeated shapes into instanced meshes so even a forest needs few draws.
function habitatArt(T,scene){
  const forms={
    ball:new T.SphereGeometry(1,24,16),
    foliage:new T.SphereGeometry(1,12,8),
    pebble:new T.DodecahedronGeometry(1,1),
    spike:new T.ConeGeometry(1,2,16),
    post:new T.CylinderGeometry(.83,1,2,16)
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
  // Interpolate elliptical cross-sections along a spine. Each station gives
  // [length, half-width, half-height, lift, sideways bend]. Shared profiles
  // keep even small details like toe pads, leaves and barbels inexpensive.
  const tinted=new T.MeshStandardMaterial({roughness:.87,vertexColors:true})
  // Paint spots directly onto the skin, so the pattern follows its silhouette.
  const coats={}
  function patternedCoat(coat){
    if(coats[coat])return coats[coat]
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=512
    const brush=canvas.getContext('2d')
    brush.scale(512,512)
    brush.fillStyle='white'
    brush.fillRect(0,0,1,1)
    const giraffe=coat==='giraffe',ring=coat==='jaguar'||coat==='snow'
    const rows=giraffe?5:coat==='cheetah'?10:7
    const columns=giraffe?7:rows+4
    for(let i=0;i<rows;i++)for(let j=0;j<columns;j++){
      const u=(i+.5+.157*Math.sin(j*4+i*13))/rows
      const v=(j+.5+.21*Math.sin(i*4+j*7)+(i%2)*.37)/columns
      // The body narrows toward the tail and chest. Space out the spots there.
      const end=i===0||i===rows-1
      if(end&&j%2)continue
      const size=(giraffe?.416:ring?.36:.278)*(1+.19*Math.sin(i*13+j*5))
      const ink=giraffe?'#aa6438':coat==='weddell'?'#afb9d0':coat==='snow'?'#55576a':'#342535'
      for(const offset of [-1,0,1]){
        brush.save()
        brush.translate(end?(i===0?.078:.928):u,v+offset)
        brush.scale(size/rows*(end?.65:1),size/columns*(end?1.49:1))
        brush.rotate(Math.sin(7*i+j))
        brush.fillStyle=ink
        brush.beginPath()
        if(giraffe)brush.roundRect(-.84,-.94,1.74,1.86,.45)
        else brush.ellipse(0,0,1,.91,0,0,Math.PI*2)
        brush.fill()
        if(ring){
          brush.fillStyle='white'
          brush.beginPath()
          brush.ellipse(.073,0,.57,.52,0,0,Math.PI*2)
          brush.fill()
          if(coat==='jaguar'){
            brush.fillStyle=ink
            brush.beginPath()
            brush.arc(.06,.023,.19,0,Math.PI*2)
            brush.fill()
          }
        }
        brush.restore()
      }
    }
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    return coats[coat]=new T.MeshStandardMaterial({roughness:.89,vertexColors:true,map})
  }
  const profiles=new Map()
  function form(parent,color,stations,coat='',detail=16){
    const id=JSON.stringify([stations,coat,detail])
    let key=profiles.get(id)
    if(!key){
      key='profile'+profiles.size
      profiles.set(id,key)
      const geometry=forms[key]=new T.BufferGeometry()
      const vertices=[],indices=[],colors=[],uv=[]
      const segments=(stations.length-1)*(detail>30?5:detail===8?1:3)
      const pattern=['cheetah','jaguar','snow','giraffe','weddell','frog'].includes(coat)
      const stride=detail+(pattern?1:0)
      if(pattern)geometry.userData.coat=patternedCoat(coat)
      const tint=new T.Color()
      for(let j=0;j<=segments;j++){
        const u=j/segments,f=u*(stations.length-1)
        const index=Math.min(Math.floor(f),stations.length-2),t=f-index
        const sample=k=>{
          const value=i=>stations[Math.max(0,Math.min(stations.length-1,index+i))][k]||0
          const a=value(-1),b=value(0),c=value(1),d=value(2)
          return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
        }
        const z=sample(0),rx=Math.max(.0001,sample(1)),ry=Math.max(.0001,sample(2))
        for(let i=0;i<stride;i++){
          const v=i/detail,s=Math.sin(v*Math.PI*2)
          vertices.push(sample(4)+rx*Math.cos(v*Math.PI*2),sample(3)+ry*s,z)
          if(pattern)uv.push((z-stations[0][0])/(stations.at(-1)[0]-stations[0][0]),v)
          if(j<segments&&i<detail){
            const a=j*stride+i,b=j*stride+(i+1)%stride
            indices.push(a,b,a+stride,b,b+stride,a+stride)
          }
          let col=0xffffff
          if(coat==='rings'&&u<.64&&Math.sin(u*34)>-.12)col=0x3c313f
          if(coat==='panda'&&Math.sin(u*37)>.05)col=0x9e6655
          tint.setHex(col).multiplyScalar(.88+.12*s)
          colors.push(tint.r,tint.g,tint.b)
        }
      }
      geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
      geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
      if(pattern)geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      geometry.setIndex(indices)
      geometry.computeVertexNormals()
    }
    return shape(key)(parent,color,0,0,0,1)
  }
  // A bent, tapered blade with a central fold. Local +Y points to the tip.
  function blade(parent,color,x,y,z,w,h,bend,tilt=0,lean=0){
    const leaf=form(parent,color,[[0,.04,.02],[.31,.76,.13,-.11],[.63,1,.17,-.31],[.9,.5,.1,-.64],[1,.012,.005,-1]],'',8)
    leaf.position.set(x,y,z)
    leaf.scale.set(w,bend,h)
    leaf.rotation.set(lean-Math.PI/2,0,tilt,'ZXY')
    return leaf
  }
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
      const material=forms[key].userData.coat||(forms[key].attributes.color?tinted:paint)
      const mesh=new T.InstancedMesh(forms[key],material,nodes.length)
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
  return {forms,paint,form,blade,group,ball,spike,post,pebble,batch,sync}
}

function makeCritter(art,id){
  const {group,ball,post,spike,form}=art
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
    r*=1.07
    ball(part,0x322232,x,y,z,r,r*1.12,r*.77)
    ball(part,0x171629,x,y+r*.09,z+r*.2,r*.92,r*.97,r*.62)
    ball(part,0xe4f9ff,x+r*.34,y-r*.35,z+r*.724,r*.126)
    ball(part,white,x-r*.26,y+r*.39,z+r*.745,r*.29)
  }
  const face=(part,x,y,z,r,cheeks=false)=>{
    pair(s=>{
      eye(part,s*x,y,z,r)
      if(cheeks)ball(part,pink,s*x*1.16,y-r*1.48,z-.02,r*.81,r*.38,r*.37)
    })
  }
  function smile(part,y,z,w){
    const mouth=form(part,0x462432,[[-1,.03,.03,.24,.075],[-.73,.12,.13,.09,.034],[0,.13,.13,-.04],[.73,.12,.13,.09,.034],[1,.03,.03,.24,.075]],'',8)
    mouth.rotation.y=Math.PI/2
    mouth.position.set(0,y,z+.013)
    mouth.scale.setScalar(w)
  }
  function legs(color,feet,y=.55,w=.28,l=.4,r=.135){
    pair(s=>pair(f=>{
      const leg=group(body,s*w,y,f*l)
      const back=f<0,swimmer=['axolotl','platypus','croc','dragon'].includes(id)
      const bend=swimmer?.13:back?.09:-.04
      const limb=form(leg,color,[
        [-.11,r*.4,r*.43],[0,r*1.12,r*(back?1.45:1.17)],
        [y*.35,r,r*1.08,bend*.63,swimmer?s*.13:0],
        [y*.56,r*.73,r*.76,bend,swimmer?s*.15:0],
        [y*.78,r*.61,r*.65,-.038,swimmer?s*.12:0],
        [y-.072,r*.64,r*.62,0,swimmer?s*.1:0],[y-.035,.001,.001]
      ])
      limb.rotation.x=Math.PI/2
      const paw=group(leg,swimmer?s*.1:0,-y+.082,.048)
      ball(paw,feet,0,0,0,r*1.05,.087,r*1.29)
      if(cat||fox||swimmer||panda||hedge||id==='capy'||id==='wombat')for(let j=-1;j<=1;j++){
        const toe=ball(paw,feet,j*r*.57,-.017,r*(swimmer?1.26:.81),r*(swimmer?.21:.389),swimmer?.036:.059,r*(swimmer?.951:.6))
        toe.rotation.y=j*.32
      }
      const phase=s*f>0?0:Math.PI
      swing(leg,'x',.54,phase)
      anim.push((t,k)=>leg.position.y=y+k*.074*Math.max(0,Math.cos(t+phase)))
    }))
  }
  function flippers(color,y,z,w,length){
    pair(s=>{
      const fin=group(body,s*w,y,z)
      const paddle=form(fin,color,[[0,.05,.06],[.24,.226,.084,0,s*.07],[.63,.19,.049,0,s*.19],[1,.002,.001,.055,s*.32]])
      paddle.scale.z=length
      paddle.rotation.y=s*Math.PI/2
      swing(fin,'z',.49*s)
    })
  }
  function tail(color,y,z,len,thick,tip=color,stripes=false){
    const joint=group(body,0,y,z)
    const brush=fox||panda,swimmer=['axolotl','platypus','weddell','croc','dragon'].includes(id)
    const profile=[
      [-1.1,.001,.001,.01,.16],[-1,thick*.68,thick*.68,-.06,.18],
      [-.72,thick*(brush?1.18:.95),thick,-.18,.15],
      [-.41,thick,thick,-.16,.06],[-.16,thick*.89,thick*.9,-.05],[0,thick*.94,thick*.94,0],[.12,.01,.01,.01]
    ]
    if(swimmer)profile.forEach((p,i)=>{
      p[1]=thick*(.05+i*.285);p[2]=p[1]*(id==='axolotl'?1.6:1)
      p[3]=.06*Math.cos(i);p[4]=.115*Math.sin(i)
    })
    const plume=form(joint,color,profile,stripes?panda?'panda':'rings':'',stripes?36:16)
    plume.scale.z=len
    if(tip!==color)ball(joint,tip,.16,-.01,-len*1.025,thick*.75,thick*.75,len*.137,0,.32)
    swing(joint,'y',swimmer?.51:.38,0,swimmer?1:.65)
    joint.rotation.x=swimmer?0:brush?.56:.14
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
    const y=long?1.12:horn?.79:hedge?.35:cat?id==='cheetah'?.85:.73:fox?.62:.54
    const width=horn?.58:hedge?.5:cat?.394:.445
    const height=long?2.41:horn?1:y+(cat?.29:.331)
    const foot=panda||horn||long?dark:fox||cat?cream:fur
    const len=cat?1.24:long||horn?1.15:1
    const torso=form(body,panda?0x99391f:fur,[
      [-.79,.01,.02,.08],[-.68,width*.74,.301,.04],[-.45,width,.405,.038],
      [-.12,width*.96,cat?.332:.435,cat?.073:.004],
      [.26,width*1.03,horn?.63:.452,horn?.172:.018],
      [.51,width*.89,horn?.54:.38,.066],[.702,.013,.02,.11]
    ],cat||long?id:'',cat||long?72:20)
    torso.scale.set(1,hedge?.84:1,len)
    torso.position.y=y
    if(cat||fox||panda){
      ball(body,panda?0x441d23:cream,0,y+.016,.478*len,width*.81,.398,.282,0,-.28)
      ball(body,fur,0,y+.252,.44*len,width*.9,.368,.327,0,.43)
    }
    legs(panda?dark:fur,foot,y,width*.633,.406*len,long?.087:horn?.188:cat?.121:.135)
    if(!['capy','wombat','hedgehog','hare'].includes(id)){
      const end=id==='arctic'?0xd1dfed:id==='ranger'?0x8c2e17:id==='fennec'?0x533733:dark
      tail(fur,y+.105,-.554*len,cat||panda?1.23:.95,panda||fox?.215:id==='snow'?.147:.082,end,panda||cat)
    }
    if(id==='deer')pair(s=>spike(body,0x542e21,s*.27,1.434,.51,.058,.313,.064,-s*.24,-.32))
    if(id==='hare')ball(body,white,0,y,-.68,.2)
    if(long){
      const neck=form(body,fur,[[0,.33,.31],[.39,.226,.241,-.038],[.94,.178,.165,-.129],[1.44,.19,.16,-.257]],'giraffe',56)
      neck.rotation.x=-Math.PI/2
      neck.position.set(0,1.021,.256)
      for(let i=0;i<10;i++)ball(body,spots,0,1.3+i*.12,.048+i*.023,.07,.093,.099,0,-.4)
      for(let i=0;i<4;i++)pair(s=>ball(body,spots,s*.167,1.43+i*.211,.323+i*.046,.024,.079,.074))
    }
    if(horn)ball(body,0x4d2b25,0,y+.18,.27,.6,.63,.56)
    if(id==='deer'){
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
      for(let i=0;i<9;i++)for(let j=-4;j<=4;j++){
        const a=j*.321+(i%2)*.114,b=(i-5)*.271
        spike(body,(i+j)%2?0x9c5832:0x59382d,.551*Math.sin(a)*Math.cos(b),y+.454*Math.cos(a)*Math.cos(b),.791*Math.sin(b),.085,.171,.085,-a,b-.26)
      }
    }
    const head=group(body,0,height,hedge?.47:cat?.799:fox?.655:horn?.752:.576)
    const main=hedge?0xe6ad76:id==='bison'?0x583126:fur
    if(hedge)head.scale.setScalar(.68)
    if(long)head.scale.setScalar(.84)
    if(id==='capy')head.scale.set(.97,.948,1.16)
    form(head,main,[[-.481,.018,.017],[-.395,.327,.316,.04],[-.184,.528,.458,.024],[.067,.57,.482],[.274,.498,.392,-.019],[.429,.307,.235,-.032],[.492,.01,.01,-.042]],'',32)
    if(cat||panda||fox){
      pair(s=>{
        ball(head,cream,s*.107,-.15,.461,.163,.122,.131)
        for(let j=0;j<3;j++){
          ball(head,0x623b2c,s*(.146+.032*j),-.14-.024*(j%2),.585-.012*j,.012)
          const hair=ball(head,0xffefd2,s*.38,-.141-j*.032,.462,.194,.006,.006,s*(.085-j*.135))
          hair.rotation.y=s*.48
        }
        ball(head,cream,s*.272,.17,.407,.093,.039,.031,-s*.18)
      })
    }
    anim.push((t,k)=>{head.rotation.y=.084*Math.sin(t*.46)*k;head.rotation.x=.068*Math.sin(t*2)*k})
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
        const outer=form(ear,main,[[-.16,.08,.05],[.03,.217,.136],[h*.71,.192,.125],[h*1.32,.086,.065],[h*1.5,.012,.014]])
        outer.rotation.x=-Math.PI/2
        ball(ear,id==='arctic'?0xdda6bc:panda?0x57232a:0xf7856a,0,h*.595,.086,.13,h*.663,.068)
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
      if(id==='cheetah')ball(head,spots,s*.253,-.105,.419,.028,.159,.046,s*.35)
      if(cat||long)for(let i=0;i<3;i++){
        const x=.068+.098*i,y=.331-.064*(i%2)-.014*i
        const z=.501*Math.sqrt(1-(x/.57)**2-(y/.49)**2)
        const spot=ball(head,spots,s*x,y,z-.014,.032,.033,.021,0,-.63)
        spot.rotation.y=s*x*1.38
      }
    })
    const wide=horn||long||id==='capy'
    const muzzle=id==='capy'?0x784331:wide?0xc18156:id==='wombat'?0xb99072:cream
    if(id==='capy'){
      form(head,muzzle,[[.284,.342,.237,-.127],[.463,.351,.222,-.127],[.574,.297,.196,-.133],[.651,.117,.129,-.13],[.67,.001,.01,-.137]])
    }else ball(head,muzzle,0,-.147,.438,wide?.344:.235,wide?.214:.157,fox||wide?.226:.14)
    if(wide)pair(s=>ball(head,dark,s*.117,-.11,.646,.042,.036,.026))
    else ball(head,dark,0,-.082,fox?.65:.566,id==='wombat'?.15:.088,id==='wombat'?.114:.061,.053)
    face(head,.262,id==='capy'?.117:.036,.427,id==='capy'?.079:.092)
    smile(head,-.21,wide||fox?.656:.586,.093)
    if(id==='bison')for(let i=-1;i<=1;i++)ball(head,0x402328,i*.19,.359,.199,.176)
    if(long)root.scale.setScalar(.63)
    if(horn)root.scale.setScalar(.9)
  }else if(id==='octopus'||id==='squid'){
    const squid=id==='squid',color=squid?0xc2426b:0xf05c35
    const mantle=form(body,color,[[.216,.03,.03],[.374,.488,.461],[.683,.683,.565],[1.036,.61,.542,.044],[1.35,.411,.392,.108],[1.51,.02,.02,.17]],'',28)
    mantle.rotation.x=-Math.PI/2
    if(squid)mantle.scale.z=1.25
    else for(let i=0;i<17;i++){
      const a=i*2.4,y=.54+(i%6)*.121
      ball(body,0xff9861,.63*Math.sin(a),y,.511*Math.cos(a)-.032,.051,.044,.052)
    }
    if(squid){
      pair(s=>{
        const fin=group(body,s*.32,1.39,-.086)
        ball(fin,0xff81a2,s*.142,.091,0,.203,.477,.123,s*.86)
        swing(fin,'z',s*.16)
      })

    }else{
      for(let i=-1;i<=1;i++)ball(body,0xffab58,i*.128,1.25,.419,.059)
    }
    face(body,.282,.865,.51,.104,true)
    smile(body,.703,.561,.107)
    for(let i=0;i<8;i++){
      const pivot=group(body,0,.447,0)
      pivot.rotation.y=(i+.5)*Math.PI/4
      const arm=form(pivot,color,[
        [.18,.21,.198],[.39,.196,.174,-.07],[.61,.138,.144,-.223,.041],
        [.849,.098,.1,-.298,.086],[1.05,.067,.073,-.254,.071],[1.126,.047,.045,-.146,.039],[1.099,.007,.008,-.068]
      ])
      for(let j=0;j<5;j++)for(const s of [-1,1]){
        const r=.049-j*.004
        ball(pivot,0xffcda9,s*r+.019*j,-.186-.073*j+.006*j*j,.38+.148*j,r,.037,r)
      }
      if(squid)pivot.scale.set(.67,1.16,.796)
      swing(pivot,'x',.175,i*1.6,.78)
      swing(arm,'y',.104,i,.56)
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
    form(body,color,[[-1.248,.075,.107,.625],[-.833,.274,.282,.632],[-.369,.445,.417,.652],[.156,.516,.47,.68],[.56,.435,.369,.668],[.921,.221,.165,.628],[1.077,.01,.01,.606]],'',24)
    ball(body,0xfff8df,0,.469,.04,.485,.37,.934)
    if(shark){
      const dorsal=form(body,color,[[0,.14,.36],[.33,.092,.215,.05],[.554,.063,.122,.127],[.79,.002,.006,.323]])
      dorsal.rotation.x=-Math.PI/2
      dorsal.position.set(0,.936,-.134)
    }
    else ball(body,color,0,1.046,-.161,.07,.213,.376,0,-.4)
    const fin=group(body,0,.64,-.7)
    ball(fin,color,0,0,-.31,.177,.177,.588)
    pair(s=>{
      const lobe=form(fin,color,[[-.06,.091,.14],[.19,.087,.152,s*.041],[.46,.055,.086,s*.212],[.66,.006,.003,s*.414]])
      lobe.position.z=-.684
      lobe.rotation.x=-s*Math.PI/2
    })
    swing(fin,'y',.56)
    flippers(color,.54,.043,.389,.65)
    face(body,.317,.736,.728,.094)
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
    const trunk=form(body,0xdca351,[[.068,.1,.15],[.22,.241,.237],[.49,.208,.217],[.98,.19,.16]])
    trunk.rotation.x=-Math.PI/2
    trunk.position.z=.194
    for(let i=0;i<7;i++)ball(body,0xffdb89,0,.265+i*.12,.364,.16,.074,.075)
    const coil=form(body,0x9b733c,[[-2.07,.004,.003,.08,.18],[-1.68,.087,.079,.091,-.216],[-1.19,.133,.128,.124,.041],[-.795,.172,.157,.152,.378],[-.441,.201,.18,.179,.341],[-.066,.219,.206,.21,.098],[.226,.226,.219,.224]],'rings',40)
    swing(coil,'y',.225,0,.75)
    swing(head,'z',.11)
  }else if(id==='shrimp'||id==='krill'){
    const krill=id==='krill'
    form(body,krill?0xff865d:0x1aa792,[[-1.02,.01,.023,.292],[-.756,.239,.21,.302],[-.329,.296,.274,.427],[.103,.371,.311,.551],[.453,.403,.345,.61],[.696,.043,.06,.624]])
    pair(s=>{
      form(body,0xffb365,[[.49,.022,.021,.727,s*.102],[.884,.016,.016,.796,s*.294],[1.19,.004,.005,.665,s*.56]])
    })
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
      ball(body,0xf47334,s*.315,.421,.559,.118,.126,.246,-s*.25)
      ball(body,0xff553d,s*.354,.473,.696,.154,.28,.151,-s*.42)
      ball(body,0xffcc38,s*.4,.59,.821,.124,.127,.09)
      ball(body,0x2b9de0,s*.164,.25,-.996,.24,.092,.279).rotation.y=-s*.42
    })
    smile(body,.599,.671,.082)
  }else if(['puffin','emperor','bird','owl'].includes(id)){
    const puff=id==='puffin',penguin=id==='emperor',owl=id==='owl'
    const c=penguin||puff?0x24314b:owl?0x956448:0x198dae
    const breast=form(body,c,[[.062,.179,.206],[.193,.412,.35],[.51,.513,.464],[.837,.449,.416],[1.22,.37,.327],[1.43,.059,.071]],'',24)
    breast.rotation.x=-Math.PI/2
    ball(body,c,0,.299,-.298,.244,.142,.371,0,-.336)
    ball(body,white,0,.658,.135,.442,.55,.364)
    ball(body,c,0,1.238,.052,.514,.494,.45)
    pair(s=>{
      if(!penguin)ball(body,cream,s*.189,1.25,.35,.238,.264,.143)
      else ball(body,0xffb933,s*.36,1.03,.264,.102,.228,.08,-s*.59)
      eye(body,s*.215,1.291,penguin?.451:.474,.074)
      const wing=group(body,s*.392,.961,0)
      ball(wing,c,s*.132,-.231,0,.122,.453,.234,s*.45)
      for(let i=0;i<4;i++){
        ball(wing,0x364667,s*(.186+.014*i),-.404+i*.019,-.186+i*.091,.059,.318,.086,s*.385,.16)
      }
      if(!penguin&&!puff)wing.rotation.z=s*1.32
      swing(wing,'z',s*(penguin||puff?.23:.74),0,1.65)
      const foot=ball(body,penguin?dark:0xff7436,s*.193,.089,.158,.174,.084,.248)
      swing(foot,'x',s*.48)
    })
    ball(body,0xffad20,0,1.157,.498,.149,puff?.239:.092,.201)
    const beak=form(body,penguin?0x39364a:0xff672f,[[.46,.142,.076],[.593,.131,puff?.228:.076],[.732,.087,puff?.164:.049,-.038],[puff?.833:.887,.004,.005,-.101]])
    beak.position.y=1.167
    root.scale.setScalar(.91)
    if(owl||id==='bird')body.rotation.x=.43
  }else if(id==='frog'){
    form(body,0x1276ed,[[-.672,.01,.01,.307],[-.5,.34,.298,.36],[-.12,.49,.42,.472],[.218,.526,.437,.55],[.48,.02,.032,.665]],'frog',52)
    ball(body,0x79cdfc,0,.359,.3,.382,.294,.298)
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
    const spine=form(body,color,[[-1.015,.076,.096,-.071],[-.769,.284,.234,-.042],[-.499,.394,.333],[.015,.455,.372,.003],[.449,.426,.351,.04],[.707,.277,.239,.089],[.773,.046,.02,.1]],seal?'weddell':'',seal?56:24)
    spine.position.y=y
    ball(body,ax?0xffdfdd:seal?0xc6d3d7:0xe7c793,0,y-.118,.105,.396,.282,.611)
    if(seal)flippers(color,y-.103,.194,.27,.59)
    else legs(color,plat?0x413035:color,y,.349,.363,.108)
    const joint=tail(color,y,-.528,.941,seal?.224:.151)
    joint.rotation.x=0
    if(ax)form(joint,0xfe89a8,[[-1.18,.002,.003,.095,.138],[-.984,.052,.22,.032,.119],[-.558,.064,.343,.082,.041],[-.24,.069,.348,.104],[.303,.02,.158,.21]])
    if(croc||id==='dragon')joint.scale.z=1.49
    if(plat)ball(joint,0x583527,0,0,-.634,.303,.082,.61)
    if(seal)pair(s=>ball(joint,color,s*.142,0,-1.05,.184,.081,.377).rotation.y=-s*.43)
    if(croc||id==='dragon'){
      for(let j=0;j<6;j++)pair(s=>spike(body,croc?0x35582f:0x614e37,s*.133,y+.34-j*.02,.22-j*.149,.084,.131,.094))
    }
    const head=group(body,0,y+.226,.576)
    form(head,color,[[-.443,.01,.01],[-.267,.427,.319,.023],[.012,.578,.397],[.231,.514,.332,-.021],[.386,.328,.216,-.046],[.46,.006,.01,-.069]],'',32)
    face(head,.288,.09,.381,.08,ax)
    if(ax){
      pair(s=>{
        for(let j=-1;j<=1;j++){
          const gill=group(head,s*.422,.048,0)
          gill.rotation.z=s*(j*.632+.366)
          swing(gill,'z',.117,j*.47)
          const branch=form(gill,0xee4675,[[0,.046,.041],[.17,.059,.063,.008],[.39,.04,.04,.035],[.599,.008,.008,.099]])
          branch.rotation.y=s*Math.PI/2
          for(let i=0;i<8;i++)pair(v=>{
            const length=.098+.041*Math.sin(i*.57)
            const plume=ball(gill,i%3?0xff5483:0xff7597,s*(.148+i*.054),.009*i+length*v*.584,0,.023,length,.029,-v*s*(.35+i*.054))
            plume.rotation.x=-v*.31
          })
        }
      })
      smile(head,-.054,.451,.148)
      pair(s=>ball(head,0xd86688,s*.092,.028,.449,.016,.013,.009))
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
  return {root,pose(t,k,idle,action='',amount=0){
    body.scale.set(1,1,1)
    body.rotation.x=0
    if(id==='bird'||id==='owl')body.rotation.x=.43
    anim.forEach(fn=>fn(t,k))
    if(id==='puffin')body.rotation.x=k*.8
    body.position.y=idle+Math.abs(Math.sin(t))*k*(id==='frog'?.31:.051)
    body.rotation.z=Math.sin(t)*k*(id==='emperor'?.163:.035)
    if(action==='rise')body.scale.y=1+amount*.37
    if(action==='dive'||action==='dig')body.rotation.x+=amount*.32
    if(action==='jump')body.rotation.x-=amount*.21
    if(action==='slide'){
      body.rotation.x=amount*1.44
      body.position.y+=amount*.371
    }
    if(action==='curl'){
      body.rotation.x=amount*1.1
      body.scale.set(1,1,.61)
      body.position.y+=amount*.247
    }
    if(action==='jet'||action==='run')body.scale.z=1+amount*.114
    if(action==='scan')body.rotation.y=amount*.36*Math.sin(t*1.4)
    else body.rotation.y=0
  }}
}
