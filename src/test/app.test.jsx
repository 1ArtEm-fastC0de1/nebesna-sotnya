import {render,screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'

const renderAt=(path='/')=>render(<MemoryRouter initialEntries={[path]}><App/></MemoryRouter>)

describe('Застосунок: інтеграційні перевірки',()=>{
  it('відкриває головну сторінку',()=>{
    renderAt()
    expect(screen.getByRole('heading',{level:1})).toHaveTextContent(/Небесна\s*Сотня/)
  })
  it('невідома адреса веде на головну',()=>{
    renderAt('/немає-такої')
    expect(screen.getByRole('heading',{level:1})).toHaveTextContent(/Небесна\s*Сотня/)
  })
  it('у меню рівно сім розділів і немає віддаленої «Стіни пам’яті»',()=>{
    renderAt()
    const nav=screen.getByRole('navigation')
    expect(nav.querySelectorAll('a')).toHaveLength(7)
    expect(screen.queryByText(/Стіна пам/)).not.toBeInTheDocument()
  })
  it('регресія: перехід між усіма сторінками працює, навіть якщо scrollTo повертає Promise',async()=>{
    window.scrollTo=vi.fn(()=>Promise.resolve())
    renderAt()
    const user=userEvent.setup()
    const pages=[['Історія','Революція Гідності'],['Хронологія','Хронологія'],['Герої','Герої Небесної Сотні'],['Медіатека','Медіатека'],['Радіо','Радіо'],['Про проєкт','Про проєкт']]
    for(const [link,title] of pages){
      await user.click(screen.getByRole('link',{name:link}))
      expect(await screen.findByRole('heading',{level:1,name:title})).toBeInTheDocument()
    }
    expect(window.scrollTo).toHaveBeenCalled()
  })
  it('перемикає тему оформлення',async()=>{
    renderAt()
    await userEvent.click(screen.getByRole('button',{name:'Змінити тему'}))
    expect(document.documentElement.dataset.theme).toBe('light')
  })
  it('відкриває й закриває мобільне меню',async()=>{
    renderAt()
    const nav=screen.getByRole('navigation')
    await userEvent.click(screen.getByRole('button',{name:'Меню'}))
    expect(nav).toHaveClass('open')
    await userEvent.click(screen.getByRole('button',{name:'Меню'}))
    expect(nav).not.toHaveClass('open')
  })
  it('кнопка «Вшанувати пам’ять» веде до каталогу Героїв',async()=>{
    renderAt()
    await userEvent.click(screen.getByRole('link',{name:'Вшанувати пам’ять'}))
    expect(await screen.findByRole('heading',{level:1,name:'Герої Небесної Сотні'})).toBeInTheDocument()
  })
})