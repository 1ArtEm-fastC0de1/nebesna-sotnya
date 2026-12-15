import {useState} from 'react'
import {Page,SearchBar} from '../components/UI'
import items from '../data/media'
const cats=['Усі','Книги','Документальні фільми','Фотографії','Архівні матеріали','Статті та публікації']
export default function Media(){
 const [q,setQ]=useState(''),[c,setC]=useState('Усі')
 const list=items.filter(i=>(c==='Усі'||i.cat===c)&&(i.title+i.by+i.text).toLowerCase().includes(q.trim().toLowerCase()))
 return <Page title="Медіатека" lead="Добірка бібліотеки для читання, перегляду та дослідження.">
  <SearchBar value={q} onChange={setQ} label="Пошук матеріалів"/>
  <div className="tools">{cats.map(x=><button key={x} className={'chip'+(c===x?' on':'')} aria-pressed={c===x} onClick={()=>setC(x)}>{x}</button>)}</div>
  <div className="grid">{list.map(i=><article className="card" key={i.title}><small>{i.cat}</small><h3>{i.title}</h3><p>{i.by}</p><p>{i.text}</p>{i.url&&<a href={i.url} target="_blank" rel="noreferrer">Відкрити матеріал</a>}</article>)}</div>
  {!list.length&&<p role="status">Поки що матеріалів за цим запитом немає. Оберіть «Усі» або змініть пошук.</p>}
 </Page>
}
