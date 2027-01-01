/* =====================================================================
   WORKFLOW TEMPLATES — full workflow presets (character, movement,
   environment, lighting, camera, captions)
   ===================================================================== */
const WORKFLOW_TEMPLATES={
 train:{
  name:'Train ride · Solo commuter',character:'commuter',motion:'window_gaze',environment:'train',lighting:'golden_hour',
  props:['coat','scarf','backpack','ticket'],
  palette:{skin:'e8a06e',skinLight:'ffc28c',skinShade:'b86a45',hair:'2a1c2c',hairHi:'4a3244',coat:'b9793f',coatDark:'7c4a22',scarf:'d63a4f',scarfLight:'ff6a70',pants:'2b3346',shoes:'231c1c',bag:'6e4426',bagTrim:'ffb628',shirt:'3f6a8c',shirtTrim:'ffd45c',top:'fff3d9',paper:'fff3cf',accent:'ffcf52',accent2:'ff5a6a',shorts:'3b6c7a',sole:'fff0c5'},
  camera:{distance:10.6,target:1.6,pitch:.10,yawSway:.055,swaySpeed:.35,drift:.22},
  caption:{top:'#fff786',bottom:'#ffb52f',stroke:'#361d46',shadow:'#1f183c',plate:'rgba(28,18,44,.46)'},
  light:{weather:1,warm:.08,bright:0,night:0,day:0,strobe:0,fog:[.92,.80,.66],skyLow:[1,.82,.58],skyHigh:[.28,.42,.72],glow:[.55,.30,.06],ambient:[.796,.816,.908],bounce:[.082,.077,.051],rim:[1,.747,.371],sun:[.425,.375,.277]}
 },
 beach:{
  name:'Beach holiday · Carefree traveler',character:'vacationer',motion:'breeze_stroll',environment:'beach',lighting:'bright_sun',
  props:['hat','sunglasses','shirt'],
  palette:{skin:'dd915f',skinLight:'ffc490',skinShade:'b56a42',hair:'3a2418',hairHi:'6b4a2c',coat:'f2c46a',coatDark:'d9a24a',scarf:'1ea7b8',scarfLight:'6fe3ed',pants:'f3ead2',shoes:'e8d9b8',bag:'d98b4a',bagTrim:'fff3d0',shirt:'17a9c4',shirtTrim:'fff3d0',top:'fff8e8',paper:'fff8e6',accent:'ffcf52',accent2:'ff6a5a',shorts:'2e8fb0',sole:'fff7e2'},
  camera:{distance:10.2,target:1.58,pitch:.095,yawSway:.085,swaySpeed:.4,drift:.3},
  caption:{top:'#ffffff',bottom:'#ffe6a8',stroke:'#0e3a5c',shadow:'#062033',plate:'rgba(6,32,56,.50)'},
  light:{weather:0,warm:.08,bright:.9,night:0,day:.15,strobe:0,fog:[.86,.95,.99],skyLow:[1,.95,.82],skyHigh:[.12,.55,.92],glow:[.5,.32,.08],ambient:[.85,.87,.90],bounce:[.09,.085,.07],rim:[1,.92,.72],sun:[.5,.46,.36]}
 },
 city:{
  name:'Neon dance party · Club dancer',character:'dancer',motion:'beat_groove',environment:'city',lighting:'neon_strobe',
  props:['headphones','visor','jacket'],
  palette:{skin:'e0956a',skinLight:'ffc08f',skinShade:'b46743',hair:'221a34',hairHi:'443a78',coat:'2a2350',coatDark:'171230',scarf:'ff3fa4',scarfLight:'29e7ff',pants:'1b1738',shoes:'2a2350',bag:'2f2860',bagTrim:'29e7ff',shirt:'3a2f86',shirtTrim:'29e7ff',top:'f4f0ff',paper:'f3eeff',accent:'29e7ff',accent2:'ff3fa4',shorts:'2a2350',sole:'e8e4ff'},
  camera:{distance:9.6,target:1.52,pitch:.085,yawSway:.12,swaySpeed:.5,drift:.34},
  caption:{top:'#ffffff',bottom:'#8bf3ff',stroke:'#2a0b4a',shadow:'#12052b',plate:'rgba(10,6,36,.64)'},
  light:{weather:0,warm:0,bright:0,night:1,day:0,strobe:.72,fog:[.07,.05,.16],skyLow:[.16,.06,.32],skyHigh:[.02,.01,.08],glow:[.42,.12,.5],ambient:[.30,.32,.55],bounce:[.05,.05,.10],rim:[.78,.4,1.0],sun:[.36,.28,.56]}
 },
 classroom:{
  name:'College days · Notebook student',character:'student',motion:'desk_nod',environment:'classroom',lighting:'daylight',
  props:['hoodie','bag','notebook','pen'],
  palette:{skin:'e3a070',skinLight:'ffc795',skinShade:'b8724a',hair:'33241f',hairHi:'5a4030',coat:'6b8f71',coatDark:'4f6e55',scarf:'e05a4e',scarfLight:'ff8a78',pants:'3a4258',shoes:'3a2c26',bag:'8a5a32',bagTrim:'ffb628',shirt:'4a78b5',shirtTrim:'fff3d0',top:'fff7e6',paper:'fff7e6',accent:'ffcf52',accent2:'e05a4e',shorts:'4a6f8a',sole:'fff0dc'},
  camera:{distance:9.8,target:1.5,pitch:.095,yawSway:.04,swaySpeed:.28,drift:.16},
  caption:{top:'#fffdf2',bottom:'#ffe28a',stroke:'#2b2030',shadow:'#150d18',plate:'rgba(24,18,28,.58)'},
  light:{weather:0,warm:.12,bright:.25,night:0,day:.9,strobe:0,fog:[.84,.87,.88],skyLow:[1,.98,.92],skyHigh:[.55,.72,.9],glow:[.25,.22,.16],ambient:[.82,.83,.86],bounce:[.08,.08,.075],rim:[1,.92,.74],sun:[.42,.4,.34]}
 }
}

let workflowKey='train'
let activeCfg=null
let activeRig=null

function activeWorkflow(){
 const tpl=WORKFLOW_TEMPLATES[workflowKey]||WORKFLOW_TEMPLATES.train
 const cSel=el('character')?el('character').value:'auto'
 const mSel=el('motion')?el('motion').value:'auto'
 return {...tpl,key:workflowKey,character:cSel&&cSel!=='auto'?cSel:tpl.character,motion:mSel&&mSel!=='auto'?mSel:tpl.motion,env:tpl.environment,lighting:tpl.lighting,light:tpl.light}
}
function resetWorld(){
 while(root.children.length)root.remove(root.children[0])
 blocks.length=0;anim.length=0;faceRegions.length=0;pal.clear();seed=229;activeRig=null
}

/* ---------------------------------------------------------------------
   Character builder — changes silhouette, outfit and props per archetype
   --------------------------------------------------------------------- */
