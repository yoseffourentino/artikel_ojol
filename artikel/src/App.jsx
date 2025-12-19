import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './Page/Home'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

function App() {

  useEffect(() => {
    const lenis = new Lenis()

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)
    
    return () => {
      // proper cleanup for lenis if needed, though usually for single instance app it persists
    }
  }, [])

  return (
    <>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
    </>
  )
}

export default App
