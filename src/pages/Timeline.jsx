import {useState} from 'react'
import {Page,Reveal} from '../components/UI'
import events from '../data/timeline'
export default function Timeline(){
 const [open,set]=useState(null)
 return <Page title="Хронологія" lead="Листопад 2013 — лютий 2014"><ol className="line">{events.map(([d,h,s,more],i)=><li key={d}><Reveal className="card"><time>{d}</time><h3>{h}</h3><p>{s}</p>{open===i&&<p>{more}</p>}<button className="link" aria-expanded={open===i} onClick={()=>set(open===i?null:i)}>{open===i?'Згорнути':'Докладніше'}</button></Reveal></li>)}</ol></Page>
}