function buildCharacter(archetype,palette,props){
 const P=Object.assign({
  skin:'e0a070',skinLight:'ffc590',skinShade:'b86a45',hair:'2a1c2c',hairHi:'4a3244',
  pants:'2b3346',shoes:'1c2230',sole:'fff0c5',coat:'b9793f',coatDark:'8c5628',
  scarf:'d63a4f',scarfLight:'ff6a70',shirt:'3a7bd5',shirtTrim:'ffd45c',top:'fff5e0',
  bag:'6e4426',bagTrim:'ffcf52',paper:'fff3cf',accent:'ffcf52',accent2:'ff5a6a',shorts:'2e8fb0'
 },palette||{})
 const propSet=new Set(Array.isArray(props)?props:[])
 const kind=archetype==='commuter'||archetype==='vacationer'||archetype==='dancer'||archetype==='student'?archetype:'commuter'
 const restY=1.17
 const base=group(root,0,0,0),hips=group(base,0,restY,0),body=group(hips,0,0,0)
 const extra={}

 // ---- limbs first (so props can attach to hands) ----
 const sleeve=kind==='commuter'?P.coat:kind==='dancer'?P.accent2:kind==='student'?P.shirt:P.shirt
 const foreCol=kind==='commuter'?P.coat:kind==='dancer'?P.accent2:kind==='student'?P.shirt:P.skin
 const cuffCol=kind==='commuter'?P.coatDark:kind==='dancer'?P.accent:kind==='student'?P.shirtTrim:P.accent
 const arms=sides.map(s=>{
  const arm=group(body,s*.56,.80,0),fore=group(arm,0,-.44,0),hand=group(fore,0,-.38,0)
  box(arm,0,-.20,0,.35,.48,.43,sleeve)
  box(arm,0,-.41,0,.37,.09,.45,cuffCol)
  box(fore,0,-.16,0,.29,.40,.34,foreCol)
  box(fore,0,-.345,0,.31,.08,.36,cuffCol)
  if(kind==='dancer'){
   box(arm,0,-.20,.225,.085,.42,.04,P.accent)
   box(fore,0,-.16,.19,.075,.36,.04,P.accent)
  }
  if(kind==='vacationer')box(fore,0,-.30,0,.325,.07,.37,P.accent2)
  box(hand,0,-.06,0,.31,.30,.34,P.skinLight)
  box(hand,-s*.13,.01,.06,.12,.14,.16,P.skin)
  return {s,arm,fore,hand}
 })
 const thighCol=kind==='vacationer'?P.shorts:kind==='dancer'?P.pants:P.pants
 const shinCol=kind==='vacationer'?P.skin:kind==='dancer'?P.pants:P.pants
 const legFoot=kind==='vacationer'?P.accent:P.shoes
 const legs=sides.map(s=>{
  const thigh=group(hips,s*.21,0,0),shin=group(thigh,0,-.52,0),foot=group(shin,0,-.5,0)
  box(thigh,0,-.26,0,.38,.54,.44,thighCol)
  box(shin,0,-.24,0,.34,.50,.40,shinCol)
  if(kind==='vacationer')box(shin,0,-.10,0,.36,.16,.42,P.shorts)
  if(kind==='dancer')box(shin,0,-.22,.205,.08,.38,.04,P.accent)
  box(shin,0,-.42,0,.33,.13,.39,kind==='vacationer'?P.skin:P.accent2)
  box(foot,0,-.05,.08,.40,.22,.56,legFoot)
  box(foot,0,-.155,.09,.43,.08,.60,P.sole)
  box(foot,0,-.09,.31,.36,.10,.16,legFoot)
  return {s,thigh,shin,foot}
 })

 // ---- hips + torso / outfit ----
 box(hips,0,0,0,.86,.30,.56,P.pants)
 box(body,0,.48,0,.92,.96,.56,P.shirt)

 if(kind==='commuter'){
  // long coat with lapels, buttons and a wool scarf
  box(body,0,.52,0,1.04,1.0,.64,P.coat)
  box(hips,0,-.02,0,1.06,.62,.66,P.coat)
  box(body,0,.955,0,1.06,.14,.66,P.coatDark)
  box(body,.24,.54,.335,.17,.94,.035,P.coatDark)
  box(body,-.24,.54,.335,.17,.94,.035,P.coatDark)
  box(body,0,.40,.34,.30,.78,.03,P.coatDark)
  for(let j=0;j<3;j++)cube(body,0,.74-j*.22,.365,.075,P.accent)
  box(body,0,1.005,0,1.12,.26,.74,P.scarf)
  box(body,-.12,.995,.385,.82,.22,.07,P.scarfLight)
  const tail=group(body,.30,.96,.38)
  box(tail,0,-.25,.02,.22,.56,.11,P.scarf)
  box(tail,0,-.53,.03,.24,.13,.12,P.scarfLight)
  for(let j=0;j<3;j++)cube(tail,.02-.06*j,-.62+j*.02,.03,.03,P.scarfLight)
  extra.scarf=tail
  // backpack
  const pack=group(body,0,.52,-.46)
  box(pack,0,0,-.12,.78,.86,.32,P.bag)
  box(pack,0,.30,-.13,.62,.16,.34,P.bagTrim)
  box(pack,0,-.16,-.13,.66,.12,.34,P.bagTrim)
  box(pack,.24,.1,-.29,.09,.46,.05,P.bagTrim)
  box(pack,-.24,.1,-.29,.09,.46,.05,P.bagTrim)
  box(body,.32,.62,.30,.11,.8,.05,P.bag)
  box(body,-.32,.62,.30,.11,.8,.05,P.bag)
  extra.pack=pack
 }else if(kind==='vacationer'){
  // breezy open shirt, tee and flower lei
  box(body,0,.50,0,.96,.96,.54,P.shirt)
  box(body,0,.48,.275,.50,.86,.06,P.top)
  box(body,.33,.50,.285,.24,.92,.06,P.shirt)
  box(body,-.33,.50,.285,.24,.92,.06,P.shirt)
  for(let j=0;j<4;j++)cube(body,.33,.78-j*.19,.325,.06,P.shirtTrim)
  for(let j=0;j<4;j++)cube(body,-.33,.78-j*.19,.325,.06,P.shirtTrim)
  box(body,0,.94,0,1.02,.15,.62,P.shirtTrim)
  for(let i=0;i<7;i++)cube(body,-.48+i*.16,.96-Math.abs(i-3)*.03,.34,.12,P.accent2)
 }else if(kind==='dancer'){
  // neon-trimmed jacket
  box(body,0,.50,0,.90,.94,.54,P.shirt)
  box(body,0,.945,0,1.0,.15,.58,P.accent)
  box(body,0,.065,0,.95,.10,.60,P.accent)
  box(body,0,.50,.275,.11,.84,.05,P.accent)
  box(body,.37,.50,.255,.085,.8,.06,P.accent)
  box(body,-.37,.50,.255,.085,.8,.06,P.accent)
  box(body,0,.70,0,.7,.1,.02,P.top)
  for(const s of sides)box(body,s*.42,.90,.20,.22,.16,.16,P.accent2)
 }else{
  // college hoodie with hood, pocket and drawstrings
  box(body,0,.50,0,.98,1.0,.60,P.shirt)
  box(body,0,.93,-.30,1.06,.36,.5,P.shirt)
  box(body,0,.90,-.36,.82,.26,.34,P.shirt)
  box(body,0,.31,.315,.52,.26,.06,P.shirtTrim)
  for(const s of sides)box(body,s*.12,.85,.325,.055,.34,.04,P.top)
  box(body,0,1.0,0,1.04,.14,.62,P.shirtTrim)
  // bag
  const bag=group(body,0,.52,-.46)
  box(bag,0,0,-.10,.82,.9,.34,P.bag)
  box(bag,0,.22,-.12,.84,.42,.36,P.bag)
  cube(bag,0,.12,-.30,.14,P.bagTrim)
  box(body,.02,.62,.315,.12,.95,.05,P.bag,.55)
  extra.bag=bag
 }

 // ---- head ----
 const head=group(body,0,1.08,0)
 protectFace(head,[-.62,-.56,-.56],[.62,.66,.58])
 box(body,0,.99,0,.36,.20,.36,P.skinShade)
 box(head,0,.06,0,1.02,.94,.92,P.skin)
 box(head,0,.02,.33,.94,.68,.32,P.skinLight)
 box(head,0,.44,-.04,1.06,.34,.98,P.hair)
 box(head,0,.30,-.36,1.02,.62,.32,P.hair)
 for(const s of sides)box(head,s*.505,.14,-.06,.12,.5,.72,P.hair)
 box(head,.1,.60,.16,.72,.16,.6,P.hairHi)
 for(const s of sides)box(head,s*.53,.04,0,.1,.24,.22,P.skinShade)
 box(head,0,-.04,.48,.14,.12,.1,P.skinLight)
 const mouth=group(head,0,-.27,.45)
 box(mouth,0,0,0,.28,.07,.04,'7a2233')
 box(mouth,0,-.05,-.005,.16,.05,.035,'b84a5a')
 const eyes=[],brows=[]
 for(const s of sides){
  const e=group(head,s*.25,.12,.455)
  box(e,0,0,0,.14,.20,.05,'241a24')
  box(e,-s*.02,.05,.03,.06,.07,.03,'fffdf4')
  box(e,s*.03,-.04,.03,.045,.045,.028,'ffd08a')
  eyes.push(e)
  const brow=group(head,s*.25,.30,.455)
  box(brow,0,0,0,.24,.06,.05,P.hair)
  brows.push(brow)
 }

 // ---- archetype accessories on the head / hands ----
 if(kind==='vacationer'){
  const hat=group(head,0,.52,-.02)
  box(hat,0,0,0,1.62,.12,1.60,P.accent)
  box(hat,0,.22,0,.92,.38,.9,P.accent)
  box(hat,0,.08,0,.97,.1,.95,P.accent2)
  extra.hat=hat
  const glasses=group(head,0,.12,.5)
  box(glasses,0,.055,-.02,1.0,.08,.06,'20202c')
  for(const s of sides){
   box(glasses,s*.24,0,0,.38,.23,.06,'1d1b28')
   box(glasses,s*.24+.07,.05,.035,.12,.045,.02,'7fd8ff')
   box(glasses,s*.5,.02,-.06,.06,.09,.28,'20202c')
  }
  extra.glasses=glasses
 }
 if(kind==='dancer'){
  const phones=group(head,0,.10,0)
  box(phones,0,.56,0,1.16,.13,.32,'262338')
  box(phones,0,.60,0,1.0,.07,.2,P.accent2)
  for(const s of sides){
   box(phones,s*.60,.06,0,.2,.38,.38,'262338')
   box(phones,s*.62,.06,0,.22,.24,.24,P.accent)
   box(phones,s*.63,.06,.13,.16,.16,.03,'fff4ff')
  }
  extra.headphones=phones
  const visor=group(head,0,.12,.5)
  box(visor,0,0,.03,1.02,.25,.08,P.accent2)
  box(visor,0,0,.075,.88,.12,.03,'fff4ff')
  box(visor,0,.13,-.02,1.08,.05,.1,'201a36')
  extra.visor=visor
 }
 // ticket / notebook / pen props attach to hands after arms exist
 if(kind==='commuter'){
  const ticket=group(arms[1].hand,0,-.16,.10)
  box(ticket,0,0,0,.36,.21,.035,P.paper)
  box(ticket,0,.045,.022,.20,.02,.012,P.skinShade)
  box(ticket,0,-.05,.022,.30,.085,.018,P.accent2)
  box(ticket,.115,-.05,.03,.07,.085,.012,P.paper)
  extra.ticket=ticket
 }
 if(kind==='student'){
  const book=group(arms[0].hand,0,-.14,.12)
  box(book,0,0,0,.46,.58,.07,P.paper)
  box(book,-.21,0,0,.045,.58,.08,P.accent2)
  for(let j=0;j<4;j++)box(book,.03,.16-j*.11,.04,.31,.025,.02,P.skinShade)
  rotationFix(book,-.55,.12,.16)
  extra.notebook=book
  const pen=group(arms[1].hand,0,-.12,.08)
  box(pen,0,0,0,.055,.44,.055,P.accent2)
  box(pen,0,-.23,0,.03,.07,.03,P.hair)
  box(pen,0,.24,0,.065,.04,.04,P.accent)
  extra.pen=pen
 }

 const rig={kind,base,hips,body,head,restY,arms,legs,eyes,brows,mouth,props:extra}
 return rig
}

