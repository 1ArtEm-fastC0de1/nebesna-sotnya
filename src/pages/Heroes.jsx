import {useState} from 'react'
import {Flame} from 'lucide-react'
import {Page,SearchBar,Modal} from '../components/UI'
import heroes from '../data/heroes.json'

const periods=[['p1','Грудень 2013 – 17 лютого 2014'],['p2','18 лютого 2014'],['p3','19 лютого 2014'],['p4','20 лютого 2014'],['p5','21 лютого 2014 – 3 червня 2015']]
const count=p=>heroes.filter(h=>h.period===p).length
const sources=[
 ['https://mon.gov.ua/storage/app/media/news/2024/02/19/Informatsiyno-metodychni-Den.HNS-2024.pdf','Національний музей Революції Гідності, 2024'],
 ['https://www.ukrinform.ua/rubric-society/3193925-mi-sotneu-pisli-na-nebo.html','Укрінформ']]

// Фото підхоплюються автоматично з папки src/assets/heroes/.
// Назва файлу: ім’я героя («Сергій Нігоян.jpg»), латиницею («serhii-nihoian.jpg») або номер («5.jpg»).
const files=import.meta.glob('../assets/heroes/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',{eager:true,import:'default'})
const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[’'ʼ`]/g,'').replace(/[\s_]+/g,'-')
const byFile={}
for(const [path,url] of Object.entries(files))byFile[norm(decodeURIComponent(path.split('/').pop()).replace(/\.[^.]+$/,''))]=url
const photoOf=h=>h.photo||[h.slug,h.name,h.fullName,h.name.split(' ').reverse().join(' '),h.id,String(h.id).padStart(3,'0')].map(k=>byFile[norm(k)]).find(Boolean)
const initials=h=>h.name.split(' ').map(w=>w[0]).join('')

const Photo=({h})=>{
 const src=photoOf(h)
 return src?<img src={src} alt={h.name} loading="lazy"/>:<div className="noimg" role="img" aria-label="Фото ще не додано"><span>{initials(h)}</span><Flame/></div>
}

export default function Heroes(){
 const [q,setQ]=useState(''),[period,setPeriod]=useState(''),[sort,setSort]=useState('date'),[sel,set]=useState(null)
 const s=norm(q.trim()).replace(/-/g,' ')
 const list=heroes.filter(h=>norm(h.name+' | '+h.fullName+' | '+h.place).replace(/-/g,' ').includes(s)&&(!period||h.period===period))
 if(sort==='abc')list.sort((a,b)=>a.fullName.localeCompare(b.fullName,'uk'))
 return <Page title="Герої Небесної Сотні" lead={`${heroes.length} імен — повний перелік Героїв Небесної Сотні за даними Національного музею Революції Гідності. Натисніть на картку, щоб дізнатися більше.`}>
  <div className="tools"><SearchBar value={q} onChange={setQ} label="Пошук за іменем, прізвищем чи місцем народження"/>
   <select value={period} onChange={e=>setPeriod(e.target.value)} aria-label="Дата загибелі">
    <option value="">Усі дати ({heroes.length})</option>
    {periods.map(([v,t])=><option key={v} value={v}>{t} ({count(v)})</option>)}
   </select>
   <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Порядок">
    <option value="date">За датою загибелі</option><option value="abc">За прізвищем (А–Я)</option>
   </select></div>
  <p className="count" role="status">Показано {list.length} з {heroes.length}</p>
  <div className="grid heroes">{list.map(h=><button className="card" key={h.id} onClick={()=>set(h)}><Photo h={h}/><h3>{h.name}</h3><p>{h.born} — {h.died}</p><small>{h.place}</small></button>)}</div>
  {!list.length&&<p>Нікого не знайдено. Змініть запит або фільтр.</p>}
  {sel&&<Modal onClose={()=>set(null)}>
   {photoOf(sel)&&<img className="modal-photo" src={photoOf(sel)} alt={sel.name}/>}
   <h2>{sel.name}</h2><p className="full">{sel.fullName}</p>
   <p>Дата народження: {sel.born}</p><p>Місце народження: {sel.place}</p><p>Дата смерті: {sel.died}</p><p>{sel.note}</p>
   {sel.photoCredit&&<small>Фото: {sel.photoCredit}</small>}
   <p className="src">Джерела: {sources.map(([u,t],i)=><span key={u}>{i>0&&', '}<a href={u} target="_blank" rel="noreferrer">{t}</a></span>)}</p>
  </Modal>}
 </Page>
}
