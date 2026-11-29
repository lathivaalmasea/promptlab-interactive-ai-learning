import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LearningProvider } from './state'
import './styles.css'

createRoot(document.getElementById('root')!).render(<BrowserRouter><LearningProvider><App/></LearningProvider></BrowserRouter>)