function rotationFix(node,x,y,z){node.rotation.set(x,y,z)}

/* ---------------------------------------------------------------------
   Choreography — distinct body, head and arm motion per style
   --------------------------------------------------------------------- */
function resetRig(rig){
 rig.base.position.set(0,0,0);rig.base.rotation.set(0,0,0)
 rig.hips.position.set(0,rig.restY,0);rig.hips.rotation.set(0,0,0);rig.hips.scale.setScalar(1)
 rig.body.position.set(0,0,0);rig.body.rotation.set(0,0,0);rig.body.scale.setScalar(1)
 rig.head.position.set(0,1.08,0);rig.head.rotation.set(0,0,0);rig.head.scale.setScalar(1)
 rig.mouth.position.set(0,-.27,.45);rig.mouth.rotation.set(0,0,0);rig.mouth.scale.setScalar(1)
 for(const a of rig.arms){a.arm.rotation.set(0,0,0);a.fore.rotation.set(0,0,0);a.hand.rotation.set(0,0,0);a.arm.scale.setScalar(1);a.hand.scale.setScalar(1)}
 for(const l of rig.legs){l.thigh.rotation.set(0,0,0);l.shin.rotation.set(0,0,0);l.foot.rotation.set(0,0,0)}
 for(const e of rig.eyes)e.visible=true
 for(const b of rig.brows)b.rotation.set(0,0,0)
 for(const k in rig.props){const p=rig.props[k];if(!p)continue;if(p.rotation)p.rotation.set(0,0,0);if(p.scale)p.scale.setScalar(1)}
}

function applyChoreography(style,t,bpm,beatEnergy,lyricActive){
 const rig=activeRig
 if(!rig)return
 resetRig(rig)
 const A=rig.arms,legs=rig.legs
 const rate=Math.max(1,bpm||88)
 const energy=Math.max(.3,Math.min(1,beatEnergy==null?.6:beatEnergy))
 const beatPos=t*rate/60, ph=beatPos*tau
 const blink=mod(t+.41,3.87)
 const lid=blink>.09&&blink<.16?.12:1
 for(const e of rig.eyes)e.scale.y=lid
 if(rig.props.visor)rig.props.visor.visible=true

 if(style==='window_gaze'){
  // Seated commuter watching the golden landscape; subtle sway follows the rail vibration.
  const bus=t*39
  rig.base.position.x=.010*sin(bus)+.006*sin(t*27)
  rig.hips.position.set(-.045,rig.restY+.012*sin(t*33)+.008*sin(t*19),0)
  rig.body.rotation.set(.02+.014*sin(t*31),.10+.025*sin(t*.5),.045+.018*sin(t*.8))
  rig.head.position.x=.015
  rig.head.rotation.set(.03+.02*sin(t*.7),-.42+.12*sin(t*.42)-.08*Math.sin(t*.21),-.06+.03*sin(t*.9))
  for(const l of legs){l.thigh.rotation.set(-.06,0,l.s*.05);l.shin.rotation.x=.13;l.foot.rotation.x=-.06}
  A[1].arm.rotation.set(-.62+.02*sin(bus),0,.12);A[1].fore.rotation.set(-1.25,0,-.35);A[1].hand.rotation.z=.15
  A[0].arm.rotation.set(-.28+.015*sin(bus),0,-.34);A[0].fore.rotation.set(-1.05,0,.42);A[0].hand.rotation.z=-.1
  rig.mouth.scale.y=1+.12*Math.sin(t*1.6)
  if(rig.props.ticket)rig.props.ticket.rotation.z=.04*sin(t*2.2)
  if(rig.props.scarf)rig.props.scarf.rotation.z=.10*sin(t*2.2)+.05*sin(t*31)
  if(rig.props.bag)rig.props.bag.rotation.x=.02*sin(t*33)
 }else if(style==='breeze_stroll'){
  // Carefree walk in place: wide arm sway, hip bob and torso twist.
  const walk=t*tau*1.85,step=sin(walk),step2=sin(walk*2),bob=abs(cos(walk))
  rig.base.position.y=.012*bob
  rig.hips.position.set(.09*step,rig.restY+.035+.075*bob,0)
  rig.hips.rotation.set(.03,.10*step,.11*step)
  rig.body.rotation.set(.04+.02*step2,.28*step,-.07*step)
  rig.head.rotation.set(.035*step2,.16*sin(t*.5)-.16*step,.06*step)
  for(const a of A){
   a.arm.rotation.set(-.28+.62*a.s*step,0,a.s*(.82+.18*step2))
   a.fore.rotation.set(-.42-.25*a.s*step,0,a.s*.12)
   a.hand.rotation.z=a.s*.14*sin(walk*2)
  }
  for(const l of legs){
   const swing=-.52*step*l.s, lift=Math.max(0,-step*l.s)
   l.thigh.rotation.set(swing,0,l.s*.05)
   l.shin.rotation.x=.18+.78*lift
   l.foot.rotation.x=-(swing)*.55-.30*lift+.08
  }
  rig.mouth.scale.y=1.1
  if(rig.props.hat)rig.props.hat.rotation.z=.055*sin(walk*2+.5)
  if(rig.props.scarf)rig.props.scarf.rotation.z=.35*sin(walk*2+.8)+.15
 }else if(style==='beat_groove'){
  // Club groove: knee bounce and alternating arm pumps locked to BPM and beat energy.
  const hit=pow(.5+.5*cos(ph),2)
  const bounce=abs(sin(ph))
  const sway=sin(ph/2)
  rig.base.position.y=.055*energy*hit
  rig.base.position.x=.11*sway*energy
  rig.hips.position.set(0,rig.restY-.15*energy*(.45+.55*bounce),0)
  rig.hips.rotation.set(.02,.16*sway*energy,.12*sway*energy)
  rig.body.rotation.set(.08+.10*cos(ph)*energy,-.30*sway*energy,.14*sin(ph)*energy)
  rig.head.rotation.set(.16*cos(ph)*energy+.08,.18*sway*energy,-.08*sin(ph)*energy)
  for(const l of legs){
   l.thigh.rotation.set(-.34*bounce*energy,0,l.s*.12)
   l.shin.rotation.x=.64*bounce*energy
   l.foot.rotation.x=-.30*bounce*energy
  }
  const pumpL=.5+.5*sin(ph),pumpR=.5-.5*sin(ph)
  for(const a of A){
   const p=a.s<0?pumpL:pumpR
   a.arm.rotation.set(-.35-1.15*p*energy,0,a.s*(.35+.55*p*energy))
   a.fore.rotation.set(-.35-1.25*p*energy,0,a.s*.10)
   a.hand.rotation.z=a.s*.35*sin(ph*2)
  }
  rig.mouth.scale.set(1+.15*hit,1+.4*hit,1)
  if(rig.props.visor)rig.props.visor.scale.setScalar(1+.07*hit*energy)
  if(rig.props.headphones)rig.props.headphones.rotation.z=.05*sin(ph/2)
  if(rig.props.scarf)rig.props.scarf.rotation.z=.3*sin(ph/2)
 }else if(style==='desk_nod'){
  // Classroom: subtle syllable-synced head nod and pen hand tap.
  const seated=activeCfg&&activeCfg.env==='classroom'
  const syl=lyricActive?(.5+.5*sin(t*tau*4.6)):.12
  const tap=.5+.5*sin(t*tau*3.4)
  rig.base.position.set(.02*sin(t*.8),seated?-.42:-.06,0)
  rig.body.rotation.set(.10+.05*syl,.05*sin(t*.7),.03)
  rig.head.rotation.set(.06+.02*sin(t*1.6)+(lyricActive?.11*syl:.02),-.08+.05*sin(t*.9),.03*sin(t*1.3))
  for(const l of legs){
   l.thigh.rotation.set(-1.25,0,l.s*.06)
   l.shin.rotation.x=1.1
   l.foot.rotation.x=.15
  }
  A[0].arm.rotation.set(-.95,0,-.18);A[0].fore.rotation.set(-.85,0,.22);A[0].hand.rotation.set(-.15,0,0)
  A[1].arm.rotation.set(-.98+.05*tap*(.4+syl),0,.20)
  A[1].fore.rotation.set(-.92+.13*tap*syl,0,-.12)
  A[1].hand.rotation.set(-.25+.35*tap*syl,0,0)
  rig.mouth.scale.y=1+.18*syl
  if(rig.props.notebook)rig.props.notebook.rotation.set(-.55+.04*syl,.12,.16)
  if(rig.props.pen)rig.props.pen.rotation.set(-.45+.32*tap*syl,0,.1)
  if(rig.props.bag)rig.props.bag.rotation.z=.015*sin(t*1.1)
 }else{
  // Quiet idle fallback
  rig.hips.position.y=rig.restY+.012*sin(t*1.7)
  rig.body.rotation.z=.03*sin(t*.9)
  rig.head.rotation.y=.12*sin(t*.6)
  for(const a of A){a.arm.rotation.z=a.s*.16;a.fore.rotation.x=-.15}
 }
}

