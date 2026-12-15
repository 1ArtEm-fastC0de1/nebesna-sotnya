import {useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {ArrowUp,X} from 'lucide-react'
export const Page=({title,lead,children})=><section className="wrap page"><h1>{title}</h1>{lead&&<p className="lead">{lead}</p>}{children}</section>
export const Reveal=({children,...p})=><motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} {...p}>{children}</motion.div>
export const SearchBar=({value,onChange,label})=><input type="search" value={value} onChange={e=>onChange(e.target.value)} placeholder={label} aria-label={label}/>
export function Modal({onClose,children}){
 const ref=useRef()
 useEffect(()=>{ref.current.showModal();document.body.style.overflow='hidden';return()=>{document.body.style.overflow=''}},[])
 return <dialog ref={ref} onClose={onClose} onClick={e=>e.target===ref.current&&ref.current.close()}><div><button className="icon" onClick={()=>ref.current.close()} aria-label="Закрити"><X/></button>{children}</div></dialog>
}
export const Footer=()=><footer><p className="logo">Небесна Сотня</p><p>Герої не вмирають. Пам’ятаємо щороку 20 лютого.</p></footer>
export function ScrollToTop(){
 const [show,set]=useState(false)
 useEffect(()=>{const f=()=>set(scrollY>500);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return show&&<button className="icon top" onClick={()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})} aria-label="Нагору"><ArrowUp/></button>
}
