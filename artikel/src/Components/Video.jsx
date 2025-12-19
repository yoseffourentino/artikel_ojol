import React from 'react'

const Video = () => {
  return (
    <div className='w-full h-[40vh] bg-cover flex justify-center items-center bg-neutral-800
    lg:h-[80vh]
    '>
        <iframe  
        src="https://www.youtube-nocookie.com/embed/K33KNIbevwk?si=A-GDNCaC4pPlz9Pf" 
        title="YouTube video player" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen
        className='w-[350px] md:w-[600px] lg:w-[900px] aspect-video'></iframe>

    </div>
  )
}

export default Video