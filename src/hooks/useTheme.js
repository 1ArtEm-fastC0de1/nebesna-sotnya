import {useEffect} from 'react'
import useLocalStorage from './useLocalStorage'
export default function useTheme(){
 const [theme,setTheme]=useLocalStorage('theme','dark')
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 return [theme,()=>setTheme(theme==='dark'?'light':'dark')]
}