/* ---------------------------------------------------------------------
   Environment builders — each template gets its own full set
   --------------------------------------------------------------------- */
function buildTrainEnv(cfg){
 // floor planks and aisle runner
 for(let j=0;j<17;j++)box(root,0,-.07,4.2-j*.52,7.8,.14,.50,j%2?'8a5a36':'7a4d2d')
 box(root,0,.005,0,1.9,.02,9.2,'7c2c3c')
 box(root,0,-.04,4.18,7.8,.1,.16,'5d3a22')
 // back wall around the window
 const wz=-4.2,wx=-1.25,wy=2.6,ww=2.3,wh=2.45
 box(root,-3.3,2.3,wz,2.0,5.0,.3,'2d5f6b')
 box(root,1.35,2.3,wz,4.1,5.0,.3,'2d5f6b')
 box(root,wx,4.35,wz,ww,1.3,.3,'2d5f6b')
 box(root,wx,.62,wz,ww,1.5,.3,'d9c9a8')
 box(root,0,1.42,wz+.16,7.6,.12,.1,'c9a25a')
 for(let j=0;j<7;j++)box(root,-3.2+j*1.05,.7,wz+.17,.9,.85,.05,j%2?'e4d6b4':'d9c9a8')
 // window frame
 box(root,wx,wy+wh/2,wz+.12,ww+.3,.18,.3,'ffcf52')
 box(root,wx,wy-wh/2,wz+.12,ww+.3,.18,.42,'ffcf52')
 box(root,wx-ww/2,wy,wz+.12,.18,wh,.36,'ffcf52')
 box(root,wx+ww/2,wy,wz+.12,.18,wh,.36,'ffcf52')
 box(root,wx,wy,wz+.12,.07,wh,.1,'e0a93a')
 box(root,wx,wy,wz-.02,ww,wh,.05,'ffd58a')
 const view=group(root,wx,wy,wz+.06)
 box(view,0,.72,0,ww,1.0,.04,'ffbe62')
 box(view,0,1.02,0,ww,.42,.045,'ffd98f')
 // golden sun and clouds in the window
 ring(view,.42,.09,3,.085,'fff3b2','ffd15c')
 for(let i=0;i<3;i++){
  const c=group(view,-.7+i*.7,.78-i*.12,.07)
  box(c,0,0,0,.55,.14,.03,'fff2cf');box(c,.14,.09,0,.34,.12,.03,'fff2cf');box(c,-.14,.07,0,.28,.1,.03,'fff2cf')
  anim.push(t=>{c.position.x=-.9+mod(i*.7+t*.03,1.8)})
 }
 // scrolling hills and trees behind the glass
 const span=ww+.4
 for(let layer=0;layer<2;layer++){
  for(let i=0;i<5;i++){
   const h=group(view)
   const bw=.58+.14*sin(i*2+layer)
   box(h,0,-.05-layer*.12,.04+layer*.02,bw,.36+layer*.2,.05,layer?'2f7c58':'3f9b64')
   box(h,0,.10-layer*.04,.05+layer*.02,bw*.6,.15,.05,layer?'4fb077':'72c27f')
   cube(h,.12*sin(i),.28-layer*.06,.06,.16,layer?'27654a':'2c7450')
   anim.push(t=>{
    const speed=layer?.42:.24
    h.position.x=mod(i*span/5-speed*t-layer*.3+span*5,span)-span/2
   })
  }
 }
 // hanging straps that sway with the train
 for(let i=0;i<4;i++){
  const strap=group(root,-2.3+i*1.35,4.28,-2.2+(i%2)*1.2)
  box(strap,0,-.28,0,.05,.56,.05,'3b2a22')
  box(strap,0,-.58,0,.05,.1,.05,'3b2a22')
  box(strap,0,-.74,0,.34,.34,.06,'d9a23c')
  box(strap,0,-.76,.04,.2,.2,.03,'fff0c2')
  anim.push(t=>{strap.rotation.z=.09*sin(t*2.6+i*1.3)+.05*sin(t*5.3+i)})
 }
 // ceiling lamps
 for(let i=0;i<3;i++){
  const lx=-2.1+i*2.1
  box(root,lx,4.12,-1.0,1.1,.12,.32,'fff0bd')
  box(root,lx,4.2,-1.0,1.3,.08,.44,'d9a23c')
 }
 box(root,0,4.42,-.3,7.8,.16,9.2,'efe1c0')
 box(root,0,4.3,-3.2,7.8,.12,.24,'b98f52')
 box(root,0,4.3,2.2,7.8,.12,.24,'b98f52')
 // velvet benches on both sides, luggage racks and a suitcase
 for(const s of sides){
  const sx=s*2.85
  box(root,sx,.62,-1.6,.72,.42,2.4,'a82c42')
  box(root,sx+s*.02,1.12,-1.6,.52,1.5,2.4,'8f2038')
  box(root,sx-s*.27,1.9,-1.6,.70,.14,2.44,'d9a23c')
  box(root,sx-.27*s,.55,-.35,.9,.16,.16,'d9a23c')
  for(let j=0;j<3;j++)box(root,sx-s*.27,1.0,-2.5+j*.85,.08,.95,.08,'6c1629')
  box(root,sx-s*.5,3.32,-1.2,.8,.08,2.6,'8c6238')
  box(root,sx-s*.18,3.5,-1.2,.06,.3,2.6,'c9a15a')
 }
 box(root,2.35,3.72,-1.5,.8,.72,.42,'2d6b5a')
 box(root,2.35,3.9,-1.5,.84,.1,.46,'ffcf52')
 box(root,2.05,3.78,-1.5,.08,.5,.08,'3b2a22')
 box(root,2.65,3.78,-1.5,.08,.5,.08,'3b2a22')
 box(root,1.9,2.55,-4.02,1.1,.5,.06,'163c46')
 box(root,1.9,2.6,-3.98,.82,.24,.04,'ffcf52')
}

