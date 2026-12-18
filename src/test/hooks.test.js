import {renderHook,act} from '@testing-library/react'
import useLocalStorage from '../hooks/useLocalStorage'
import useTheme from '../hooks/useTheme'

describe('useLocalStorage',()=>{
  it('повертає початкове значення, якщо сховище порожнє',()=>{
    const {result}=renderHook(()=>useLocalStorage('k',5))
    expect(result.current[0]).toBe(5)
  })
  it('зберігає значення та читає його',()=>{
    const {result}=renderHook(()=>useLocalStorage('k',1))
    act(()=>{result.current[1](7)})
    expect(result.current[0]).toBe(7)
    expect(localStorage.getItem('k')).toBe('7')
  })
  it('ігнорує пошкоджений JSON і повертає початкове значення',()=>{
    localStorage.setItem('k','{bad')
    const {result}=renderHook(()=>useLocalStorage('k','x'))
    expect(result.current[0]).toBe('x')
  })
  it('для масиву відкидає збережене значення іншого типу',()=>{
    localStorage.setItem('k','"рядок"')
    const {result}=renderHook(()=>useLocalStorage('k',[]))
    expect(result.current[0]).toEqual([])
  })
  it('повертає false, якщо браузер забороняє запис, але не падає',()=>{
    vi.spyOn(Storage.prototype,'setItem').mockImplementation(()=>{throw new Error('quota')})
    const {result}=renderHook(()=>useLocalStorage('k',1))
    let ok
    act(()=>{ok=result.current[1](2)})
    expect(ok).toBe(false)
    expect(result.current[0]).toBe(2)
  })
})

describe('useTheme',()=>{
  it('за замовчуванням темна тема, атрибут встановлюється на <html>',()=>{
    renderHook(()=>useTheme())
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
  it('перемикає тему й запам’ятовує вибір',()=>{
    const {result}=renderHook(()=>useTheme())
    act(()=>{result.current[1]()})
    expect(result.current[0]).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(JSON.parse(localStorage.getItem('theme'))).toBe('light')
  })
})