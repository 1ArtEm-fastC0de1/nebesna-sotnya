import {useEffect,useState} from 'react'
import {NavLink} from 'react-router-dom'
import {Menu,X,Sun,Moon} from 'lucide-react'
import useTheme from '../hooks/useTheme'
const links=[['/','Головна'],['/history','Історія'],['/timeline','Хронологія'],['/heroes','Герої'],['/media','Медіатека'],['/radio','Радіо'],['/about','Про проєкт']]
export default function Navbar(){
 const [open,setOpen]=useState(false),[small,setSmall]=useState(false),[theme,toggle]=useTheme()
 useEffect(()=>{const f=()=>setSmall(scrollY>40);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <header className={'nav'+(small?' small':'')}>
  <NavLink to="/" className="logo" onClick={()=>setOpen(false)}>Небесна Сотня</NavLink>
  <nav className={open?'open':''}>{links.map(([to,t])=><NavLink key={to} to={to} end onClick={()=>setOpen(false)}>{t}</NavLink>)}</nav>
  <button className="icon" onClick={toggle} aria-label="Змінити тему">{theme==='dark'?<Sun/>:<Moon/>}</button>
  <button className="icon burger" onClick={()=>setOpen(!open)} aria-label="Меню" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
 </header>
}