function buildBeachEnv(cfg){
 box(root,0,-.09,0,18,.18,18,'f4d699')
 for(let j=0;j<12;j++)box(root,0,-.02,4.4-j*.9,18,.02,.05,j%2?'e6c17e':'f8dea8')
 box(root,0,-.04,-5.0,18,.06,1.6,'e0bd86')
 // ocean layers with moving wave crests
 for(let k=0;k<5;k++){
  const sea=group(root,0,0,-5.8-k*1.9)
  box(sea,0,-.02,0,18,.05,1.95,['3fc1d4','2ea9c6','2493b8','1d7fa9','1a6f9c'][k])
  for(let i=0;i<5;i++){
   const wv=group(sea)
   box(wv,0,.035,.2,1.8+.3*sin(i*2+k),.05,.22,'c9f6ff')
   anim.push(t=>{
    wv.position.x=mod(i*4.1+k*1.3+1.2*Math.sin(t*(.8+k*.1)+i)-t*.55*(k+1)*.35+40,18)-9
    wv.position.z=.25*Math.sin(t*1.3+i+k)
   })
  }
 }
 const foam=group(root,0,.03,-5.0)
 box(foam,0,0,0,18,.05,.32,'e8fbff')
 anim.push(t=>{foam.position.z=-5.0+.35*sin(t*1.5);foam.position.y=.02+.02*sin(t*1.5)})
 // sun, clouds, gulls
 const sun=group(root,2.6,5.1,-14)
 ring(sun,0,0,3,.17,'fff6c0','ffe27a')
 ring(sun,0,0,2,.17,'fffbe0','fff0a0')
 for(let i=0;i<4;i++){
  const c=group(root,-4+i*2.6,5.6+(i%2)*.4,-13-i*.4)
  box(c,0,0,0,1.8,.36,.1,'fffdf2');box(c,.5,.2,0,1.1,.3,.1,'fffdf2');box(c,-.5,.15,0,.9,.26,.1,'fffdf2')
  anim.push(t=>{c.position.x=mod(c.position.x+t*.18+13,13)-6.5})
 }
 for(let i=0;i<3;i++){
  const g=group(root,-3+i*2.2,4.6+i*.3,-9)
  box(g,0,0,0,.12,.08,.1,'fffdf4')
  box(g,-.22,.08,0,.34,.06,.1,'fffdf4',-.35)
  box(g,.22,.08,0,.34,.06,.1,'fffdf4',.35)
  anim.push(t=>{g.position.x=mod(i*4+t*.8+16,14)-7;g.position.y=4.6+i*.3+.2*sin(t*2+i);g.rotation.z=.1*sin(t*3)})
 }
 // palm tree
 const palm=group(root,-2.85,0,-1.3)
 for(let j=0;j<7;j++)box(palm,.05*j*j*.035,j*.42,0,.34-j*.01,.44,.34,j%2?'9a6a3e':'8a5c34')
 const crown=group(palm,.62,3.05,0)
 for(let i=0;i<7;i++){
  const fr=group(crown,0,0,0)
  box(fr,.62,-.05,0,1.25,.10,.42,i%2?'3fa84f':'2f8f45')
  box(fr,1.15,-.22,0,.75,.08,.34,'4fbf5a')
  box(fr,.4,.10,0,.8,.08,.3,'57c765')
  fr.rotation.y=i*(tau/7)+.2
  anim.push(t=>{fr.rotation.z=.10*Math.sin(t*1.6+i*.8)+.04*Math.sin(t*3.1+i)})
 }
 cube(palm,.4,2.86,.16,.22,'6b4426');cube(palm,.75,2.8,-.1,.2,'7a4f2c')
 anim.push(t=>{palm.rotation.z=.012*Math.sin(t*.9)})
 // striped umbrella
 const umb=group(root,2.55,0,.2)
 box(umb,0,1.2,0,.09,2.4,.09,'e8e0cf')
 box(umb,0,2.42,0,2.5,.16,2.5,'ff6a5a')
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if((i+j)%2===0&&Math.abs(i)+Math.abs(j)<=4)box(umb,i*.44,2.32,j*.40,.4,.03,.36,'fff7df')
 box(umb,0,2.58,0,.12,.12,.12,'ffcf52')
 anim.push(t=>{umb.rotation.z=.02*Math.sin(t*1.1)})
 // towel, ball, shells
 box(root,1.9,.03,1.9,1.8,.06,.9,'3aa7c9')
 for(let j=0;j<4;j++)box(root,1.9,.065,1.55+j*.22,1.8,.02,.09,j%2?'ffcf52':'fff3d0')
 const ball=group(root,-1.7,.42,1.9)
 cube(ball,0,0,0,.62,'ff5a6a');cube(ball,.12,.16,0,.42,'fff3d0');cube(ball,-.14,-.12,.08,.32,'3aa7c9');cube(ball,.05,-.1,.25,.22,'ffcf52')
 anim.push(t=>{ball.position.y=.42+.10*abs(sin(t*1.7));ball.rotation.z=t*.5;ball.position.x=-1.7+.25*Math.sin(t*.7)})
 const boat=group(root,-1.2,.25,-12.5)
 box(boat,0,0,0,2.2,.34,.3,'f6f1e2');box(boat,0,.45,0,1.3,.18,.18,'f6f1e2');box(boat,.15,1.2,0,.08,1.5,.06,'8a5c34')
 box(boat,.52,1.25,0,.72,1.18,.05,'fff7e6');box(boat,-.22,1.05,0,.5,.8,.05,'ffcf52')
 anim.push(t=>{boat.position.x=-1.2+.8*Math.sin(t*.35);boat.rotation.z=.05*sin(t*1.1)})
 for(let i=0;i<6;i++)cube(root,-2.6+i*.9,.06,3.4-(i%2)*.5,.16,i%2?'ffd6c2':'fff0d8')
}

function buildCityEnv(cfg){
 // glowing dance floor
 for(let i=-4;i<=4;i++)for(let j=-3;j<=4;j++){
  box(root,i*1.0,-.07,j*1.0,1.0,.14,1.0,((i+j)&1)?'151233':'1d1848')
  if((i+j)%3===0)box(root,i*1.0,.005,j*1.0,.92,.02,.08,j%2?'ff3fa4':'29e7ff')
 }
 const strips=[]
 for(let k=0;k<4;k++){
  const strip=group(root,0,.02,0)
  box(strip,0,0,0,7.8,.022,.13,k%2?'29e7ff':'ff3fa4')
  anim.push(t=>{strip.position.z=mod(k*2.1+t*1.05,9)-4.5})
  strips.push(strip)
 }
 // skyline with lit windows
 const winCols=['29e7ff','ff3fa4','ffcf52','b86bff','fff3ff']
 for(let i=0;i<17;i++){
  const bx=-7.2+i*.92, baseZ=-8.6-(i%3)*2.0, bh=3.4+((i*37)%7)*.72, bw=.86+((i*13)%3)*.08
  const b=group(root,bx,bh/2,baseZ)
  box(b,0,0,0,bw,bh,1.0,i%2?'0f0d2a':'151236')
  box(b,0,bh/2+.1,0,bw+.08,.2,1.04,'241a54')
  for(let fy=0;fy<Math.floor(bh/.55)-1;fy++)for(let fx=-1;fx<=1;fx++){
   if(((i*7+fy*5+fx*3)%4+4)%4===0){
    box(b,fx*.24,-bh/2+.55+fy*.55,.52,.14,.26,.03,winCols[(i+fy)%5])
   }
  }
  if(i%4===1){
   const sign=group(b,0,bh/2-1.0,.56)
   box(sign,0,0,0,.7,1.1,.08,i%8===1?'ff3fa4':'29e7ff')
   box(sign,0,0,.05,.46,.86,.04,'1a1038')
   box(sign,0,.25,.08,.3,.08,.03,'fff3ff');box(sign,0,0,.08,.34,.08,.03,'fff3ff');box(sign,0,-.25,.08,.22,.08,.03,'fff3ff')
  }
 }
 // neon arch + speaker stacks
 for(const s of sides){
  const pole=group(root,s*3.5,0,-2.6)
  box(pole,0,2.2,0,.26,4.4,.26,'1b1638')
  box(pole,-s*.14,2.2,.14,.07,4.1,.07,s<0?'ff3fa4':'29e7ff')
  const spk=group(root,s*3.0,0,-1.4)
  box(spk,0,.9,0,1.15,1.8,1.0,'17142e')
  ring(spk,.62,.51,2,.22,'2a2750','29e7ff')
  ring(spk,1.24,.51,2,.22,'2a2750','ff3fa4')
  box(spk,0,2.0,0,1.05,.16,.9,'241a54')
  box(spk,0,-.08,0,1.2,.14,1.05,'0f0d24')
 }
 box(root,0,4.35,-2.6,7.3,.2,.3,'1b1638')
 box(root,0,4.3,-2.6,6.9,.07,.1,'29e7ff')
 // sweeping light beams
 const beamCols=['ff3fa4','29e7ff','b86bff','ffcf52']
 for(let i=0;i<4;i++){
  const beam=group(root,-2.4+i*1.6,4.25,-1.8)
  box(beam,0,-2.1,0,.16,4.2,.16,beamCols[i])
  box(beam,0,-4.25,0,.30,.12,.30,beamCols[i])
  anim.push(t=>{beam.rotation.z=.55*Math.sin(t*1.15+i*1.3);beam.rotation.x=.30*Math.cos(t*.85+i)})
 }
 // mirror ball
 const ball=group(root,0,3.9,-3.6)
 cube(ball,0,0,0,.62,'bfe9ff');cube(ball,.18,.18,.2,.26,'ffffff');cube(ball,-.2,-.12,.16,.22,'8bf3ff');cube(ball,.05,-.25,-.05,.2,'ff9ce0')
 anim.push(t=>{ball.rotation.y=t*1.2;ball.rotation.z=.2*sin(t*.7)})
 // side truss with hanging lights
 for(const s of sides){
  const truss=group(root,s*3.2,4.1,1.2)
  box(truss,0,0,0,.16,.5,2.6,'1b1638')
  for(let j=0;j<3;j++){
   const lamp=group(truss,0,-.32,-.9+j*.9)
   cube(lamp,0,0,0,.24,j%2?'ff3fa4':'29e7ff')
   anim.push(t=>{lamp.position.y=-.32-.08*(0.5+0.5*sin(t*4.2+j+s))})
  }
 }
 // neon heart sign high on the right
 const sign=group(root,2.35,3.15,-3.2)
 heart(sign,0,0,0,.11,'ff3fa4')
 box(sign,0,-.4,0,1.1,.07,.07,'29e7ff')
}

