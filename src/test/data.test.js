import heroes from '../data/heroes.json'
import media from '../data/media'
import events from '../data/timeline'
import stations from '../data/radio'

const periods=['p1','p2','p3','p4','p5']
const categories=['Книги','Документальні фільми','Фотографії','Архівні матеріали','Статті та публікації']
const filled=v=>typeof v==='string'&&v.trim().length>0

describe('цілісність даних',()=>{
  it('герої: унікальні id та slug',()=>{
    expect(new Set(heroes.map(h=>h.id)).size).toBe(heroes.length)
    expect(new Set(heroes.map(h=>h.slug)).size).toBe(heroes.length)
  })
  it('герої: усі обов’язкові поля заповнені, період допустимий',()=>{
    for(const h of heroes){
      for(const k of ['name','fullName','born','died','place','note'])expect(filled(h[k]),`${h.name}: поле ${k}`).toBe(true)
      expect(periods,`${h.name}: період`).toContain(h.period)
    }
  })
  it('герої: кожен період містить хоча б одного героя',()=>{
    for(const p of periods)expect(heroes.some(h=>h.period===p),p).toBe(true)
  })
  it('медіатека: категорії відомі, назви унікальні',()=>{
    for(const m of media){
      expect(categories).toContain(m.cat)
      for(const k of ['title','by','text'])expect(filled(m[k]),`${m.title}: ${k}`).toBe(true)
    }
    expect(new Set(media.map(m=>m.title)).size).toBe(media.length)
  })
  it('медіатека: посилання захищені (https)',()=>{
    for(const m of media.filter(x=>x.url))expect(m.url.startsWith('https://'),m.url).toBe(true)
  })
  it('хронологія: кожна подія має дату, назву, опис і подробиці',()=>{
    for(const e of events){expect(e).toHaveLength(4);e.forEach(v=>expect(filled(v)).toBe(true))}
  })
  it('радіо: унікальні станції та лише https-потоки',()=>{
    expect(new Set(stations.map(s=>s.id)).size).toBe(stations.length)
    for(const s of stations){expect(s.src.length).toBeGreaterThan(0);s.src.forEach(u=>expect(u.startsWith('https://'),u).toBe(true))}
  })
})