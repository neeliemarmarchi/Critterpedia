// Short synthesized notes keep audio on the device and start only on a gesture.
let effectsContext
const quietMotion=()=>state.calm||matchMedia('(prefers-reduced-motion: reduce)').matches
function playEffect(effect){
  if(!state.effects||state.calm)return
  try{
    const ctx=effectsContext??=new (window.AudioContext||window.webkitAudioContext)()
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
    const note=(start,end,delay,length,volume)=>{
      const tone=ctx.createOscillator(), envelope=ctx.createGain()
      const t=ctx.currentTime+.008+delay
      tone.frequency.setValueAtTime(start,t)
      tone.frequency.exponentialRampToValueAtTime(end,t+length*.62)
      envelope.gain.setValueAtTime(.0001,t)
      envelope.gain.exponentialRampToValueAtTime(volume,t+.009)
      envelope.gain.exponentialRampToValueAtTime(.0001,t+length)
      tone.connect(envelope).connect(ctx.destination)
      tone.start(t)
      tone.stop(t+length+.01)
    }
    if(effect==='find'){
      note(740,880,0,.18,.085)
      note(1108,1320,.085,.28,.08)
    }else if(effect==='quest'){
      ;[392,587,784,988,1175].forEach((pitch,i)=>note(pitch*.93,pitch,i*.067,.32,.086))
    }else if(effect==='pop'){
      note(275,880,0,.135,.18)
      note(560,1080,.028,.078,.052)
    }else{
      ;[523,659,784,1047].forEach((pitch,i)=>{
        note(pitch*.98,pitch,i*.082,.38,.105)
        note(pitch*2,pitch*2,i*.082,.18,.02)
      })
    }
  }catch{ /* Older browsers can still complete missions without audio. */ }
}
function celebrateBadge(sound='badge'){
  playEffect(sound)
  if(quietMotion()||!Element.prototype.animate)return
  const layer=document.createElement('div')
  layer.className='confetti'
  layer.setAttribute('aria-hidden','true')
  const host=popup.open?popup:document.body
  host.append(layer)
  const colors=['#ffa42d','#31cd93','#59b7ff','#ff6999','#ffdb2d','#9965f8']
  for(let i=0;i<64;i++){
    const bit=document.createElement('i')
    bit.style.background=colors[i%colors.length]
    const side=i%2?1:-1, x=side*(10+Math.random()*49)
    bit.style.left=(50-side*37)+'%'
    const peak=30+Math.random()*38
    layer.append(bit)
    const at=(dx,dy,r)=>'translate('+dx+'vw,'+dy+'vh) rotate('+r+'deg) rotateY('+r/2+'deg)'
    bit.animate([
      {transform:at(0,0,0),easing:'cubic-bezier(.23,.66,.6,1)'},
      {transform:at(x,-peak,180),offset:.36,easing:'ease-in'},
      {transform:at(1.4*x,34,650+i*5)}
    ],{duration:1180+Math.random()*500,delay:Math.random()*130,fill:'both'})
  }
  setTimeout(()=>layer.remove(),1850)
}