function buildClassroomEnv(cfg){
 for(let j=0;j<16;j++)box(root,0,-.06,4.2-j*.55,8.4,.12,.52,j%2?'b98552':'a9794a')
 // back wall, wainscot and rail
 box(root,0,2.42,-4.3,8.4,5.0,.3,'efe6cf')
 box(root,0,.65,-4.3,8.4,1.4,.3,'9db79a')
 box(root,0,1.36,-4.13,8.4,.1,.06,'d9a23c')
 // chalkboard with doodles
 const board=group(root,0,2.55,-4.12)
 box(board,0,0,0,4.4,2.4,.12,'8a5a32')
 box(board,0,0,.07,4.12,2.12,.08,'2f5d4a')
 box(board,0,-1.1,.16,4.3,.08,.16,'c9a25a')
 box(board,-1.4,-1.04,.2,.22,.06,.07,'fffdf0')
 box(board,-1.0,-1.04,.2,.16,.06,.07,'ffe27a')
 pixels(board,['..www..','.w...w.','w.....w','w.....w','w.....w','.w...w.','..www..'],-1.25,.5,.13,.10,{w:'f6f3e2'})
 pixels(board,['....w....','...www...','wwwwwwwww','.wwwwwww.','..wwwww..','.wwwwwww.','wwwwwwwww'],.15,.58,.13,.095,{w:'ffe27a'})
 pixels(board,['wwwwwww','......w','....ww.','...w...','..w....','.w.....','wwwwwww'],1.45,.6,.13,.09,{w:'9fe3c2'})
 pixels(board,['..www..','.w...w.','w.....w','w.....w','w.....w','.w...w.','..www..'],-1.2,-.35,.13,.075,{w:'9fe3c2'})
 pixels(board,['....w....','...www...','wwwwwwwww','.wwwwwww.','..wwwww..','.wwwwwww.','wwwwwwwww'],.1,-.35,.13,.075,{w:'f6f3e2'})
 // wall clock with turning hands
 const clock=group(root,0,3.98,-4.12)
 ring(clock,0,.10,3,.15,'fff7e0','8a5a32')
 const handMin=group(clock,0,0,.21),handHour=group(clock,0,0,.23)
 box(handMin,.18,0,0,.42,.05,.04,'2b2b33')
 box(handHour,.11,.05,.005,.24,.07,.04,'2b2b33')
 anim.push(t=>{handMin.rotation.z=-t*.30;handHour.rotation.z=-t*.025})
 // side window with daylight and curtain
 const win=group(root,-3.35,2.75,-4.12)
 box(win,0,0,0,1.15,2.15,.06,'cfeefe')
 box(win,0,1.13,.04,1.35,.12,.12,'f6f1e3')
 box(win,0,-1.13,.04,1.35,.12,.12,'f6f1e3')
 box(win,-.62,0,.04,.12,2.15,.12,'f6f1e3')
 box(win,.62,0,.04,.12,2.15,.12,'f6f1e3')
 box(win,0,0,.05,.08,2.1,.1,'f6f1e3')
 const curtain=group(root,-2.65,2.75,-4.02)
 box(curtain,0,0,.02,.3,2.25,.06,'f4ead0')
 anim.push(t=>{curtain.rotation.z=.04*sin(t*1.2)})
 // bookshelf
 const shelf=group(root,3.25,0,-4.0)
 box(shelf,0,1.5,0,1.5,3.0,.5,'8a5a32')
 for(let j=0;j<4;j++){
  box(shelf,0,.5+j*.68,.26,1.3,.08,.1,'6e4526')
  for(let i=0;i<6;i++)box(shelf,-.48+i*.19,.85+j*.68,.27,.14,.5-(i%3)*.08,.26,['e05a4e','3b82c4','ffcf52','4fae72','a86bd4','f28b30'][(i+j)%6])
 }
 // pennant banner
 for(let i=0;i<9;i++){
  const bx=-3.2+i*.8
  box(root,bx,4.02,-4.08,.5,.42,.05,['e05a4e','ffcf52','3b82c4','4fae72'][i%4])
  box(root,bx,3.72,-4.08,.32,.18,.06,['ffcf52','3b82c4','e05a4e','4fae72'][(i+1)%4])
 }
 // ceiling, beams and turning fan
 box(root,0,4.5,0,8.4,.14,9.2,'f6f1e3')
 box(root,0,4.39,-2.5,8.4,.1,.2,'e2d7be')
 box(root,0,4.39,1.5,8.4,.1,.2,'e2d7be')
 const fan=group(root,0,4.16,-.6)
 box(fan,0,-.1,0,.1,.3,.1,'6e4526')
 const blades=group(fan,0,-.28,0)
 for(let i=0;i<4;i++){const b=group(blades);box(b,.85,0,0,1.5,.06,.22,'b98f52');b.rotation.y=i*pi/2}
 anim.push(t=>{blades.rotation.y=t*1.4})
 // teacher desk at the right
 const td=group(root,2.55,0,-2.6)
 box(td,0,.95,0,2.0,.12,1.0,'8a5a32')
 box(td,0,.47,0,1.8,.9,.8,'6e4526')
 box(td,-.55,1.16,0,.42,.3,.3,'3b82c4');box(td,-.55,1.35,0,.36,.08,.34,'fff3cf')
 cube(td,.55,1.2,0,.36,'e05a4e');cube(td,.55,1.48,0,.24,'ffcf52')
 // student desk in front of the character
 const desk=group(root,0,0,.62)
 box(desk,0,1.02,0,2.7,.12,1.05,'c68f4f')
 box(desk,0,1.09,0,2.5,.05,.9,'d9a866')
 box(desk,0,.56,.52,2.5,.86,.1,'a9794a')
 for(const s of sides){box(desk,s*1.18,.5,0,.12,1.0,.9,'8a5a32');box(desk,s*1.18,.5,.5,.12,1.0,.1,'8a5a32')}
 box(desk,-.55,1.1,-.05,.62,.03,.44,'fff3cf')
 box(desk,-.55,1.115,-.05,.05,.01,.44,'e05a4e')
 box(desk,.42,1.13,.18,.16,.16,.16,'3b82c4');box(desk,.42,1.22,.18,.05,.16,.05,'ffcf52')
 // chair behind the character
 box(root,0,.55,-.55,1.0,.12,.9,'8a5a32')
 box(root,0,1.15,-.98,1.0,1.2,.1,'8a5a32')
 // floating dust motes in the daylight
 for(let i=0;i<10;i++){
  const d=group(root,0,0,0)
  cube(d,0,0,0,.05,'fff8dd')
  anim.push(t=>{
   d.position.x=-2.3+mod(i*.7+t*(.08+.02*(i%3)),4.6)
   d.position.y=1.4+mod(i*.9+t*.05,3.0)
   d.position.z=-2.5+((i*.6)%3)
  })
 }
}

/* ---------------------------------------------------------------------
   Template application
   --------------------------------------------------------------------- */
function applyWorkflowTemplate(templateKey){
 workflowKey=WORKFLOW_TEMPLATES[templateKey]?templateKey:'train'
 activeCfg=activeWorkflow()
 if(movie){
  try{movie.renderer.dispose()}catch{}
  try{movie.renderer.forceContextLoss&&movie.renderer.forceContextLoss()}catch{}
  movie=null
 }
 if(!loaded&&el('loading')){
  el('loading').textContent=activeCfg.env==='train'?'Building the train…':activeCfg.env==='beach'?'Building the beach…':activeCfg.env==='city'?'Building the neon club…':'Building the classroom…'
 }
 if(loaded&&typeof media!=='undefined'&&media)draw(media.currentTime,playing?450:720)
}

/* ---------------------------------------------------------------------
   Film builder — instanced renderer with per-template lighting + sky
   --------------------------------------------------------------------- */
