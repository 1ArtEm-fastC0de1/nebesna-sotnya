// Радіостанції для плеєра. Можна додати свою: id, назва, опис і список адрес потоку.
// Адреси мають бути https — інакше на сайті з https браузер їх заблокує.
// Якщо перша адреса не відповідає, плеєр сам спробує наступну.
export default [
 {id:'ur1',name:'Українське радіо',text:'Перший канал Суспільного радіо: новини, розмови, документальні програми.',src:['https://radio.ukr.radio/ur1-mp3','https://radio.ukr.radio/ur1-mp3-m']},
 {id:'ur3',name:'Радіо Культура',text:'Класична та українська музика, література, театр.',src:['https://radio.ukr.radio/ur3-mp3','https://radio.ukr.radio/ur3-mp3-m']},
 {id:'ur2',name:'Радіо Промінь',text:'Сучасна українська музика та розмови.',src:['https://radio.ukr.radio/ur2-mp3','https://radio.ukr.radio/ur2-mp3-m']},
 {id:'hromadske',name:'Громадське радіо',text:'Незалежне інформаційне радіо: новини, інтерв’ю, аналітика.',src:['https://hromadske.radio/radio_https_upstream']}
]
