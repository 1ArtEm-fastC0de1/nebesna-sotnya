import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import {MotionConfig} from 'framer-motion'
import App from './App'
import './styles/variables.css'
import './styles/global.css'
createRoot(document.getElementById('root')).render(<HashRouter><MotionConfig reducedMotion="user"><App/></MotionConfig></HashRouter>)
