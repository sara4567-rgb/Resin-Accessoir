import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Workbench, Viewer } from './Atelier'
import { products, categories, colors, journal, type Product, type Text } from './content'

export const Locale = createContext(0)
export function useT() { const index = useContext(Locale); return (text: Text) => text[index] || text[0] }
const nav = [
  ['collections', ['Collections', 'Collections', 'المجموعات']],
  ['studio', ['Design Studio', 'Studio de création', 'استوديو التصميم']],
  ['lab', ['Reverse Lab', 'Laboratoire', 'مختبر التصميم']],
  ['experience', ['3D Experience', 'Expérience 3D', 'تجربة ثلاثية الأبعاد']],
  ['world', ['Resin World', 'Univers résine', 'عالم الراتنج']],
  ['gallery', ['Gallery', 'Galerie', 'المعرض']],
] as const
const about: Text = ['About', 'À propos', 'عن العلامة']
const paths: Record<string, ReactNode> = {
  arrow: <><path d="M3 12h17m-6-6 6 6-6 6"/></>,
  diagonal: <path d="M6 18 18 6M7 6h11v11"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  heart: <path d="M20.8 8.7c0 4.3-8.8 9.2-8.8 9.2s-8.8-4.9-8.8-9.2a4.5 4.5 0 0 1 8.8-1.1 4.5 4.5 0 0 1 8.8 1.1Z"/>,
  search: <><circle cx="10.5" cy="10.5" r="5.7"/><path d="m15 15 4.5 4.5"/></>,
  moon: <path d="M20 15.4A8.3 8.3 0 0 1 8.6 4 8.3 8.3 0 1 0 20 15.4Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  play: <path d="m9 5 11 7-11 7z"/>,
  cube: <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>,
  sparkle: <path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>,
  leaf: <path d="M5 19C2 9 10 5 20 3c0 11-4 18-15 16Zm0 0 10-10"/>,
  upload: <path d="M12 17V3m-5 5 5-5 5 5M4 16v5h16v-5"/>,
}
export function Icon({ name, size = 19 }: {name: string; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
function Flower({size=34}: {size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.05" aria-hidden="true">
    {[0,60,120,180,240,300].map(a=><path key={a} transform={`rotate(${a} 20 20)`} d="M20 18.4C9.6 10 18.1 4 20 3.6c1.9.4 10.4 6.4 0 14.8Z"/>)}
    <circle cx="20" cy="20" r="2.4"/><circle cx="20" cy="20" r="18.4" strokeDasharray="1 4" opacity=".46"/>
  </svg>
}
function Logo() { return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[#e9cd98]" aria-label="Resin Art"><Flower/><span dir="ltr" className="font-display text-[25px] leading-none tracking-[.13em]">RESIN ART</span></a> }
export function Photo({src, alt, className=''}:{src:string;alt:string;className?:string}) {
  const [bad, setBad] = useState(false)
  useEffect(()=>setBad(false),[src])
  return bad ? <div role="img" aria-label={alt} className={`grid place-items-center bg-[#49372d] text-[#e9cd98] ${className}`}><Flower size={68}/></div> : <img src={src} alt={alt} className={className} onError={()=>setBad(true)} />
}
export function Tag({children}:{children:ReactNode}) { return <div className="inline-flex items-center gap-2.5 text-sm font-medium uppercase tracking-[.17em] text-[var(--accent)]"><span className="h-px w-6 bg-current"/>{children}</div> }
const btnBase='inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 px-5 py-2.5 text-sm font-medium transition-colors'
export const solid=`${btnBase} bg-[var(--button)] text-[var(--button-text)] hover:bg-[var(--button-hover)]`
export const outline=`${btnBase} border border-[var(--line)] hover:bg-[var(--panel)]`
export const field='min-h-11 w-full border border-[var(--line)] bg-[var(--surface)] px-3 text-sm text-[var(--ink)]'
const shell='mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-[5%]'
const arrowClass='rtl:rotate-180'
function Arrow() { return <span className={arrowClass}><Icon name="arrow" size={17}/></span> }
function SectionTitle({label,title,children}:{label:ReactNode;title:ReactNode;children?:ReactNode}) {
  return <header className="flex flex-wrap items-end justify-between gap-4"><div><Tag>{label}</Tag><h2 className="mt-2 font-display text-[clamp(2.45rem,4.1vw,4.25rem)] leading-[1.04]">{title}</h2></div>{children}</header>
}
function PageTitle({label,title,body}:{label:ReactNode;title:ReactNode;body:ReactNode}) {
  return <header className="border-b border-[var(--line)] bg-[var(--panel)]"><div className={`${shell} py-13 sm:py-18`}><Tag>{label}</Tag><h1 className="mt-3 font-display text-[clamp(2.9rem,6vw,6rem)] leading-[1.03]">{title}</h1><p className="mt-4 max-w-[58ch] leading-relaxed text-[var(--muted)]">{body}</p></div></header>
}
function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null); const t=useT()
  useEffect(()=>{ref.current?.showModal(); const old=document.body.style.overflow; document.body.style.overflow='hidden'; return ()=>{document.body.style.overflow=old}},[])
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className="m-auto max-h-[90dvh] w-[min(92vw,850px)] max-w-none overflow-y-auto border border-[var(--line)] bg-[var(--surface)] p-0 text-[var(--ink)] backdrop:bg-[#160f16b8]">
    <div className="relative"><button autoFocus onClick={onClose} aria-label={t(['Close','Fermer','إغلاق'])} className="absolute end-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-[var(--surface)] shadow"><Icon name="close"/></button>{children}</div>
  </dialog>
}
function ProductCard({p,saved,toggle,quick}:{p:Product;saved:boolean;toggle:()=>void;quick:()=>void}) {
  const t=useT()
  return <article className="group min-w-0">
    <div className="relative overflow-hidden bg-[var(--panel)]">
      <a href={`#product/${p.id}`} className="block overflow-hidden"><Photo src={`/${p.id}.webp`} alt={t(p.name)} className="aspect-[1.11] w-full object-cover transition-transform duration-700 group-hover:scale-105"/></a>
      {p.fresh && <span className="absolute start-3 top-3 bg-[#faf1e6] px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[.12em] text-[#402e29]">{t(['New','Nouveau','جديد'])}</span>}
      <button onClick={toggle} aria-pressed={saved} aria-label={t(['Save to wishlist','Enregistrer dans les favoris','حفظ في المفضلة'])} className={`absolute end-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-[#fbf1e8] text-[#512940] transition-colors hover:bg-white ${saved?'[&_svg]:fill-current':''}`}><Icon name="heart"/></button>
      <button onClick={quick} className="absolute inset-x-3 bottom-3 min-h-11 cursor-pointer bg-[#261921ea] px-2 text-sm font-medium text-[#fff1e3] transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100 pointer-coarse:opacity-100">{t(['Quick view','Aperçu rapide','عرض سريع'])}</button>
    </div>
    <div className="flex items-start justify-between gap-2 pt-3">
      <div><p className="text-sm text-[var(--muted)]">{t(categories[p.category])}</p><a href={`#product/${p.id}`} className="mt-0.5 inline-block font-display text-[clamp(1.45rem,2.1vw,2rem)] leading-[1.08] hover:underline">{t(p.name)}</a></div>
      <span title={t(colors[p.color].name)} className="mt-2 size-3 shrink-0 rounded-full border border-[#49372d55]" style={{background:colors[p.color].hex}}/>
    </div>
  </article>
}
type Cards = { cards:(items:Product[])=>ReactNode }
const heroSlides = [
  {image:'hero',name:['Botanical Reverie','Rêverie botanique','حلم نباتي'],tag:['THE BOTANICAL ATELIER','L’ATELIER BOTANIQUE','المشغل النباتي'],head:['More Than Accessories,','Plus que des accessoires,','أكثر من مجرد إكسسوارات،'],accent:['A Piece of Art.','Une œuvre d’art.','قطعة فنية.'],copy:['Real flowers, luminous resin, and a little alchemy. Handcrafted jewelry that holds nature still.','De vraies fleurs, de la résine lumineuse et un peu d’alchimie. Des bijoux façonnés à la main qui suspendent le temps.','زهور حقيقية وراتنج مضيء ولمسة من السحر. حُليّ مصنوعة يدوياً تحفظ لحظة من الطبيعة.']},
  {image:'velvet',name:['Velvet Herbarium','Herbier de velours','معشبة مخملية'],tag:['THE SEASONAL EDIT','LA SÉLECTION DE SAISON','مختارات الموسم'],head:['A Petal, Preserved.','Un pétale, préservé.','بتلة محفوظة.'],accent:['A Moment, Kept.','Un instant, gardé.','لحظة باقية.'],copy:['Rich berry tones and gold leaf, suspended in crystal-clear resin.','Des nuances de fruits rouges et de la feuille d’or, suspendues dans une résine cristalline.','درجات توت عميقة وورق ذهب معلّقان في راتنج شفاف.']},
  {image:'atelier',name:['Inside the Atelier','Dans l’atelier','داخل المشغل'],tag:['MADE SLOWLY BY HAND','FAÇONNÉ À LA MAIN','مصنوع يدوياً بتأنٍ'],head:['Drawn from Nature.','Inspiré de la nature.','مستوحى من الطبيعة.'],accent:['Made by Hand.','Façonné à la main.','مصنوع باليد.'],copy:['A quiet study of texture, transparency and the small details worth keeping.','Une étude de la texture, de la transparence et des petits détails à conserver.','تأمل هادئ في الملمس والشفافية والتفاصيل الصغيرة التي تستحق البقاء.']},
]
function Home({cards,process,categorize}:Cards&{process:()=>void;categorize:(i:number)=>void}) {
  const t=useT(); const [slide,setSlide]=useState(0); const s=heroSlides[slide]
  return <>
    <section className="relative isolate overflow-hidden bg-[#261b22] text-[#fff4e7] [--accent:#e5c78d]">
      <div className="absolute inset-0 -z-10" dir="ltr"><Photo src={`/${s.image}.webp`} alt={t(s.name)} className={`absolute inset-0 h-full w-full object-cover ${slide?'object-[75%_48%]':'object-[65%_52%] sm:object-center'}`}/><div className={`absolute inset-0 ${slide?'bg-[linear-gradient(90deg,#20171ceF_0%,#21171cC0_47%,#21171c10_100%)]':'bg-[linear-gradient(90deg,#221820c9_0%,#23171c65_52%,#23171c04_100%)]'} rtl:scale-x-[-1]`}/></div>
      <div className={`${shell} relative flex min-h-[575px] flex-col justify-center pb-[100px] pt-[70px] sm:min-h-[610px] lg:min-h-[clamp(610px,47vw,730px)]`}>
        <div className="max-w-[740px]"><Tag>{t(s.tag)}</Tag>
          <h1 className="mt-5 font-display text-[clamp(3.05rem,6.35vw,7rem)] leading-[.99] tracking-[-.022em] rtl:leading-[1.42]"><span className="block">{t(s.head)}</span><em className="block font-normal text-[#e9c897] rtl:not-italic">{t(s.accent)}</em></h1>
          <p className="mt-6 max-w-[43ch] text-[15px] leading-[1.75] text-[#f3e5df] sm:text-base">{t(s.copy)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><a href="#collections" className={`${btnBase} bg-[#dfbf84] text-[#2b1b20] hover:bg-[#f0d6a5]`}>{t(['Explore Collection','Explorer la collection','استكشف المجموعة'])}<Arrow/></a>
            <button onClick={process} className={`${btnBase} border border-[#e3cdab80] text-[#fff4e7] hover:bg-white/15`}><Icon name="play" size={16}/>{t(['Watch the Creative Process','Voir le processus créatif','شاهد مراحل الإبداع'])}</button></div>
        </div>
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 sm:inset-x-9 lg:inset-x-[5%]">
          <div className="flex items-center gap-1">{heroSlides.map((item,i)=><button key={item.image} aria-label={t(item.name)} aria-pressed={slide===i} onClick={()=>setSlide(i)} className="grid min-h-11 min-w-11 cursor-pointer place-items-center"><span className={`block h-[2px] rounded transition-all ${slide===i?'w-9 bg-[#edcb91]':'w-5 bg-[#d4bfa0a0]'}`}/></button>)}</div>
          <div className="hidden items-center gap-3 text-sm tracking-[.14em] text-[#f1d6ab] sm:flex"><span className="h-px w-8 bg-current"/>{t(s.name)} <span dir="ltr">0{slide+1} / 03</span></div>
        </div>
      </div>
    </section>
    <div className="border-b border-[var(--line)] bg-[var(--panel)]"><div className={`${shell} flex flex-wrap justify-center gap-x-12 gap-y-3 py-4 sm:justify-between lg:justify-center lg:gap-x-20`}>
      {([['leaf',['Real preserved botanicals','Botaniques préservées','نباتات طبيعية محفوظة']],['sparkle',['Handcrafted in small batches','Petites séries artisanales','صنع يدوي بدفعات صغيرة']],['cube',['Every piece is one of a kind','Chaque pièce est unique','كل قطعة فريدة']]] as const).map(([icon,copy])=><div key={icon} className="flex items-center gap-2.5 text-sm text-[var(--muted)]"><span className="text-[var(--accent)]"><Icon name={icon} size={18}/></span>{t(copy)}</div>)}
    </div></div>
    <section className={`${shell} pt-12 pb-15 sm:pt-15`}><SectionTitle label={t(['THE JEWELRY EDIT','LA SÉLECTION BIJOUX','مختارات الحُليّ'])} title={t(['Featured Collections','Collections à découvrir','المجموعات المختارة'])}><a className={`${outline} gap-4`} href="#collections">{t(['View all collections','Toutes les collections','كل المجموعات'])}<Arrow/></a></SectionTitle>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{products.slice(0,4).map((p,i)=><a key={p.id} href="#collections" onClick={()=>categorize(p.category)} className="group relative isolate flex aspect-[.94] items-end overflow-hidden bg-[#40302e] p-3 text-[#fff5e7] sm:p-5"><Photo src={`/${p.id}.webp`} alt={t(p.name)} className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#21141ae8] via-[#21141a18] to-transparent"/><div className="w-full"><div className="text-xs tracking-[.16em] text-[#f3d6aa]">0{i+1}</div><div className="mt-1 flex flex-wrap items-center justify-between gap-1 font-display text-[clamp(1.45rem,2.5vw,2.65rem)] leading-tight">{t(categories[p.category])}<Icon name="diagonal" size={17}/></div></div></a>)}</div>
    </section>
    <section className={`${shell} border-t border-[var(--line)] py-13`}><SectionTitle label={t(['FRESH FROM THE ATELIER','SORTIS DE L’ATELIER','جديد المشغل'])} title={t(['New Arrivals','Nouveautés','أحدث القطع'])}/><div className="mt-7">{cards(products.filter(p=>p.fresh))}</div></section>
    <section className="bg-[#261a23] py-15 text-[#fbeee4] [--accent:#e1bb85]"><div className={`${shell} grid gap-5 md:grid-cols-2`}>
      <Editorial image="specimens" overline={['01 / THE EXPERIMENT','01 / L’EXPÉRIENCE','٠١ / التجربة']} title={['Reverse Engineering Lab','Laboratoire de rétroconception','مختبر الهندسة العكسية']} body={['Look closer. Study a reference and reinterpret it as a new piece.','Regardez de plus près. Étudiez une référence et réinterprétez-la en un nouveau bijou.','تأمل التفاصيل. ادرس مرجعاً بصرياً ثم أعد تخيله كقطعة جديدة.']} href="lab" action={['Enter the Lab','Entrer dans le laboratoire','ادخل المختبر']}/>
      <Editorial image="atelier" overline={['02 / THE PLAYGROUND','02 / LE TERRAIN DE JEU','٠٢ / مساحة التجريب']} title={['Design Studio','Studio de création','استوديو التصميم']} body={['Compose your own piece with petals, pigment, and flecks of gold.','Composez votre bijou avec des pétales, des pigments et des éclats d’or.','ابتكر قطعتك من البتلات والألوان ورقائق الذهب.']} href="studio" action={['Open the Studio','Ouvrir le studio','افتح الاستوديو']}/>
    </div></section>
    <section className={`${shell} grid items-center gap-8 py-16 md:grid-cols-2 lg:gap-16`}><Photo src="/daisy.webp" alt={t(products[5].name)} className="aspect-[1.4] w-full object-cover"/><div><SectionTitle label={t(['OUR STORY','NOTRE HISTOIRE','حكايتنا'])} title={t(['A way to keep what blooms.','Préserver ce qui fleurit.','لنحتفظ بما يزهر.'])}/><p className="my-5 max-w-[49ch] leading-relaxed text-[var(--muted)]">{t(story)}</p><a href="#about" className={outline}>{t(['Meet Resin Art','Découvrir Resin Art','تعرّف على Resin Art'])}<Arrow/></a></div></section>
    <section className={`${shell} pb-16`}><SectionTitle label={t(['THE MOODBOARD','LE CARNET D’INSPIRATION','دفتر الإلهام'])} title={t(['Inspiration Gallery','Galerie d’inspiration','معرض الإلهام'])}><a href="#gallery" className={outline}>{t(['Explore gallery','Explorer la galerie','استكشف المعرض'])}<Arrow/></a></SectionTitle><div className="mt-7 grid grid-cols-3 gap-3 sm:gap-5">{['fern','velvet','specimens'].map((id,i)=><a key={id} href="#gallery"><Photo src={`/${id}.webp`} alt={t(galleryTopics[i][1])} className="aspect-square w-full object-cover hover:brightness-110"/></a>)}</div></section>
  </>
}
function Editorial({image,overline,title,body,href,action}:{image:string;overline:Text;title:Text;body:Text;href:string;action:Text}) {
  const t=useT()
  return <article className="relative isolate flex min-h-[355px] items-end overflow-hidden border border-[#e1bb8550] p-6 sm:p-8"><Photo src={`/${image}.webp`} alt={t(title)} className="absolute inset-0 -z-20 h-full w-full object-cover"/><span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#21151e] via-[#21151e80] to-transparent"/><div><Tag>{t(overline)}</Tag><h2 className="mt-2 font-display text-5xl leading-none">{t(title)}</h2><p className="mb-4 mt-3 max-w-[46ch] leading-relaxed">{t(body)}</p><a href={`#${href}`} className={`${btnBase} border border-[#e1bb8599] hover:bg-white/10`}>{t(action)}<Arrow/></a></div></article>
}
function Catalog({cards,category,setCategory,saved,wishlist,search,setSearch}:{category:number;setCategory:(i:number)=>void;saved:string[];wishlist:boolean;search:string;setSearch:(s:string)=>void}&Cards) {
  const t=useT();const [color,setColor]=useState(-1);const [sort,setSort]=useState('featured')
  const list=products.filter(p=>(!wishlist||saved.includes(p.id))&&(wishlist||category<0||p.category===category)&&(wishlist||color<0||p.color===color)&&(wishlist||!search.trim()||`${t(p.name)} ${t(categories[p.category])} ${t(colors[p.color].name)} ${t(p.description)}`.toLowerCase().includes(search.trim().toLowerCase())))
  if(sort==='name'&&!wishlist)list.sort((a,b)=>t(a.name).localeCompare(t(b.name)))
  if(sort==='new'&&!wishlist)list.sort((a,b)=>Number(b.fresh)-Number(a.fresh))
  return <><PageTitle label={t(['THE JEWELRY EDIT','LA SÉLECTION BIJOUX','مختارات الحُليّ'])} title={wishlist?t(['Your Wishlist','Vos favoris','المفضلة']):t(nav[0][1])} body={t(wishlist?['Keep the designs you love together in this session.','Retrouvez vos créations préférées pendant cette session.','اجمع التصاميم المفضلة في هذه الجلسة.']:['Botanical keepsakes in luminous resin. Discover six ways to wear a little piece of nature.','Des souvenirs botaniques en résine lumineuse. Six façons de porter un fragment de nature.','تذكارات نباتية في راتنج مضيء. ست طرق لارتداء قطعة صغيرة من الطبيعة.'])}/>
    <section className={`${shell} py-9`}>
      {!wishlist&&<><div className="flex flex-wrap gap-2">{[[-1,['All pieces','Toutes les pièces','كل القطع']] as const,...categories.map((c,i)=>[i,c] as const)].map(([i,c])=><button key={i} aria-pressed={category===i} onClick={()=>setCategory(i)} className={category===i?solid:outline}>{t(c)}</button>)}</div>
      <div className="my-5 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <label><span className="mb-1.5 block text-sm">{t(['Search','Rechercher','بحث'])}</span><input id="catalog-search" type="search" className={field} value={search} onChange={e=>setSearch(e.target.value)} placeholder={t(['Try “bloom” or a color','Essayez « rose » ou une couleur','جرّب اسم قطعة أو لوناً'])}/></label>
        <label><span className="mb-1.5 block text-sm">{t(['Resin color','Couleur de la résine','لون الراتنج'])}</span><select className={field} value={color} onChange={e=>setColor(+e.target.value)}><option value={-1}>{t(['All colors','Toutes les couleurs','كل الألوان'])}</option>{colors.map((c,i)=><option key={i} value={i}>{t(c.name)}</option>)}</select></label>
        <label><span className="mb-1.5 block text-sm">{t(['Sort by','Trier par','الترتيب حسب'])}</span><select className={field} value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">{t(['Featured','Sélection','مختارات'])}</option><option value="new">{t(['Newest first','Nouveautés d’abord','الأحدث أولاً'])}</option><option value="name">{t(['Name','Nom','الاسم'])}</option></select></label>
      </div></>}
      <p role="status" className="mb-5 text-sm text-[var(--muted)]">{list.length} {t(list.length===1?['piece','pièce','قطعة']:['pieces','pièces','قطع'])}</p>{list.length?cards(list):<div className="border border-dashed border-[var(--line)] p-8"><p>{t(wishlist?['No saved pieces yet.','Aucun favori pour le moment.','لا توجد قطع محفوظة بعد.']:['No pieces match these filters.','Aucune pièce ne correspond à ces filtres.','لا توجد قطع توافق هذه الفلاتر.'])}</p>{wishlist?<a className={`${solid} mt-4`} href="#collections">{t(nav[0][1])}<Arrow/></a>:<button className={`${outline} mt-4`} onClick={()=>{setColor(-1);setCategory(-1);setSearch('')}}>{t(['Clear filters','Effacer les filtres','مسح الفلاتر'])}</button>}</div>}
    </section></>
}
function ProductView({p,compact=false,saved,toggle,cards}:{p:Product;compact?:boolean;saved:boolean;toggle:()=>void}&Cards) {
  const t=useT();const [view,setView]=useState(0);const [swatch,setSwatch]=useState(p.color)
  return <div className={compact?'':`${shell} py-9 sm:py-13`}>
    {!compact&&<a href="#collections" className={`${outline} mb-6`}>{t(['Back to collections','Retour aux collections','العودة للمجموعات'])}</a>}
    <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
      <div><div className="overflow-hidden bg-[var(--panel)]">{view===2?<Viewer color={colors[swatch].hex}/>:<Photo src={`/${p.id}.webp`} alt={t(p.name)} className={`aspect-square w-full object-cover transition-transform duration-500 ${view===1?'scale-150':''}`}/>}</div>
        {!compact&&<div className="mt-3 flex flex-wrap gap-2">{([['Photograph','Photographie','صورة'],['Macro detail','Détail macro','تفاصيل مقرّبة'],['3D study','Étude 3D','دراسة ثلاثية الأبعاد']] as const).map((l,i)=><button key={i} onClick={()=>setView(i)} aria-pressed={i===view} className={i===view?solid:outline}>{t(l)}</button>)}</div>}</div>
      <div className={compact?'px-6 pb-7 pt-2 md:py-12':'py-3'}><Tag>{t(categories[p.category])}</Tag><h1 className="mt-3 font-display text-5xl leading-[1.04] lg:text-6xl">{t(p.name)}</h1><p className="mt-4 leading-relaxed text-[var(--muted)]">{t(p.description)}</p>
        {!compact&&<><h2 className="mb-2 mt-6 text-sm font-semibold">{t(['Color studies','Études de couleurs','دراسات لونية'])} · {t(colors[swatch].name)}</h2><div className="flex flex-wrap gap-1">{[...new Set([p.color,0,2,3])].map(i=><button key={i} className="grid size-11 cursor-pointer place-items-center border border-[var(--line)] aria-pressed:border-[var(--accent)]" aria-label={t(colors[i].name)} aria-pressed={swatch===i} onClick={()=>{setSwatch(i);setView(2)}}><span className="size-5 rounded-full border border-[#49372d66]" style={{background:colors[i].hex}}/></button>)}</div><h2 className="mb-2 mt-6 text-sm font-semibold">{t(['Materials & design','Matériaux et design','الخامات والتصميم'])}</h2><p className="leading-relaxed text-[var(--muted)]">{t(p.material)}</p></>}
        <div className="mt-6 flex flex-wrap gap-2"><button aria-pressed={saved} onClick={toggle} className={outline}><Icon name="heart"/>{t(saved?['Saved','Enregistré','محفوظ']:['Save to wishlist','Ajouter aux favoris','حفظ في المفضلة'])}</button>{compact&&<a href={`#product/${p.id}`} className={solid}>{t(['View piece','Voir le bijou','عرض القطعة'])}<Arrow/></a>}</div>
      </div>
    </div>
    {!compact&&<><div className="my-12 border-y border-[var(--line)] py-8"><Tag>{t(['ATELIER NOTES','NOTES D’ATELIER','ملاحظات المشغل'])}</Tag><p className="mt-3 max-w-3xl font-display text-3xl">{t(p.note)}</p></div><SectionTitle label={t(['FROM THE SAME ATELIER','DU MÊME ATELIER','من المشغل نفسه'])} title={t(['You may also like','À découvrir aussi','قد يعجبك أيضاً'])}/><div className="mt-6">{cards(products.filter(item=>item.id!==p.id).slice(0,4))}</div></>}
  </div>
}
const story:Text=['Resin Art began with the simple wish to keep a flower just as it was. Today, we compose small, wearable studies of nature: petals suspended in clear resin, flecks of gold, the traces of a season.','Resin Art est né du désir de conserver une fleur telle qu’elle était. Aujourd’hui, nous composons des études de la nature à porter : des pétales en suspension, des éclats d’or et la trace d’une saison.','بدأت Resin Art برغبة بسيطة في حفظ زهرة كما هي. واليوم نصنع دراسات صغيرة للطبيعة تُرتدى: بتلات في راتنج شفاف ورقائق ذهب وأثر موسم.']
const galleryTopics = [
  ['fern',['Botanical jewelry','Bijoux botaniques','حُليّ نباتية']],
  ['bloom',['Floral compositions','Compositions florales','تنسيقات زهرية']],
  ['specimens',['Abstract resin','Résine abstraite','راتنج تجريدي']],
  ['velvet',['Seasonal edit','Sélection de saison','مختارات موسمية']],
  ['daisy',['Experimental designs','Créations expérimentales','تصاميم تجريبية']],
  ['violet',['Color studies','Études de couleurs','دراسات لونية']],
] as const
function Gallery({open}:{open:(i:number)=>void}) {const t=useT();return <><PageTitle label={t(['VISUAL JOURNAL','JOURNAL VISUEL','دفتر بصري'])} title={t(nav[5][1])} body={t(['An evolving collection of botanical compositions, seasonal palettes, and material experiments.','Une collection vivante de compositions botaniques, de palettes saisonnières et d’expériences de matière.','مجموعة متجددة من التكوينات النباتية والألوان الموسمية وتجارب الخامات.'])}/><div className={`${shell} grid grid-cols-1 gap-5 py-10 sm:grid-cols-2 lg:grid-cols-3`}>{galleryTopics.map(([id,title],i)=><button key={id} onClick={()=>open(i)} className="group text-start"><div className="overflow-hidden"><Photo src={`/${id}.webp`} alt={t(title)} className="aspect-[1.17] w-full object-cover transition-transform duration-700 group-hover:scale-105"/></div><span className="flex min-h-11 items-center justify-between gap-2 font-display text-3xl">{t(title)}<Icon name="diagonal"/></span></button>)}</div></>}
function World({process}:{process:()=>void}) {const t=useT();return <><PageTitle label={t(['THE MATERIAL JOURNAL','LE JOURNAL DES MATIÈRES','دفتر الخامات'])} title={t(nav[4][1])} body={t(['A closer look at epoxy resin, preserved petals, and the decisions that shape a finished jewel.','Un regard sur la résine époxy, les pétales préservés et les choix qui façonnent un bijou.','نظرة أقرب إلى راتنج الإيبوكسي والبتلات المحفوظة والخطوات التي تشكّل الحُليّ.'])}/><section className={`${shell} grid items-start gap-8 py-10 md:grid-cols-2`}><div><Photo src="/atelier.webp" alt={t(['Atelier tools and petals','Outils et pétales à l’atelier','أدوات وبتلات في المشغل'])} className="aspect-[1.22] w-full object-cover"/><button onClick={process} className={`${solid} mt-4`}><Icon name="play"/>{t(['Watch the Creative Process','Voir le processus créatif','شاهد مراحل الإبداع'])}</button></div><div>{journal.map(([name,body],i)=><details key={i} open={i===0?true:undefined} className="border-b border-[var(--line)] py-2"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-2xl">{t(name)}<Icon name="chevron"/></summary><p className="pb-4 leading-relaxed text-[var(--muted)]">{t(body)}</p></details>)}</div></section></>}
function About(){const t=useT();return <><PageTitle label={t(['THE BOTANICAL ATELIER','L’ATELIER BOTANIQUE','المشغل النباتي'])} title={t(['About Resin Art','À propos de Resin Art','عن Resin Art'])} body={t(story)}/><section className={`${shell} grid items-center gap-8 py-12 md:grid-cols-2`}><Photo src="/atelier.webp" alt={t(['Making botanical jewelry by hand','Création de bijoux botaniques à la main','صنع الحُلي النباتية يدوياً'])} className="aspect-square w-full object-cover"/><div>{([
  [['Creative philosophy','Philosophie créative','فلسفة الإبداع'],['We let the petal decide the composition. Asymmetry and subtle differences are part of the work.','Le pétale guide la composition. L’asymétrie et les petites différences font partie de l’œuvre.','تحدد البتلة التكوين. عدم التماثل والفروق الدقيقة جزء من العمل.']],
  [['Craftsmanship','Savoir-faire','الحِرفة'],['Each composition is placed by hand, cast in small batches, and carefully polished to reveal the layers within.','Chaque composition est placée à la main, coulée en petite série et polie pour révéler ses couches.','يُرتب كل تكوين باليد ويُصب على دفعات صغيرة ويُصقل بعناية لإظهار طبقاته.']],
  [['Artistic vision','Vision artistique','الرؤية الفنية'],['We make jewelry as a way of looking more closely at nature, and technology as a way of trying new compositions.','Le bijou nous permet d’observer la nature de plus près, et la technologie d’essayer de nouvelles compositions.','نصنع الحُلي لننظر إلى الطبيعة عن قرب، ونستخدم التقنية لتجربة تكوينات جديدة.']],
] as const).map(([title,body])=><article key={title[0]} className="border-b border-[var(--line)] py-5"><h2 className="font-display text-3xl">{t(title)}</h2><p className="mt-2 leading-relaxed text-[var(--muted)]">{t(body)}</p></article>)}</div></section></>}
function Process(){const t=useT();const [step,setStep]=useState(0);const steps=[
  ['atelier',['01 / Arrange','01 / Composer','٠١ / التنسيق'],['Select a dried flower and arrange each stem and petal with tweezers.','Choisissez une fleur séchée et placez chaque tige et pétale à la pince.','اختر زهرة مجففة ورتّب كل ساق وبتلة بملقط.']],
  ['specimens',['02 / Cast','02 / Couler','٠٢ / الصب'],['Cast the composition in clear resin, layer by layer, and cure it as directed by the material supplier.','Coulez la composition en couches de résine transparente et laissez durcir selon les instructions du fabricant.','صبّ التكوين في طبقات من الراتنج الشفاف واتبع تعليمات الشركة المصنعة للتصلب.']],
  ['daisy',['03 / Finish','03 / Finir','٠٣ / التشطيب'],['Polish the cured surface and set the finished piece into its metal finding.','Polissez la surface durcie et montez le bijou dans son apprêt métallique.','صقّل السطح المتصلب وثبّت القطعة في إطارها المعدني.']],
] as const;return <div><Photo src={`/${steps[step][0]}.webp`} alt={t(steps[step][1])} className="aspect-[2] w-full object-cover"/><div className="p-6"><Tag>{t(['ILLUSTRATED PROCESS','PROCESSUS ILLUSTRÉ','مراحل العمل بالصور'])}</Tag><h2 className="mt-2 font-display text-4xl">{t(steps[step][1])}</h2><p className="my-3">{t(steps[step][2])}</p><div className="flex flex-wrap gap-2">{steps.map((s,i)=><button className={i===step?solid:outline} aria-pressed={i===step} onClick={()=>setStep(i)} key={s[0]}>{t(s[1])}</button>)}</div></div></div>}
function Footer(){const t=useT();return <footer className="bg-[#261a23] text-[#f0ded4]"><div className={`${shell} grid gap-8 py-12 sm:grid-cols-[1.1fr_1fr_1fr]`}><div><Logo/><p className="mt-3 max-w-[27ch] font-display text-2xl italic text-[#ecd2a5] rtl:not-italic">{t(['More Than Accessories, A Piece of Art.','Plus que des accessoires, une œuvre d’art.','أكثر من مجرد إكسسوارات، قطعة فنية.'])}</p></div>{[nav.slice(0,3),[...nav.slice(3),['about',about] as const]].map((group,i)=><div key={i}><div className="mb-2 text-sm font-medium uppercase tracking-[.15em] text-[#e7c58f]">{t(i?['DISCOVER','DÉCOUVRIR','اكتشف']:['EXPLORE','EXPLORER','استكشف'])}</div>{group.map(([key,label])=><a key={key} className="flex min-h-11 items-center text-sm hover:underline" href={`#${key}`}>{t(label)}</a>)}</div>)}</div><div className={`${shell} flex flex-wrap items-center justify-between gap-3 border-t border-[#e0b98b4c] py-5 text-sm`}><span>© {new Date().getFullYear()} Resin Art</span><span>{t(['An independent botanical jewelry atelier.','Un atelier indépendant de bijoux botaniques.','مشغل مستقل للحُليّ النباتية.'])}</span></div></footer>}
function AppContent() {
  const t=useT(); const lang=useContext(Locale)
  const [route, setRoute]=useState(()=>window.location.hash.slice(1)||'home')
  const [menu,setMenu]=useState(false); const [category,setCategory]=useState(-1); const [search,setSearch]=useState('')
  const [saved,setSaved]=useState<string[]>([]); const [modal,setModal]=useState<{type:'quick'|'process'|'gallery';id?:string;index?:number}|null>(null)
  function toggle(id:string){setSaved(prev=>prev.includes(id)?prev.filter(key=>key!==id):[...prev,id])}
  useEffect(()=>{function onHash(){setRoute(window.location.hash.slice(1)||'home');setMenu(false);setModal(null);window.scrollTo(0,0)}window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)},[])
  const [page,id]=route.split('/')
  const p=products.find(item=>item.id===id)
  const quick=products.find(item=>item.id===modal?.id)
  const cards=(items:Product[])=><div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4">{items.map(item=><ProductCard key={item.id} p={item} saved={saved.includes(item.id)} toggle={()=>toggle(item.id)} quick={()=>setModal({type:'quick',id:item.id})}/>)}</div>
  const process=()=>setModal({type:'process'})
  const appPrefs=useContext(Prefs)
  function openSearch(){setCategory(-1);location.hash='collections';window.setTimeout(()=>document.getElementById('catalog-search')?.focus(),80)}
  const pageTitle=page==='about'?t(about):page==='product'&&p?t(p.name):nav.find(n=>n[0]===page)?.[1]
  useEffect(()=>{document.title=typeof pageTitle==='string'?`${pageTitle} — Resin Art`:pageTitle?`${pageTitle[lang]} — Resin Art`:'Resin Art — Botanical Jewelry Atelier'},[lang,pageTitle])
  return <>
    <a href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}} className="sr-only z-50 bg-[var(--surface)] p-3 focus:not-sr-only focus:absolute">{t(['Skip to content','Aller au contenu','انتقل للمحتوى'])}</a>
    <header className="relative z-20 border-b border-[#d7b98b35] bg-[#241923] text-[#f7e9dd]">
      <div className={`${shell} flex min-h-[79px] items-center justify-between gap-2 sm:gap-4 xl:gap-6`}>
        <Logo/>
        <nav aria-label={t(['Main navigation','Navigation principale','التنقل الرئيسي'])} className="hidden flex-1 justify-center gap-1 xl:flex 2xl:gap-3">{[...nav,['about',about] as const].map(([key,label])=><a key={key} href={`#${key}`} aria-current={page===key?'page':undefined} onClick={()=>{if(key==='collections'){setCategory(-1);setSearch('')}}} className="inline-flex min-h-11 items-center whitespace-nowrap px-1.5 text-sm transition-colors hover:text-[#edc68c] aria-[current=page]:text-[#edc68c]">{t(label)}</a>)}</nav>
        <div className="flex items-center sm:gap-0.5">
          <label className="flex min-h-11 items-center"><span className="sr-only">{t(['Language','Langue','اللغة'])}</span><select dir="ltr" className="min-h-11 min-w-11 cursor-pointer bg-[#241923] px-1 text-sm text-[#f7e9dd]" value={lang} onChange={e=>appPrefs.setLang(+e.target.value)}><option value={0}>EN</option><option value={1}>FR</option><option value={2}>AR</option></select></label>
          <button onClick={appPrefs.toggleTheme} aria-pressed={appPrefs.dark} aria-label={t(['Dark theme','Thème sombre','الوضع الداكن'])} className="grid size-11 cursor-pointer place-items-center hover:text-[#edc68c]"><Icon name={appPrefs.dark?'sun':'moon'}/></button>
          <button onClick={openSearch} aria-label={t(['Search','Rechercher','بحث'])} className="hidden size-11 cursor-pointer place-items-center hover:text-[#edc68c] sm:grid"><Icon name="search"/></button>
          <a href="#wishlist" aria-label={`${t(['Wishlist','Favoris','المفضلة'])} (${saved.length})`} className="relative grid size-11 place-items-center hover:text-[#edc68c]"><Icon name="heart"/>{saved.length>0&&<span className="absolute end-0 top-0 min-w-4 rounded-full bg-[#e9c897] px-1 text-center text-xs text-[#241923]">{saved.length}</span>}</a>
          <button onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-navigation" aria-label={t(['Menu','Menu','القائمة'])} className="grid size-11 cursor-pointer place-items-center xl:hidden"><Icon name={menu?'close':'menu'}/></button>
        </div>
      </div>
      <nav id="mobile-navigation" hidden={!menu} className={`${shell} absolute inset-x-0 top-full border-b border-[#d7b98b65] bg-[#241923] py-3 shadow-xl xl:hidden`} aria-label={t(['Mobile navigation','Navigation mobile','تنقل الهاتف'])}>{[['home',['Home','Accueil','الرئيسية']] as const,...nav,['about',about] as const].map(([key,label])=><a key={key} href={`#${key}`} aria-current={page===key?'page':undefined} onClick={()=>{setMenu(false);if(key==='collections'){setCategory(-1);setSearch('')}}} className="flex min-h-11 items-center border-b border-[#d7b98b25] text-sm hover:text-[#edc68c] aria-[current=page]:text-[#edc68c]">{t(label)}</a>)}</nav>
    </header>
    <main id="main-content" tabIndex={-1} className="min-h-[55vh]">
      {page==='home'?<Home cards={cards} process={process} categorize={i=>{setCategory(i);setSearch('')}}/>
      :page==='collections'||page==='wishlist'?<Catalog key={page} cards={cards} category={category} setCategory={setCategory} saved={saved} wishlist={page==='wishlist'} search={search} setSearch={setSearch}/>
      :page==='product'&&p?<ProductView key={p.id} p={p} cards={cards} saved={saved.includes(p.id)} toggle={()=>toggle(p.id)}/>
      :page==='studio'||page==='lab'?<><PageTitle label={t(page==='studio'?['THE CREATIVE PLAYGROUND','LE TERRAIN DE CRÉATION','مساحة الإبداع']:['THE DIGITAL ATELIER','L’ATELIER NUMÉRIQUE','المشغل الرقمي'])} title={t(nav[page==='studio'?1:2][1])} body={t(page==='studio'?['Compose a botanical jewel and see each decision take shape in the live preview.','Composez un bijou botanique et voyez chaque décision prendre forme dans l’aperçu.','صمّم حُليّاً نباتية وشاهد كل اختيار يتشكل في المعاينة الحية.']:['Study a reference, examine a sample 3D model, and reinterpret the design with your own materials.','Étudiez une référence et un modèle 3D d’exemple, puis réinterprétez le bijou avec vos matériaux.','ادرس مرجعاً ونموذجاً ثلاثي الأبعاد، ثم أعد ابتكار التصميم بخاماتك.'])}/><div className={`${shell} py-8`}><Workbench key={page} lab={page==='lab'}/></div></>
      :page==='experience'?<><PageTitle label={t(['THE DIGITAL SHOWROOM','LE SALON NUMÉRIQUE','صالة العرض الرقمية'])} title={t(nav[3][1])} body={t(['Rotate and inspect interactive jewelry studies under studio lights.','Faites pivoter les études de bijoux sous l’éclairage de studio.','أدر نماذج الحُليّ وتفحّصها تحت إضاءة المشغل.'])}/><section className={`${shell} py-9`}><Viewer showroom/></section></>
      :page==='gallery'?<Gallery open={i=>setModal({type:'gallery',index:i})}/>
      :page==='world'?<World process={process}/>
      :page==='about'?<About/>
      :<PageTitle label="Resin Art" title={t(['Page not found','Page introuvable','الصفحة غير موجودة'])} body={<a className={solid} href="#home">{t(['Back to home','Retour à l’accueil','العودة للرئيسية'])}</a>}/>}
    </main>
    <Footer/>
    {modal?.type==='quick'&&quick&&<Modal title={t(quick.name)} onClose={()=>setModal(null)}><ProductView p={quick} compact cards={cards} saved={saved.includes(quick.id)} toggle={()=>toggle(quick.id)}/></Modal>}
    {modal?.type==='process'&&<Modal title={t(['Creative process','Processus créatif','العملية الإبداعية'])} onClose={()=>setModal(null)}><Process/></Modal>}
    {modal?.type==='gallery'&&modal.index!==undefined&&<Modal title={t(galleryTopics[modal.index][1])} onClose={()=>setModal(null)}><Photo src={`/${galleryTopics[modal.index][0]}.webp`} alt={t(galleryTopics[modal.index][1])} className="max-h-[72dvh] w-full object-cover"/><h2 className="p-5 font-display text-3xl">{t(galleryTopics[modal.index][1])}</h2></Modal>}
  </>
}
const Prefs=createContext({dark:false,toggleTheme:()=>{},setLang:(_:number)=>{}})
export default function App() {
  const [lang,setLang]=useState(0);const [dark,setDark]=useState(false)
  useEffect(()=>{document.documentElement.lang=['en','fr','ar'][lang];document.documentElement.dir=lang===2?'rtl':'ltr';document.documentElement.dataset.theme=dark?'dark':'light'},[lang,dark])
  return <Locale.Provider value={lang}><Prefs.Provider value={{dark,toggleTheme:()=>setDark(v=>!v),setLang}}><AppContent/></Prefs.Provider></Locale.Provider>
}
