
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

// راه‌اندازی AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out-cubic',
  once: true,
  offset: 100,
  delay: 100
})

createRoot(document.getElementById('root')!).render(
  <App />,
)

