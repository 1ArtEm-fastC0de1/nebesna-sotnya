import {useState} from 'react'
export default function useLocalStorage(key,initial){
 const [value,setValue]=useState(()=>{try{const v=JSON.parse(localStorage.getItem(key));return v!==null&&(!Array.isArray(initial)||Array.isArray(v))?v:initial}catch{return initial}})
 const save=next=>{setValue(next);try{localStorage.setItem(key,JSON.stringify(next));return true}catch{return false}}
 return [value,save]
}
