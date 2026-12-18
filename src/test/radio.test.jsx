import {render,screen,act,fireEvent} from '@testing-library/react'
import {RadioProvider,RadioBar} from '../components/Radio'
import stations from '../data/radio'

const first=stations[0]
const setup=()=>{
  render(<RadioProvider><RadioBar/></RadioProvider>)
  return document.querySelector('audio')
}
const play=()=>fireEvent.click(screen.getByRole('button',{name:'Увімкнути радіо'}))
const emit=(a,name)=>act(()=>{a.dispatchEvent(new Event(name))})

beforeEach(()=>{
  vi.spyOn(HTMLMediaElement.prototype,'play').mockImplementation(()=>Promise.resolve())
  vi.spyOn(HTMLMediaElement.prototype,'pause').mockImplementation(()=>{})
  vi.spyOn(HTMLMediaElement.prototype,'load').mockImplementation(()=>{})
})

describe('Радіоплеєр',()=>{
  it('на початку не грає та пропонує натиснути «Слухати»',()=>{
    setup()
    expect(screen.getByText(/Натисніть/)).toBeInTheDocument()
  })
  it('підключається до першої адреси та показує «В ефірі» після події playing',()=>{
    const a=setup()
    play()
    expect(a.getAttribute('src')).toBe(first.src[0])
    expect(screen.getByText('Підключення…')).toBeInTheDocument()
    emit(a,'playing')
    expect(screen.getByText('В ефірі')).toBeInTheDocument()
    expect(screen.getByRole('button',{name:'Зупинити радіо'})).toBeInTheDocument()
  })
  it('при помилці переходить до запасної адреси, а потім показує повідомлення',()=>{
    const a=setup()
    play()
    emit(a,'error')
    expect(a.getAttribute('src')).toBe(first.src[1])
    emit(a,'error')
    expect(screen.getByText(/Станція не відповідає/)).toBeInTheDocument()
  })
  it('якщо потік мовчить 15 секунд, пробує запасну адресу',()=>{
    vi.useFakeTimers()
    const a=setup()
    play()
    act(()=>{vi.advanceTimersByTime(15000)})
    expect(a.getAttribute('src')).toBe(first.src[1])
  })
  it('зупиняє відтворення',()=>{
    const a=setup()
    play()
    emit(a,'playing')
    fireEvent.click(screen.getByRole('button',{name:'Зупинити радіо'}))
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled()
    expect(screen.getByText(/Натисніть/)).toBeInTheDocument()
  })
  it('запам’ятовує обрану станцію',()=>{
    setup()
    fireEvent.change(screen.getByLabelText('Радіостанція'),{target:{value:stations[1].id}})
    expect(JSON.parse(localStorage.getItem('radio-station'))).toBe(stations[1].id)
  })
})