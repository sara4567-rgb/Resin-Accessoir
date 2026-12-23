import { useEffect, useId, useRef, useState } from 'react'
import { field, Icon, outline, Photo, solid, Tag, useT } from './App'
import { colors, type Text } from './content'

type Design={shape:number;color:number;flower:number;gold:boolean;decor:number;texture:number;finish:number}
const initial:Design={shape:0,color:0,flower:1,gold:true,decor:0,texture:0,finish:0}
const shapes:Text[]=[['Oval','Ovale','بيضاوي'],['Teardrop','Goutte','قطرة'],['Cushion','Coussin','مربّع مستدير'],['Round','Rond','دائري']]
const flowers:Text[]=[['None','Aucune','بلا زهور'],['Wild rose','Rose sauvage','ورد بري'],['Daisy','Marguerite','أقحوان'],['Lavender','Lavande','لافندر']]
const decorations:Text[]=[['None','Aucun','بلا زينة'],['Pearls','Perles','لآلئ'],['Silver flecks','Éclats argentés','رقائق فضية']]
const textures:Text[]=[['Suede','Daim','جلد شمواه'],['Linen','Lin','كتان'],['Stone','Pierre','حجر']]
const finishes:Text[]=[['Gloss','Brillant','لامع'],['Satin','Satiné','ساتان'],['Frosted','Dépoli','مطفي']]
const silhouettes=['M200 90C320 90 337 386 200 390C63 386 80 90 200 90Z','M200 87C224 87 311 218 311 281C311 347 259 388 200 388C141 388 89 347 89 281C89 218 176 87 200 87Z','M142 100H258Q307 100 307 151V330Q307 380 258 380H142Q93 380 93 330V151Q93 100 142 100Z','M200 112a126 126 0 1 1 0 252a126 126 0 1 1 0-252Z']
function Concept({design,svgRef}:{design:Design;svgRef:React.RefObject<SVGSVGElement|null>}) {
  const prefix=useId().replace(/[^a-zA-Z0-9]/g,''); const t=useT()
  const ref=(s:string)=>`url(#${prefix}-${s})`
  const path=silhouettes[design.shape];const color=colors[design.color].hex
  const points=[[157,180,17],[225,150,12],[234,247,23],[175,270,16],[211,329,10],[166,218,11],[247,204,9]]
  return <svg role="img" aria-label={t(['Live jewelry concept','Concept de bijou en direct','تصوّر الحُليّ الحي'])} ref={svgRef} viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" className="block max-h-[560px] w-full" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id={`${prefix}-gold`} x2="1" y2="1"><stop stopColor="#785335"/><stop offset=".24" stopColor="#fff1b8"/><stop offset=".39" stopColor="#a67644"/><stop offset=".62" stopColor="#dcb47c"/><stop offset=".79" stopColor="#684121"/><stop offset="1" stopColor="#ebc793"/></linearGradient>
      <radialGradient id={`${prefix}-surface`} cx=".4" cy=".24" r=".8"><stop stopColor={design.texture===0?'#63505c':design.texture===1?'#d9c1aa':'#6f6964'}/><stop offset="1" stopColor={design.texture===0?'#251a24':design.texture===1?'#9b7867':'#332d2f'}/></radialGradient>
      <radialGradient id={`${prefix}-resin`} cx=".32" cy=".25" r=".82"><stop stopColor="#fff7df" stopOpacity=".88"/><stop offset=".3" stopColor={color} stopOpacity=".78"/><stop offset=".8" stopColor={color}/><stop offset="1" stopColor="#473139"/></radialGradient>
      <linearGradient id={`${prefix}-gloss`} x2="1" y2="1"><stop stopColor="#fffbed" stopOpacity=".85"/><stop offset=".42" stopColor="#fff3ed" stopOpacity="0"/><stop offset=".87" stopColor="#fff3ed" stopOpacity="0"/><stop offset="1" stopColor="#fff3ed" stopOpacity=".56"/></linearGradient>
      <filter id={`${prefix}-shadow`} x="-50%" width="200%" y="-35%" height="180%"><feDropShadow dx="4" dy="16" stdDeviation="14" floodColor="#211118" floodOpacity=".65"/></filter>
      <pattern id={`${prefix}-weave`} width={design.texture===1?'5':'17'} height={design.texture===1?'5':'17'} patternUnits="userSpaceOnUse"><path d={design.texture===1?'M0 0v5M0 0h5':'M0 2l3 1m9 7 2-1m-8 4 2 1'} stroke="#f9dcd1" strokeOpacity={design.texture===1?.22:.14} strokeWidth=".65"/></pattern>
      <clipPath id={`${prefix}-edge`}><path d={path}/></clipPath>
    </defs>
    <rect width="400" height="460" fill={ref('surface')}/><rect width="400" height="460" fill={ref('weave')}/>
    <g transform="rotate(-11 200 230)" filter={ref('shadow')}>
      <path d="M121-20Q130 39 198 76Q252 40 294-20" stroke={ref('gold')} strokeWidth="4" fill="none" strokeDasharray="3 2"/>
      <ellipse cx="200" cy={design.shape===3?98:design.shape===2?87:79} rx="11" ry="17" fill="none" stroke={ref('gold')} strokeWidth="5"/>
      <path d={path} fill={ref('resin')} stroke={ref('gold')} strokeWidth="10"/>
      <g clipPath={ref('edge')}>
        {design.flower>0&&points.map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${i*37})`}>
          <path d="M0 0Q10 32 0 62M4 36q-18-13-19-1q7 9 19 1M5 27q13-15 20-9q-2 12-20 9" fill="#676b42" stroke="#71653d" strokeWidth="1.45" opacity=".77"/>
          {Array.from({length:design.flower===1?6:design.flower===2?10:7},(_,j)=><ellipse key={j} transform={`rotate(${j*(design.flower===2?36:60)})`} cx="0" cy={design.flower===3?-j*3-r*.25:-r*.55} rx={r*(design.flower===2?.21:.37)} ry={r*(design.flower===3?.23:.64)} stroke="#a26f72" strokeWidth=".55" fill={design.flower===1?['#dfa4a1','#d1848f','#edb8a8'][j%3]:design.flower===2?'#f9ead7':['#9c73b2','#a48bc8','#786497'][j%3]}/>)}
          <circle r={r*.23} fill="#b48246"/><circle cx="-1" cy="-1" r={r*.12} fill="#e8c283"/>
        </g>)}
        {design.gold&&Array.from({length:37},(_,i)=><path key={i} transform={`translate(${106+(i*39)%188} ${118+(i*67)%245}) rotate(${i*23})`} d={`M0 0l${2+i%8} 1 -2 4 -3 1z`} fill={ref('gold')} opacity={.45+i%4*.14}/>)}
        {design.decor>0&&Array.from({length:14},(_,i)=><circle key={i} cx={119+(i*31)%156} cy={130+(i*71)%221} r={2+i%3} fill={design.decor===1?'#fff5ed':'#bdc5cf'} stroke={design.decor===1?'#d9af8e':'#eef1ff'} strokeWidth="1"/>)}
        <path d={path} fill={design.finish===2?'#f6eee9':ref('gloss')} opacity={[.86,.3,.36][design.finish]}/>
        {design.finish===0&&<path d="M120 231Q119 169 151 132" stroke="#fffae9" strokeOpacity=".66" strokeWidth="4" fill="none" strokeLinecap="round"/>}
      </g>
      <path d={path} fill="none" stroke="#fff2cc" strokeOpacity=".65" strokeWidth="1.4"/>
    </g>
  </svg>
}
function Select({label,options,value,change}:{label:Text;options:Text[];value:number;change:(v:number)=>void}) {
  const t=useT()
  return <label className="min-w-0"><span className="mb-1.5 block text-sm font-medium">{t(label)}</span><select className={field} value={value} onChange={e=>change(+e.target.value)}>{options.map((a,i)=><option key={i} value={i}>{t(a)}</option>)}</select></label>
}
function Customizer({design,update,reset,generate}:{design:Design;update:(d:Design)=>void;reset:()=>void;generate?:()=>void}) {
  const t=useT(); const svg=useRef<SVGSVGElement>(null);const change=(key:keyof Design,v:number|boolean)=>update({...design,[key]:v})
  function download(){if(!svg.current)return;const copy=svg.current.cloneNode(true) as SVGSVGElement;copy.setAttribute('width','800');copy.setAttribute('height','920');copy.removeAttribute('class');const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='resin-art-concept.svg';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),2000)}
  return <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
    <div className="min-w-0 border border-[var(--line)] bg-[var(--panel)]"><div className="border-b border-[var(--line)] px-4 py-3"><Tag>{t(['LIVE PREVIEW','APERÇU EN DIRECT','معاينة حية'])}</Tag></div><div className="bg-[#332530]"><Concept design={design} svgRef={svg}/></div></div>
    <section className="border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6"><h2 className="font-display text-4xl">{t(['Compose your piece','Composez votre bijou','ابتكر قطعتك'])}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">
      <Select label={['Shape','Forme','الشكل']} options={shapes} value={design.shape} change={v=>change('shape',v)}/>
      <Select label={['Resin color','Couleur de la résine','لون الراتنج']} options={colors.map(c=>c.name)} value={design.color} change={v=>change('color',v)}/>
      <Select label={['Dried flowers','Fleurs séchées','زهور مجففة']} options={flowers} value={design.flower} change={v=>change('flower',v)}/>
      <Select label={['Decoration','Décoration','الزينة']} options={decorations} value={design.decor} change={v=>change('decor',v)}/>
      <Select label={['Background texture','Texture de fond','ملمس الخلفية']} options={textures} value={design.texture} change={v=>change('texture',v)}/>
      <Select label={['Finish','Finition','اللمسة النهائية']} options={finishes} value={design.finish} change={v=>change('finish',v)}/>
    </div><label className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={design.gold} onChange={e=>change('gold',e.target.checked)} className="size-5 accent-[#956547]"/>{t(['Gold flakes','Éclats d’or','رقائق ذهب'])}</label>
    <div className="mt-5 flex flex-wrap gap-2">{generate&&<button className={solid} onClick={generate}><Icon name="sparkle"/>{t(['Generate an alternative','Générer une variante','ابتكر بديلاً'])}</button>}<button className={generate?outline:solid} onClick={download}>{t(['Download preview','Télécharger l’aperçu','تنزيل المعاينة'])}</button><button className={outline} onClick={reset}>{t(['Reset','Réinitialiser','إعادة ضبط'])}</button></div></section>
  </div>
}

const modelNames:Text[]=[['Botanical oval','Ovale botanique','بيضاوي نباتي'],['Amber drop','Goutte ambrée','قطرة كهرمانية'],['Lavender cabochon','Cabochon lavande','حجر لافندر']]
export function Viewer({showroom=false,color}:{showroom?:boolean;color?:string}) {
  const t=useT();const holder=useRef<HTMLDivElement>(null);const draw=useRef(()=>{});const rotation=useRef({x:.13,y:-.33,zoom:1});const [zoom,setZoom]=useState(1);const drag=useRef<{x:number;y:number}|null>(null);const [model,setModel]=useState(0);const [fallback,setFallback]=useState(false)
  useEffect(()=>{
    let cancelled=false;let cleanup=()=>{}; let ready=false
    setFallback(false)
    void (async()=>{
      const T=await import('three')
      if(cancelled||!holder.current)return
      const host=holder.current
      let renderer
      try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{if(!cancelled)setFallback(true);return}
      renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35
      host.appendChild(renderer.domElement)
      const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.1,100)
      const group=new T.Group();scene.add(group)
      const env=new T.Scene();env.background=new T.Color('#4a3949')
      const panel=(x:number,y:number,z:number,w:number,h:number,c:string)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)}
      panel(-4,4,3,5,6,'#fff2dc');panel(4,-2,-2,4,5,'#c19abb');panel(1,4,-5,5,2,'#f4c089');panel(2,0,5,.7,6,'#ffffff')
      const gen=new T.PMREMGenerator(renderer);const envMap=gen.fromScene(env,.13);scene.environment=envMap.texture
      const key=new T.DirectionalLight('#ffe8d2',2.8);key.position.set(-3,5,6);scene.add(key,new T.HemisphereLight('#fff4ec','#745163',1.4))
      const rim=new T.MeshStandardMaterial({color:model===2?'#c9c7d3':'#d6a762',metalness:.9,roughness:.22})
      const resin=new T.MeshPhysicalMaterial({color:color||['#e5c2bc','#e1a150','#ad97cb'][model],roughness:.12,transmission:.78,thickness:.52,ior:1.48,clearcoat:1,clearcoatRoughness:.08})
      const radius=(a:number)=>model===1?1-.25*Math.sin(a):1
      const rx=model===2?.58:.83,ry=model===2?1.23:1.13
      const outlinePoints=Array.from({length:81},(_,i)=>{const a=i*Math.PI/40,k=radius(a);return new T.Vector3(Math.cos(a)*rx*k,Math.sin(a)*ry*k,0)})
      const curve=new T.CatmullRomCurve3(outlinePoints.slice(0,-1),true)
      group.add(new T.Mesh(new T.TubeGeometry(curve,96,.065,12,true),rim))
      const glass=new T.SphereGeometry(1,64,40),pts=glass.attributes.position
      for(let i=0;i<pts.count;i++){const x=pts.getX(i),y=pts.getY(i),z=pts.getZ(i),k=radius(Math.atan2(y,x));pts.setXYZ(i,x*rx*k,y*ry*k,z*.26)}glass.computeVertexNormals()
      group.add(new T.Mesh(glass,resin))
      const loop=new T.Mesh(new T.TorusGeometry(.135,.036,12,40),rim);loop.position.y=ry*radius(Math.PI/2)+.135;group.add(loop)
      const petalGeometry=new T.SphereGeometry(1,12,8)
      const petal=new T.MeshStandardMaterial({color:model===2?'#855eb6':model===1?'#fff2cb':'#de7b92',roughness:.68})
      const leaf=new T.MeshStandardMaterial({color:'#766941',roughness:.7})
      const heart=new T.MeshStandardMaterial({color:'#e4b36d',roughness:.42})
      for(let i=0;i<8;i++){
        const x=Math.cos(i*2.39)*(.16+i*.049),y=Math.sin(i*2.39)*(.25+i*.07),z=.025+(i%3)*.027
        for(let j=0;j<5;j++){const a=j*Math.PI*2/5+i*.4,m=new T.Mesh(petalGeometry,petal);m.scale.set(.038,.078,.012);m.rotation.z=a;m.position.set(x-Math.sin(a)*.074,y+Math.cos(a)*.074,z);group.add(m)}
        const center=new T.Mesh(petalGeometry,heart);center.scale.set(.035,.035,.025);center.position.set(x,y,z+.009);group.add(center)
        const stem=new T.Mesh(petalGeometry,leaf);stem.scale.set(.012,.13,.01);stem.rotation.z=i%2?.45:-.45;stem.position.set(x,y-.12,z-.015);group.add(stem)
      }
      for(let i=0;i<22;i++){const a=i*2.399,z=(i%3-1)*.08,k=.2+i*.02;const flake=new T.Mesh(new T.DodecahedronGeometry(.012+(i%5)*.005),rim);flake.position.set(Math.cos(a)*k,Math.sin(a)*k*1.4,z);flake.scale.z=.22;group.add(flake)}
      function render(){if(!ready)return;const r=rotation.current;group.rotation.set(r.x,r.y,-.18);camera.position.z=5.7/r.zoom;renderer!.render(scene,camera)}
      draw.current=render
      function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer!.setSize(w,h);render()}
      const observer=new ResizeObserver(size);observer.observe(host);ready=true;size()
      cleanup=()=>{ready=false;draw.current=()=>{};observer.disconnect();const geo=new Set<{dispose:()=>void}>(),mat=new Set<{dispose:()=>void}>();for(const s of [scene,env])s.traverse(x=>{if(x instanceof T.Mesh){geo.add(x.geometry);mat.add(x.material)}});geo.forEach(g=>g.dispose());mat.forEach(m=>m.dispose());envMap.dispose();gen.dispose();renderer!.dispose();renderer!.domElement.remove()}
    })().catch(()=>{if(!cancelled)setFallback(true)})
    return ()=>{cancelled=true;cleanup()}
  },[color,model])
  function angle(x:number,y:number){rotation.current.x=x;rotation.current.y=y;draw.current()}
  function scale(v:number){rotation.current.zoom=v;setZoom(v);draw.current()}
  return <div className="overflow-hidden border border-[var(--line)] bg-[var(--panel)]">
    {showroom&&<div className="p-4 sm:p-5"><Select label={['Jewelry model','Modèle de bijou','نموذج الحُليّ']} options={modelNames} value={model} change={setModel}/></div>}
    <div className={`relative isolate bg-[radial-gradient(ellipse_at_50%_37%,#6d5262_0%,#3b2c37_42%,#211820_83%)] ${showroom?'h-[clamp(330px,49vw,590px)]':'h-[360px]'}`}>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-[linear-gradient(#23182055_1px,transparent_1px),linear-gradient(90deg,#d3ae8e22_1px,transparent_1px)] bg-[size:38px_20px] opacity-60"/>
      {!fallback&&<div ref={holder} role="img" aria-label={t(modelNames[model])} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY}}} onPointerMove={e=>{if(!drag.current)return;angle(rotation.current.x+(e.clientY-drag.current.y)*.013,rotation.current.y+(e.clientX-drag.current.x)*.013);drag.current={x:e.clientX,y:e.clientY}}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} className="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"/>}
      {fallback&&<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-[#fff0df]"><Photo src={`/${['bloom','fern','violet'][model]}.webp`} alt={t(modelNames[model])} className="h-[70%] max-w-full object-contain"/><p className="text-sm">{t(['3D is unavailable on this device. Showing a reference photograph.','La 3D est indisponible sur cet appareil. Une photographie de référence est affichée.','العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. نعرض صورة مرجعية.'])}</p></div>}
    </div>
    {!fallback&&<div className="flex flex-wrap items-center gap-2 p-4">
      {([ [['Front','Face','أمام'],0,0],[['Side','Profil','جانب'],0,Math.PI/2],[['Three-quarter','Trois-quarts','ثلاثة أرباع'],.2,-.68],[['Back','Dos','خلف'],0,Math.PI] ] as const).map(([name,x,y])=><button key={name[0]} className={outline} onClick={()=>angle(x,y)}>{t(name)}</button>)}
      <label className="flex min-h-11 flex-wrap items-center gap-2 px-2 text-sm">{t(['Zoom','Zoom','تكبير'])}<input type="range" className="min-h-11 w-26 accent-[#9f725a]" min={.65} max={1.36} step={.01} value={zoom} onChange={e=>scale(+e.target.value)}/></label>
    </div>}
  </div>
}
type Reference={name:string;url:string;width:number;height:number;palette:string[];sample?:boolean}
const sample:Reference={name:'',url:'/hero.webp',width:1536,height:864,palette:['#20150f','#8c6750','#c9a27b','#d8aca0'],sample:true}
export function Workbench({lab}:{lab:boolean}) {
  const t=useT();const [design,setDesign]=useState(initial);const [module,setModule]=useState(0)
  const [reference,setReference]=useState(sample);const [error,setError]=useState(false);const [observation,setObservation]=useState({shape:-1,flower:-1,decor:-1});const pending=useRef(0)
  const reset=()=>setDesign(initial)
  const tabs:Text[]=[['Image Analysis','Analyse d’image','تحليل الصورة'],['3D Reconstruction Demo','Démo de reconstruction 3D','عرض إعادة البناء ثلاثي الأبعاد'],['Design Recreation','Réinterprétation','إعادة ابتكار التصميم']]
  function load(file?:File) {
    if(!file)return;const seq=++pending.current;setError(false)
    if(!/^image\/(png|jpeg|webp|gif|avif)$/.test(file.type)||file.size>15*1024*1024){setError(true);return}
    const reader=new FileReader()
    reader.onerror=()=>{if(seq===pending.current)setError(true)}
    reader.onload=()=>{
      const url=String(reader.result)
      const image=new Image()
      image.onerror=()=>{if(seq===pending.current)setError(true)}
      image.onload=()=>{
        if(seq!==pending.current)return
        const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;const ctx=canvas.getContext('2d');const histogram=new Map<string,{count:number;sum:number[]}>()
        if(ctx){ctx.drawImage(image,0,0,64,64);const bytes=ctx.getImageData(0,0,64,64).data
          for(let i=0;i<bytes.length;i+=4){if(bytes[i+3]<128)continue;const rgb=[bytes[i],bytes[i+1],bytes[i+2]];const key=rgb.map(v=>Math.floor(v/48)).join('-');const bin=histogram.get(key)||{count:0,sum:[0,0,0]};bin.count++;rgb.forEach((v,j)=>bin.sum[j]+=v);histogram.set(key,bin)}
        }
        const palette=[...histogram.values()].sort((a,b)=>b.count-a.count).slice(0,5).map(bin=>'#'+bin.sum.map(v=>Math.round(v/bin.count).toString(16).padStart(2,'0')).join(''))
        setReference({name:file.name,url,width:image.naturalWidth,height:image.naturalHeight,palette});setObservation({shape:-1,flower:-1,decor:-1})
      }
      image.src=url
    }
    reader.readAsDataURL(file)
  }
  function generate(){
    setDesign(d=>{const rgb=(x:string)=>x.slice(1).match(/../g)!.map(y=>parseInt(y,16));const ranked=reference.palette.filter(x=>rgb(x).some(v=>v>85));const a=rgb(ranked[1]||ranked[0]||colors[d.color].hex)
      const ordered=colors.map((c,i)=>({i,dist:rgb(c.hex).reduce((s,v,k)=>s+(v-a[k])**2,0)})).sort((x,y)=>x.dist-y.dist)
      const pick=observation.shape<0?d.shape:observation.shape
      return {...d,shape:(pick+(d.shape===pick?1:2+(d.shape+1)%2))%shapes.length,color:ordered[0].i===d.color?ordered[1].i:ordered[0].i,flower:observation.flower>0?observation.flower:(d.flower%3)+1,decor:observation.decor>=0?observation.decor:d.decor}
    })
  }
  const refAlt=t(reference.sample?['Sample botanical pendant','Exemple de pendentif botanique','قلادة نباتية نموذجية']:['Uploaded reference','Référence importée','المرجع المرفوع'])
  if(!lab)return <Customizer design={design} update={setDesign} reset={reset}/>
  return <div>
    <p className="mb-4 border-s-2 border-[var(--accent)] bg-[var(--panel)] px-4 py-3 text-sm leading-relaxed">{t(['DEMONSTRATION · Images stay in this browser. Dimensions and colors are sampled locally; shape and decoration are your own observations. The 3D model is a prebuilt sample, not an AI reconstruction.','DÉMONSTRATION · Les images restent dans ce navigateur. Les dimensions et les couleurs sont relevées localement ; vous indiquez la forme et la décoration. Le modèle 3D est fourni à titre d’exemple, sans reconstruction par IA.','عرض تجريبي · تبقى الصور في هذا المتصفح. تُستخرج الأبعاد والألوان محلياً، وتحدد أنت الشكل والزينة. النموذج ثلاثي الأبعاد مثال جاهز وليس إعادة بناء بالذكاء الاصطناعي.'])}</p>
    <div role="group" aria-label={t(['Lab modules','Modules du laboratoire','وحدات المختبر'])} className="mb-5 flex flex-wrap gap-2">{tabs.map((name,i)=><button key={i} aria-pressed={module===i} onClick={()=>setModule(i)} className={i===module?solid:outline}><span aria-hidden="true">0{i+1}</span>{t(name)}</button>)}</div>
    {module===0&&<div className="grid gap-5 md:grid-cols-2">
      <section className="min-w-0 border border-[var(--line)] bg-[var(--panel)] p-4 sm:p-5"><h2 className="mb-3 font-display text-3xl">{t(['Reference image','Image de référence','الصورة المرجعية'])}</h2><Photo src={reference.url} alt={refAlt} className="aspect-[1.4] w-full bg-[#2c2028] object-contain"/>
        <label className="mt-4 block text-sm"><span className="mb-2 flex items-center gap-2"><Icon name="upload"/>{t(['Upload an image','Importer une image','ارفع صورة'])}</span><input className={`${field} py-2 file:me-2 file:cursor-pointer file:bg-[var(--button)] file:px-2 file:py-1 file:text-[var(--button-text)]`} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" onChange={e=>{load(e.target.files?.[0]);e.target.value=''}}/></label>{error&&<p role="alert" className="mt-2 text-sm">{t(['Choose a readable PNG, JPEG, WebP, GIF, or AVIF under 15 MB.','Sélectionnez un PNG, JPEG, WebP, GIF ou AVIF lisible de moins de 15 Mo.','اختر صورة PNG أو JPEG أو WebP أو GIF أو AVIF قابلة للقراءة وأصغر من ١٥ ميغابايت.'])}</p>}
      </section>
      <section className="min-w-0 border border-[var(--line)] bg-[var(--panel)] p-4 sm:p-5"><h2 className="font-display text-3xl">{t(['Visual report','Rapport visuel','تقرير بصري'])}</h2><p className="mb-3 mt-2 break-all text-sm text-[var(--muted)]" role="status">{reference.name||refAlt} · <span dir="ltr">{reference.width} × {reference.height} px</span></p>
        <h3 className="text-sm font-medium">{t(['Sampled image palette','Palette relevée dans l’image','الألوان المستخرجة من الصورة'])}</h3><div className="mb-5 mt-2 flex flex-wrap gap-3" dir="ltr">{reference.palette.map(hex=><div key={hex} className="text-center text-xs"><span className="mb-1 block h-10 w-14 border border-[var(--line)]" style={{background:hex}}/>{hex}</div>)}</div>
        <h3 className="mb-2 text-sm font-medium">{t(['Your observations','Vos observations','ملاحظاتك'])}</h3><div className="grid gap-3 sm:grid-cols-2">
          <Select label={['Visible shape','Forme visible','الشكل الظاهر']} options={[['Not set','Non indiquée','غير محدد'],...shapes]} value={observation.shape+1} change={v=>setObservation(o=>({...o,shape:v-1}))}/>
          <Select label={['Flowers','Fleurs','الزهور']} options={[['Not set','Non indiquées','غير محدد'],...flowers]} value={observation.flower+1} change={v=>setObservation(o=>({...o,flower:v-1}))}/>
          <Select label={['Decorative details','Détails décoratifs','التفاصيل الزخرفية']} options={[['Not set','Non indiqués','غير محدد'],...decorations]} value={observation.decor+1} change={v=>setObservation(o=>({...o,decor:v-1}))}/>
        </div>{reference.sample&&<p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t(['Sample notes: oval silhouette, pressed blossoms, gold-toned bezel, glossy dome.','Notes de l’exemple : silhouette ovale, fleurs pressées, serti doré et dôme brillant.','ملاحظات العينة: شكل بيضاوي وأزهار مكبوسة وإطار ذهبي وقبة لامعة.'])}</p>}
      </section></div>}
    {module===1&&<div className="grid gap-5 md:grid-cols-[2fr_1fr]"><Viewer/><section className="border border-[var(--line)] bg-[var(--panel)] p-5"><Tag>{t(['PREBUILT SAMPLE','MODÈLE PRÉCONÇU','نموذج جاهز'])}</Tag><h2 className="mt-3 font-display text-4xl">{t(modelNames[0])}</h2><p className="mt-3 leading-relaxed">{t(['An illustrative oval pendant with a translucent domed face, gold bezel, a bail, and suspended botanical forms. Drag to rotate, or use the preset viewing angles.','Un pendentif ovale illustratif à face bombée translucide, serti doré, bélière et inclusions botaniques. Faites-le pivoter ou choisissez un angle préréglé.','نموذج قلادة بيضاوية بوجه مقبب شفاف وإطار ذهبي وعروة وعناصر نباتية معلّقة. اسحب للتدوير أو اختر زاوية جاهزة.'])}</p></section></div>}
    {module===2&&<div className="grid items-start gap-5 xl:grid-cols-[.62fr_2fr]"><section className="min-w-0 border border-[var(--line)] bg-[var(--panel)] p-4"><h2 className="mb-3 font-display text-3xl">{t(['Original reference','Référence originale','المرجع الأصلي'])}</h2><Photo src={reference.url} alt={refAlt} className="max-h-[480px] w-full bg-[#2c2028] object-contain"/><p className="mt-3 text-sm text-[var(--muted)]">{t(['Alternatives use the sampled palette and your selections. No AI service is used.','Les variantes utilisent la palette relevée et vos sélections. Aucun service d’IA n’est utilisé.','تعتمد البدائل على لوحة الألوان المستخرجة واختياراتك. لا تُستخدم خدمة ذكاء اصطناعي.'])}</p></section><Customizer design={design} update={setDesign} reset={reset} generate={generate}/></div>}
  </div>
}