function makeFilm(){
 resetWorld()
 const cfg=activeCfg||(activeCfg=activeWorkflow())
 const env=cfg.env
 if(env==='beach')buildBeachEnv(cfg)
 else if(env==='city')buildCityEnv(cfg)
 else if(env==='classroom')buildClassroomEnv(cfg)
 else buildTrainEnv(cfg)
 activeRig=buildCharacter(cfg.character,cfg.palette,cfg.props)

 const lc=cfg.light
 const mood={value:new T.Vector4()},lampPos={value:new T.Vector3()},sunsetMix={value:0},pulse={value:0}
 const uWeather={value:1},uWarm={value:0},uBright={value:0},uNight={value:0},uDay={value:0},uStrobe={value:0}
 const uFog={value:new T.Vector3(...lc.fog)}
 const uSkyLow={value:new T.Vector3(...lc.skyLow)},uSkyHigh={value:new T.Vector3(...lc.skyHigh)},uSkyGlow={value:new T.Vector3(...lc.glow)}
 const uAmbient={value:new T.Vector3(...lc.ambient)},uBounce={value:new T.Vector3(...lc.bounce)},uRim={value:new T.Vector3(...lc.rim)},uSun={value:new T.Vector3(...lc.sun)}

 const renderer=new T.WebGLRenderer({alpha:false,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
 const world=new T.Scene(),camera=new T.PerspectiveCamera(46,9/16,.2,116)
 const sun=new T.OrthographicCamera(-5,5,5,-5,1,30)
 sun.position.set(-7,12,6);sun.lookAt(0,.72,0);sun.updateMatrixWorld()
 const size=1024
 const rt=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const lightMatrix=new T.Matrix4().multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)
 const material=new T.ShaderMaterial({
  uniforms:{mood,lampPos,sunsetMix,pulse,shadows:{value:rt.depthTexture},lightMatrix:{value:lightMatrix},
   uWeather,uWarm,uBright,uNight,uDay,uStrobe,uFog,uAmbient,uBounce,uRim,uSun},
  vertexShader:`
   varying vec3 surface,normalW,tint,lightCoord;
   varying float fog; varying vec3 base,glare; varying float direct;
   varying vec2 fuv;
   uniform mat4 lightMatrix;
   uniform vec3 uAmbient,uBounce,uRim,uSun;
   void main(){
    vec4 w=instanceMatrix*vec4(position,1.);
    vec4 eye=viewMatrix*w;
    surface=w.xyz;
    normalW=normalize(mat3(instanceMatrix)*normal);
    fuv=uv;
    tint=instanceColor;
    lightCoord=(lightMatrix*w).xyz*.5+.5;
    fog=max(0.,-eye.z-17.);
    vec3 n=normalW;
    vec3 light=normalize(vec3(-7.,11.28,6.));
    direct=max(0.,dot(n,light));
    vec3 view=normalize(cameraPosition-surface);
    float rim=pow(1.-max(0.,dot(n,view)),3.);
    base=tint*(uAmbient+n.y*uBounce)+uRim*(.067*rim);
    float spec=pow(max(0.,dot(n,normalize(view+light))),24.);
    glare=(tint*uSun+uRim*.035)*direct+vec3(.1,.082,.049)*spec;
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   varying vec3 surface,normalW,tint,lightCoord;
   varying float fog; varying vec3 base,glare; varying float direct;
   varying vec2 fuv;
   uniform sampler2D shadows;
   uniform float pulse;
   uniform vec4 mood;
   uniform float sunsetMix;
   uniform vec3 lampPos;
   uniform float uWeather,uWarm,uBright,uNight,uDay,uStrobe;
   uniform vec3 uFog;
   float pcf(float bias){
    vec3 l=lightCoord;
    if(min(min(l.x,1.-l.x),min(l.y,1.-l.y))<.006||l.z>1.)return 0.;
    float shade=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     float v=texture2D(shadows,l.xy+vec2(float(i),float(j))*.00163).r;
     shade+=smoothstep(.0001,.00185,l.z-bias-v);
    }
    return shade/9.;
   }
   void main(){
    vec3 n=normalW;
    float shade=fog<4.?pcf(.00042+.00126*(1.-direct)):0.;
    float day=(1.-shade)*direct;
    vec3 col=base*(1.-shade*.115)+glare*(1.-shade);
    float ao=.85+.15*smoothstep(.0,.42,abs(surface.y));
    vec2 edges=min(fuv,1.-fuv);
    col+=vec3(.045,.031,.02)*(1.-smoothstep(.0,.027,min(edges.x,edges.y)))*day;
    if(surface.z>-3.0){
     if(surface.y>0.001){
      col*=ao;
      col+=vec3(1.,.54,.26)*max(0.,-n.x)*.12*(1.-shade);
     }
     if(abs(surface.y)<.001&&n.y>.9){
      vec2 p=vec2(abs(surface.x)-1.29,surface.z-.05);
      col*=1.-.29*exp(-dot(p,p)*2.6);
     }
     if(surface.y<-.3)col*=.81+.19*smoothstep(.31,.72,-surface.y);
     if(surface.y< -1.8&&abs(surface.x)>1.38&&surface.z>1.65&&tint.r>.97)col+=vec3(.27,.15,.038)*pulse;
    }
    float dawn0=mood.x,amber0=mood.y,rain0=mood.z,gold0=mood.w;
    float dawn=dawn0*uWeather,rain=rain0*uWeather,sm=sunsetMix*uWeather;
    float dist=length((surface-lampPos)*vec3(1.,1.,1.28));
    float lamp=(amber0*uWeather)/(1.+dist*dist*1.28);
    float face=1.-smoothstep(2.,6.,-surface.z);
    float key=smoothstep(-.16,.9,surface.y);
    float gleam=.5+.5*dot(n,normalize(lampPos-surface));
    vec3 nightC=vec3(.191,.258,.53)+face*vec3(.205,.11,.053)+face*key*vec3(.19,.121,.054);
    nightC+=vec3(.14,.133,.175)*max(0.,n.y);
    vec3 dusk=vec3(1.08,.786,.761)+n.y*vec3(.08,.059,.03);
    col*=mix(mix(vec3(1.),dusk,sm),nightC,dawn);
    col+=dawn*vec3(.035,.008,.094);
    col=mix(col,col*vec3(.436,.571,.828)+vec3(.038,.052,.116),rain*(1.-.67*face));
    col+=lamp*vec3(1.52,.813,.19)*(.27+gleam)*(.32+tint);
    col+=gold0*uWeather*vec3(.25,.137,.02)*max(0.,n.y+.37)*face;
    if(surface.z>2.29&&surface.y<-.42)col=mix(col,tint,.58);
    if(surface.z>1.45&&abs(surface.x)>1.25&&surface.y< -1.73&&tint.r>.968&&tint.g>.73)col+=vec3(.84,.64,.29)*(.46+.53*dawn+.19*pulse);
    if(surface.y>0.&&surface.z>-3.2&&tint.r>.96&&tint.g>.87)col+=vec3(.24,.22,.14)*dawn;
    col=mix(col,col*vec3(1.10,.99,.86)+vec3(.06,.03,.005),uWarm);
    col=mix(col,col*vec3(1.07,1.07,1.05)+vec3(.022,.026,.032),uBright);
    col=mix(col,col*vec3(.60,.62,.86)+vec3(.03,.02,.07),uNight);
    col=mix(col,col*vec3(1.03,1.035,1.02)+vec3(.018,.02,.022),uDay);
    col+=uStrobe*(.14+.34*pulse)*vec3(.5,.4,.85)*(.3+.7*max(0.,n.y+.2));
    float neon=max(tint.r,max(tint.g,tint.b));
    float sat=neon-min(tint.r,min(tint.g,tint.b));
    col+=tint*uNight*step(.9,neon)*step(.45,sat)*(.55+.45*pulse);
    vec3 origFog=mix(vec3(.824,.975,1.),vec3(.505,.68,.892),rain);
    origFog=mix(origFog,vec3(1.,.713,.534),sm);
    origFog=mix(origFog,vec3(.218,.182,.451),dawn);
    vec3 fogColor=mix(uFog,origFog,uWeather);
    col=mix(col,fogColor,1.-exp(-fog*(.008+.000155*fog)));
    gl_FragColor=vec4(col,1.);
   }`
 })
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),material,blocks.length)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false
 world.add(mesh)
 const plain=new T.ShaderMaterial({
  vertexShader:'void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader:'void main(){gl_FragColor=vec4(1.);}'
 })
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{mood,sunsetMix,pulse,uWeather,uStrobe,uSkyLow,uSkyHigh,uSkyGlow},depthWrite:false,depthTest:true,
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}',
  fragmentShader:`varying vec2 v;uniform vec4 mood;uniform float sunsetMix;uniform float pulse;
   uniform float uWeather,uStrobe;uniform vec3 uSkyLow,uSkyHigh,uSkyGlow;
   void main(){
    vec3 bg=mix(uSkyLow,uSkyHigh,smoothstep(.36,1.08,v.y));
    vec2 d=(v-vec2(.5,.62))*vec2(1.,1.777);
    bg+=uSkyGlow*exp(-5.8*length(d));
    vec3 orig=mix(vec3(.86,.986,1.),vec3(.049,.532,.92),smoothstep(.49,1.08,v.y));
    vec2 d0=(v-vec2(.095,.74))*vec2(1.,1.777);
    orig+=vec3(.34,.13,.018)*exp(-6.4*length(d0));
    orig=mix(orig,mix(vec3(.775,.827,.96),vec3(.116,.176,.378),smoothstep(.49,1.03,v.y)),mood.z);
    orig=mix(orig,mix(vec3(1.,.661,.386),vec3(.64,.266,.73),smoothstep(.627,1.02,v.y)),sunsetMix);
    vec3 night=mix(vec3(.46,.255,.605),vec3(.028,.058,.205),smoothstep(.5,.994,v.y));
    vec2 p=floor(v*vec2(230.,409.))/230.;
    vec2 m=p-vec2(.847,1.383);
    float crescent=step(length(m),.069)*step(.067,length(m-vec2(-.028,.029)));
    night+=vec3(.224,.275,.342)*exp(-14.*length(m))+vec3(.83,.804,.58)*crescent;
    orig=mix(orig,night,mood.x);
    bg=mix(bg,orig,uWeather);
    bg+=uStrobe*(.10+.22*pulse)*vec3(.45,.35,.8)*smoothstep(.15,.95,v.y);
    gl_FragColor=vec4(bg,1.);
   }`}))
 sky.frustumCulled=false;sky.renderOrder=1
 world.add(sky)
 const tmp=new T.Matrix4()
 function render(t,w,h){
  if(renderer.domElement.width!==w)renderer.setSize(w,h,false)
  const mediaTime=mod(t,L)
  const b=mix((mediaTime-trackOffset)/trackBeat,84-trackOffset/trackBeat,ramp(56.927,L,mediaTime))
  const beatPhase=b*tau
  const beatEnergy=.55+.45*pow(.5+.5*cos(beatPhase),2)
  // template lighting uniforms
  material.uniforms.uWeather.value=lc.weather
  material.uniforms.uWarm.value=lc.warm
  material.uniforms.uBright.value=lc.bright
  material.uniforms.uNight.value=lc.night
  material.uniforms.uDay.value=lc.day
  material.uniforms.pulse.value=.5+.5*cos(beatPhase)
  material.uniforms.uStrobe.value=lc.strobe?lc.strobe*(.35+.65*pow(.5+.5*cos(beatPhase*2),3)):0
  if(lc.weather){
   const at=actionTime(mediaTime)
   mood.value.set(darken(at),amber(at),storm(at),golden(at))
   lampPos.value.set(.082,lampY(at,b),.48)
   sunsetMix.value=sunset(at)
  }else{
   mood.value.set(0,0,0,0)
   sunsetMix.value=0
   lampPos.value.set(0,0,0)
  }
  for(const a of anim)a(mediaTime)
  applyChoreography(cfg.motion,mediaTime,60/trackBeat,beatEnergy,activeIndex(mediaTime)>=0)
  root.updateMatrixWorld()
  root.traverse(node=>node.shown=node.visible&&(!node.parent||node.parent.shown))
  let i=0
  const order=[]
  for(const item of blocks){
   const [node,m]=item
   if(!node.shown)continue
   const e=tmp.multiplyMatrices(node.matrixWorld,m).elements
   const z=e[14],x=e[12],y=e[13],depth=15-z,hw=abs(e[0])+abs(e[8])+abs(e[4])
   if(abs(x)>Math.max(5.4,.27*depth+.216*abs(z))+.51*hw)continue
   if(!item[3])item[3]=new T.Matrix4()
   item[3].copy(tmp);item[4]=z
   order.push(item)
  }
  order.sort((a,b)=>b[4]-a[4])
  for(const [node,m,c,mat] of order){
   if(!node.shown)continue
   mesh.setMatrixAt(i,mat);mesh.setColorAt(i++,c)
  }
  mesh.count=i
  mesh.instanceMatrix.needsUpdate=true
  if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  workflowCamera(camera,mediaTime,cfg)
  camera.updateMatrixWorld()
  sky.visible=false;world.overrideMaterial=plain
  renderer.setRenderTarget(rt);renderer.render(world,sun)
  sky.visible=true;world.overrideMaterial=null
  renderer.setRenderTarget(null);renderer.render(world,camera)
  return renderer.domElement
 }
 return {render,renderer,camera}
}

