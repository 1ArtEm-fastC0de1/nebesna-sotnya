import {render,screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MediaLibrary from '../pages/MediaLibrary'
import Timeline from '../pages/Timeline'
import media from '../data/media'
import events from '../data/timeline'

describe('Медіатека',()=>{
  it('показує всі матеріали',()=>{
    render(<MediaLibrary/>)
    expect(document.querySelectorAll('article')).toHaveLength(media.length)
  })
  it('фільтрує за категорією',async()=>{
    render(<MediaLibrary/>)
    const btn=screen.getByRole('button',{name:'Книги'})
    await userEvent.click(btn)
    expect(btn).toHaveAttribute('aria-pressed','true')
    expect(document.querySelectorAll('article')).toHaveLength(media.filter(m=>m.cat==='Книги').length)
  })
  it('шукає за назвою, автором і описом',async()=>{
    render(<MediaLibrary/>)
    await userEvent.type(screen.getByRole('searchbox'),'лозниця')
    expect(document.querySelectorAll('article')).toHaveLength(media.filter(m=>(m.title+m.by+m.text).toLowerCase().includes('лозниця')).length)
  })
  it('показує пояснення, якщо нічого не знайдено',async()=>{
    render(<MediaLibrary/>)
    await userEvent.type(screen.getByRole('searchbox'),'ххххх')
    expect(screen.getByRole('status')).toHaveTextContent('Поки що матеріалів')
  })
  it('зовнішні посилання відкриваються безпечно',()=>{
    render(<MediaLibrary/>)
    for(const a of screen.getAllByRole('link',{name:'Відкрити матеріал'})){
      expect(a).toHaveAttribute('target','_blank')
      expect(a.getAttribute('rel')).toContain('noreferrer')
    }
  })
})

describe('Хронологія',()=>{
  it('показує всі події',()=>{
    render(<Timeline/>)
    expect(screen.getAllByRole('button',{name:'Докладніше'})).toHaveLength(events.length)
  })
  it('розгортає та згортає подробиці події',async()=>{
    render(<Timeline/>)
    const [first]=screen.getAllByRole('button',{name:'Докладніше'})
    expect(screen.queryByText(events[0][3])).not.toBeInTheDocument()
    await userEvent.click(first)
    expect(screen.getByText(events[0][3])).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button',{name:'Згорнути'}))
    expect(screen.queryByText(events[0][3])).not.toBeInTheDocument()
  })
})