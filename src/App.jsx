import {useEffect} from 'react'
import {Routes,Route,useLocation} from 'react-router-dom'
import Navbar from './components/Navbar'
import {Footer,ScrollToTop} from './components/UI'
import {RadioProvider,RadioBar} from './components/Radio'
import Home from './pages/Home'
import History from './pages/History'
import Timeline from './pages/Timeline'
import Heroes from './pages/Heroes'
import MediaLibrary from './pages/MediaLibrary'
import About from './pages/About'
import RadioPage from './pages/Radio'
export default function App(){
 const {pathname}=useLocation()
 useEffect(()=>{window.scrollTo(0,0)},[pathname])
 const pages={'/':Home,'/history':History,'/timeline':Timeline,'/heroes':Heroes,'/media':MediaLibrary,'/radio':RadioPage,'/about':About}
 // RadioProvider і RadioBar стоять поза <main>, тому радіо грає на всіх вкладках без перерви
 return <RadioProvider><Navbar/><main key={pathname}><Routes>{Object.entries(pages).map(([p,C])=><Route key={p} path={p} element={<C/>}/>)}<Route path="*" element={<Home/>}/></Routes></main><Footer/><ScrollToTop/><RadioBar/></RadioProvider>
}