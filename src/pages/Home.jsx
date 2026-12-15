import {Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Reveal} from '../components/UI'
export default function Home(){return <>
 <section className="hero">
  <div className="candle" aria-hidden="true"><span className="halo"/><span className="flame"/><span className="wick"/></div>
  <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:1.2}}>
   <h1>Небесна<br/>Сотня</h1>
   <p className="lead">Герої не вмирають. Вони живуть у нашій пам’яті</p>
   <p className="date">20 лютого</p>
   <Link className="btn" to="/history">Дізнатися історію</Link> <Link className="btn ghost" to="/heroes">Вшанувати пам’ять</Link>
  </motion.div>
 </section>
 <Reveal className="wrap page cols">
  <h2>День пам’яті</h2>
  <div><p>Щороку 20 лютого Україна вшановує учасників Революції Гідності, які віддали життя за свободу та людську гідність. День Героїв Небесної Сотні встановлено указом Президента від 11 лютого 2015 року.</p>
  <p>Пам’ятати означає знати імена, берегти свідчення та передавати їх далі.</p>
  <Link to="/timeline">Перейти до хронології подій</Link></div>
 </Reveal></>}