import React, { useEffect, useRef } from 'react'
import banner from '../assets/ojol.png'
import ojol from '../assets/delivery-man.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger)

const Banner = () => {
    const containerRef = useRef(null)
    const imageRef = useRef(null)
    const textRef = useRef(null)
    const text1 = "Di Balik Jaket Hijau:"
    const text2 = "Cerita dari Jalanan Digital"
    const words1 = text1.split(" ")
    const words2 = text2.split(" ")

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=150%", // Scroll distance to complete animation
                scrub: 1,
                pin: true,
            }
        })

        // Simultaneous animation using the same timeline
        // 1. Image moves left to right
        tl.fromTo(imageRef.current, {
            x: "-100vw",
            opacity: 1
        }, {
            x: "100vw", 
            duration: 3, 
            ease: "none"
        })
        
        // 2. Text appears WORD by WORD (staggered)
        // Starts at the beginning of the timeline ("<")
        .from(".banner-word", {
             y: 50,
             opacity: 0,
             stagger: 0.1, // Stagger each word
             duration: 2,
             ease: "power2.out"
        }, "<")
        
    }, { scope: containerRef })

  return (
    <div ref={containerRef} className={`w-full h-[100vh] bg-cover flex justify-center items-center relative overflow-hidden`} style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${banner})`}}>
        <img ref={imageRef} src={ojol} alt="" className='banner-img w-[100px] absolute z-40 top-50% -translate-y-1/2
            md:w-[200px]
            lg:w-[300px]
        ' />
        <div ref={textRef} className='flex flex-col items-center justify-center z-30'>
             <h1 className='bbh-hegarty-regular text-outline text-xl font-extrabold text-white relative z-20 text-center leading-tight mb-2
                md:text-5xl
                lg:text-7xl
             '>
                {words1.map((word, index) => (
                    <span key={`l1-${index}`} className='banner-word inline-block mr-4'>{word}</span>
                ))}
            </h1>
            <h1 className='bbh-hegarty-regular text-outline text-xl font-extrabold text-white relative z-20 text-center leading-tight mb-2
                md:text-5xl
                lg:text-7xl
            '>
                {words2.map((word, index) => (
                    <span key={`l2-${index}`} className='banner-word inline-block mr-4'>{word}</span>
                ))}
            </h1>
        </div>
    </div>
  )
}

export default Banner   