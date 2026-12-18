import {render,screen,within} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Heroes from '../pages/Heroes'
import heroes from '../data/heroes.json'

const total=heroes.length
const count=n=>screen.getByText(`Показано ${n} з ${total}`)
const searchBox=()=>screen.getByRole('searchbox')

describe('Каталог Героїв',()=>{
  it('показує всі картки та лічильник',()=>{
    render(<Heroes/>)
    count(total)
    expect(document.querySelectorAll('.card')).toHaveLength(total)
  })
  it('шукає за прізвищем без урахування регістру',async()=>{
    render(<Heroes/>)
    await userEvent.type(searchBox(),'нігоян')
    const n=heroes.filter(h=>(h.name+h.fullName+h.place).toLowerCase().includes('нігоян')).length
    expect(n).toBeGreaterThan(0)
    count(n)
  })
  it('показує повідомлення, якщо збігів немає',async()=>{
    render(<Heroes/>)
    await userEvent.type(searchBox(),'ххххх')
    count(0)
    expect(screen.getByText(/Нікого не знайдено/)).toBeInTheDocument()
  })
  it('фільтрує за періодом загибелі',async()=>{
    render(<Heroes/>)
    await userEvent.selectOptions(screen.getByLabelText('Дата загибелі'),'p4')
    count(heroes.filter(h=>h.period==='p4').length)
  })
  it('сортує за прізвищем (А–Я)',async()=>{
    render(<Heroes/>)
    await userEvent.selectOptions(screen.getByLabelText('Порядок'),'abc')
    const first=[...heroes].sort((a,b)=>a.fullName.localeCompare(b.fullName,'uk'))[0]
    expect(document.querySelector('.card h3').textContent).toBe(first.name)
  })
  it('відкриває й закриває модальне вікно з відомостями',async()=>{
    render(<Heroes/>)
    await userEvent.click(document.querySelector('.card'))
    const dlg=await screen.findByRole('dialog')
    expect(within(dlg).getByText(/Дата смерті/)).toBeInTheDocument()
    expect(within(dlg).getByText(/Національний музей Революції Гідності/)).toBeInTheDocument()
    await userEvent.click(within(dlg).getByRole('button',{name:'Закрити'}))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
    it('кожна картка має фото або заглушку з ініціалами',()=>{
    render(<Heroes/>)
    const cards=document.querySelectorAll('.card')
    expect(cards).toHaveLength(total)
    cards.forEach(c=>expect(c.querySelector('img,.noimg')).not.toBeNull())
  })
})