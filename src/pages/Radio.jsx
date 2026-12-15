import {Play,Pause,LoaderCircle} from 'lucide-react'
import {Page} from '../components/UI'
import {useRadio} from '../components/Radio'
export default function RadioPage(){
 const r=useRadio()
 return <Page title="Радіо" lead="Слухайте українське радіо, поки читаєте сайт. Плеєр залишається внизу екрана на всіх вкладках — музика не зупиняється, коли ви переходите між сторінками.">
  <div className="grid">{r.stations.map(s=>{
   const cur=r.station.id===s.id,on=cur&&(r.status==='playing'||r.status==='loading')
   return <article className={'card station'+(cur?' cur':'')} key={s.id}>
    <h3>{s.name}</h3><p>{s.text}</p>
    <button className="btn" onClick={()=>on?r.stop():r.playStation(s.id)} aria-pressed={on}>
     {on?(r.status==='loading'?<LoaderCircle className="spin"/>:<Pause/>):<Play/>} {on?'Зупинити':'Слухати'}
    </button>
    {cur&&r.status==='error'&&<p role="status" className="err-text">Станція зараз не відповідає. Спробуйте пізніше або оберіть іншу.</p>}
   </article>})}
  </div>
  <p className="note">Трансляції належать радіостанціям, сайт лише відтворює їхні відкриті онлайн-потоки.</p>
 </Page>
}