function workflowCamera(camera,t,cfg){
 const cam=(cfg||activeCfg||activeWorkflow()).camera||{distance:10.6,target:1.6,pitch:.1,yawSway:.05,swaySpeed:.35,drift:.22}
 const a=tau*t/L
 const yaw=sin(a*cam.swaySpeed*3+.4)*cam.yawSway+sin(a*cam.swaySpeed*7+.9)*cam.yawSway*.35
 const pitch=cam.pitch+.02*sin(a*cam.swaySpeed*4+.6)
 const r=cam.distance+sin(a*cam.swaySpeed*3+.2)*cam.drift
 const target=cam.target+.04*sin(a*cam.swaySpeed*5+.7)
 camera.position.set(sin(yaw)*r,target+sin(pitch)*r,cos(yaw)*r)
 camera.lookAt(0,target,0)
}

/* ---- overrides: template-aware effects, glints, captions ---- */
function effects(c,t){
 const cfg=activeCfg||activeWorkflow()
 const glimmer=(x,y,z,r,a,hue)=>{
  if(!movie)return
  const p=new T.Vector3(x,y,z).project(movie.camera)
  const gx=(p.x+1)*270,gy=(1-p.y)*480
  const grad=c.createRadialGradient(gx,gy,0,gx,gy,r)
  grad.addColorStop(0,'rgba('+hue+','+a+')');grad.addColorStop(.34,'rgba('+hue+','+a*.394+')');grad.addColorStop(1,'rgba('+hue+',0)')
  c.fillStyle=grad;c.fillRect(gx-r,gy-r,r*2,r*2)
 }
 c.save();c.scale(c.canvas.width/540,c.canvas.width/540)
 c.globalCompositeOperation='lighter'
 if(cfg.env==='train'){
  const b=(t-trackOffset)/trackBeat,at=actionTime(t)
  if(amber(at))glimmer(.082,lampY(at,b),.452,118,amber(at)*.667,'255,149,40')
  for(let s of sides)glimmer(s*1.68,-2.061,1.71,69,.351+.281*darken(at)+.06*sin(tau*b),'255,184,62')
  if(golden(at))glimmer(1.41,3.22,-2.72,235,golden(at)*.221,'255,188,51')
  if(at>56.21&&at<57.04)glimmer(3.8*ramp(56.51,57.04,at),-1.41,2.42,129,gate(at,56.21,57.015,.241)*.281,'255,197,58')
 }else if(cfg.env==='beach'){
  glimmer(2.6,5.1,-13.8,210,.40+.05*sin(t*1.7),'255,236,150')
  glimmer(-2.2,3.3,-1.2,95,.18,'255,220,140')
 }else if(cfg.env==='city'){
  const b=(t-trackOffset)/trackBeat,p=pow(.5+.5*cos(b*tau),3)
  glimmer(-2.4,4.6,-6.3,190,.28+.25*p,'255,70,180')
  glimmer(2.6,4.2,-6.5,190,.28+.25*p,'60,220,255')
  glimmer(0,1.2,.4,210,.10+.18*p,'160,90,255')
 }else{
  glimmer(-3.2,2.9,-4.0,170,.28,'255,246,210')
  glimmer(.5,2.6,-4.0,200,.12,'210,235,255')
 }
 c.restore()
}

function glints(c,t){
 const cfg=activeCfg||activeWorkflow()
 const lc=cfg.light
 t=mod(t,L)
 c.save()
 c.scale(c.canvas.width/540,c.canvas.width/540)
 if(lc.weather||lc.night){
  for(let i=0;i<156;i++){
   let x=10+mod(1413.4*sin(i*3.982+4),520),y=12+mod(1232.2*cos(i*2.75+2.27),256)
   let u=.5+.5*sin(phi(t)*(18+i%16)+i*12.221)
   if(i>11&&lc.weather&&!darken(t))continue
   if(i>11&&lc.night&&u<.35)continue
   let r=(.48+.52*u)*(i%13===0?9:i%4===0?4:2.28)
   c.globalAlpha=lc.night?.45+.55*u:lc.weather?(i>11?darken(t)*(.35+.65*u):.85):.5
   c.fillStyle=lc.night?(i%3===0?'#ff9ce0':'#8bf3ff'):(i%3===0?'#ffef9f':'#fffcf3')
   c.fillRect(x-r*.225,y-r,r*.45,r*2)
   c.fillRect(x-r,y-r*.225,r*2,r*.45)
  }
 }else{
  for(let i=0;i<26;i++){
   let x=18+mod(271.3*sin(i*2.982+1.4)+280,504),y=16+mod(233.7*cos(i*1.75+2.1)+140,300)
   let u=.5+.5*sin(phi(t)*(12+i%9)+i*9.221)
   let r=(.5+.5*u)*(i%7===0?5:2.2)
   c.globalAlpha=.16+.32*u
   c.fillStyle=i%3===0?'#fff6cf':'#ffffff'
   c.fillRect(x-r*.25,y-r,r*.5,r*2)
   c.fillRect(x-r,y-r*.25,r*2,r*.5)
  }
 }
 c.restore()
}

function skyWords(c,t){
 const cfg=activeCfg||activeWorkflow()
 const cap=cfg.caption||{top:'#fff786',bottom:'#ffb52f',stroke:'#361d46',shadow:'#1f183c',plate:'rgba(20,16,32,.5)'}
 c.save();c.scale(c.canvas.width/540,c.canvas.width/540)
 const layout=lyricLayout(c,t,movie?projectedFaces(movie.camera):[])
 if(!layout){c.restore();return}
 const {rows,size,top,rowHeight,halfWidth,blockHeight}=layout
 // High-contrast plate keeps captions readable over any template
 const padX=18,padY=7
 c.fillStyle=cap.plate
 c.beginPath()
 c.roundRect(270-halfWidth-padX,top-padY,halfWidth*2+padX*2,blockHeight+padY*2.4,16)
 c.fill()
 c.strokeStyle='rgba(255,255,255,.16)'
 c.lineWidth=1.5
 c.stroke()
 c.font=lyricStyle(size);c.textAlign='center';c.textBaseline='top';c.lineJoin='round'
 for(let j=0;j<rows.length;j++){
  const y=top+j*rowHeight
  c.strokeStyle=cap.shadow;c.lineWidth=10;c.strokeText(rows[j],270,y+7)
  c.strokeStyle=cap.stroke;c.lineWidth=6.5;c.strokeText(rows[j],270,y)
  const grad=c.createLinearGradient(0,y,0,y+size)
  grad.addColorStop(0,cap.top);grad.addColorStop(.58,cap.top);grad.addColorStop(1,cap.bottom)
  c.fillStyle=grad;c.fillText(rows[j],270,y)
 }
 c.restore()
}

// ---- wire the template + override selectors ----
activeCfg=activeWorkflow()
if(el('env'))el('env').onchange=()=>applyWorkflowTemplate(el('env').value)
if(el('character'))el('character').onchange=()=>applyWorkflowTemplate(el('env')?el('env').value:'train')
if(el('motion'))el('motion').onchange=()=>applyWorkflowTemplate(el('env')?el('env').value:'train')
