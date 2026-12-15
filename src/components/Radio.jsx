import {createContext,useContext,useEffect,useRef,useState} from 'react'
import {Play,Pause,LoaderCircle,Radio as RadioIcon,Volume2,VolumeX,ChevronDown} from 'lucide-react'
import stations from '../data/radio'
import useLocalStorage from '../hooks/useLocalStorage'

// Один аудіоплеєр на весь сайт: він живе поза сторінками (у App),
// тому музика не переривається, коли користувач переходить між вкладками.
const RadioContext=createContext(null)
export const useRadio=()=>useContext(RadioContext)
const TIMEOUT=15000

export function RadioProvider({children}){
 const audio=useRef(null),active=useRef(false),attempt=useRef({station:null,i:0}),timer=useRef(0)
 const [stationId,setStationId]=useLocalStorage('radio-station',stations[0].id)
 const [volume,setVolume]=useLocalStorage('radio-volume',0.8)
 const [muted,setMuted]=useState(false)
 const [status,setStatus]=useState('idle') // idle | loading | playing | error
 const station=stations.find(s=>s.id===stationId)||stations[0]

 const clearTimer=()=>clearTimeout(timer.current)
 const stop=(next='idle')=>{
  const a=audio.current;active.current=false;clearTimer()
  if(a){a.pause();a.removeAttribute('src');a.load()}
  setStatus(next)
 }
 const tryNext=()=>{
  const {station:s,i}=attempt.current
  if(s&&i+1<s.src.length)load(s,i+1)
  else stop('error')
 }
 const load=(s,i)=>{
  const a=audio.current;if(!a)return
  attempt.current={station:s,i};active.current=true;setStatus('loading')
  // якщо потік мовчить довше за TIMEOUT — пробуємо запасну адресу
  clearTimer();timer.current=setTimeout(()=>{if(active.current)tryNext()},TIMEOUT)
  a.src=s.src[i]
  a.play().catch(e=>{if(e.name==='NotAllowedError')stop()})
 }
 const playStation=id=>{const s=stations.find(x=>x.id===id)||stations[0];setStationId(s.id);load(s,0)}
 const toggle=()=>status==='playing'||status==='loading'?stop():playStation(station.id)
 const choose=id=>{setStationId(id);if(active.current)playStation(id)}

 useEffect(()=>{const a=audio.current;if(a){a.volume=volume;a.muted=muted}},[volume,muted])
 useEffect(()=>{
  const a=audio.current
  const on={
   playing:()=>{if(active.current){clearTimer();setStatus('playing')}},
   waiting:()=>{if(active.current){setStatus('loading');clearTimer();timer.current=setTimeout(()=>{if(active.current)tryNext()},TIMEOUT)}},
   error:()=>{if(active.current)tryNext()},
   ended:()=>{if(active.current)stop('error')},
   pause:()=>{if(active.current)stop()}
  }
  for(const [k,f] of Object.entries(on))a.addEventListener(k,f)
  return()=>{for(const [k,f] of Object.entries(on))a.removeEventListener(k,f);clearTimer()}
 },[])
 useEffect(()=>{
  const ms=navigator.mediaSession;if(!ms)return
  try{
   ms.metadata=status==='idle'?null:new MediaMetadata({title:station.name,artist:'Радіо — Небесна Сотня'})
   ms.playbackState=status==='playing'?'playing':status==='loading'?'playing':'paused'
   ms.setActionHandler('play',()=>playStation(station.id))
   ms.setActionHandler('pause',()=>stop())
   ms.setActionHandler('stop',()=>stop())
  }catch{}
 })

 const value={stations,station,status,volume,muted,toggle,choose,playStation,stop,setVolume,setMuted}
 return <RadioContext.Provider value={value}>{children}<audio ref={audio} preload="none"/></RadioContext.Provider>
}

const Eq=()=><span className="eq" aria-hidden="true"><i/><i/><i/></span>
const statusText={idle:'Натисніть ▶, щоб слухати',loading:'Підключення…',playing:'В ефірі',error:'Станція не відповідає. Спробуйте ще раз або оберіть іншу.'}

export function RadioBar(){
 const r=useRadio(),[open,setOpen]=useLocalStorage('radio-open',true)
 const on=r.status==='playing'||r.status==='loading'
 const silent=r.muted||r.volume===0
 return <aside className={'radio'+(open?' open':'')+(r.status==='error'?' err':'')} aria-label="Радіо">
  <button className="radio-play" onClick={r.toggle} aria-label={on?'Зупинити радіо':'Увімкнути радіо'} title={on?'Зупинити':'Слухати'}>
   {r.status==='loading'?<LoaderCircle className="spin"/>:on?<Pause/>:<Play/>}
  </button>
  {open?<>
   <div className="radio-info">
    <select value={r.station.id} onChange={e=>r.choose(e.target.value)} aria-label="Радіостанція">
     {r.stations.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
    </select>
    <small role="status" aria-live="polite">{r.status==='playing'&&<Eq/>}{statusText[r.status]}</small>
   </div>
   <button className="icon radio-mute" onClick={()=>r.setMuted(!r.muted)} aria-label={silent?'Увімкнути звук':'Вимкнути звук'}>{silent?<VolumeX/>:<Volume2/>}</button>
   <input className="radio-vol" type="range" min="0" max="1" step="0.05" value={r.volume} onChange={e=>{r.setVolume(+e.target.value);r.setMuted(false)}} aria-label="Гучність"/>
   <button className="icon" onClick={()=>setOpen(false)} aria-label="Згорнути радіо" title="Згорнути"><ChevronDown/></button>
  </>:<button className="radio-pill" onClick={()=>setOpen(true)} aria-label={'Розгорнути радіо: '+r.station.name}>
   {r.status==='playing'?<Eq/>:<RadioIcon/>}<span>{on?r.station.name:'Радіо'}</span>
  </button>}
 </aside>
}
