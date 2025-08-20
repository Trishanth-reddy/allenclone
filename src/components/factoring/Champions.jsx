import React from 'react'
import EmblaCarousel from '../embala/EmblaCarousel'
function Champions() {
      const SLIDES = [
    {
      title: "ALLEN ONLINE",
      subtitle: "Making India proud on a global stage!",
      bg: "bg-[#5B4FE9]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Achieve your dreams with expert guidance.",
      bg: "bg-[#1E88E5]",
    }
  ]
  return (
<div className="py-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mt-10 ">Meet Our 2024 Champions</h1>
        <EmblaCarousel SLIDES={SLIDES}/>
        <div className="max-w-6xl mx-auto px-4 mb-16 flex" >
          <div className="align-self-center justify-self-center">
          <h1 className="text-7xl font-bold text-gray-800 mb-1 " >🎥</h1>
          <h4 className="text-5xl font-bold text-gray-800 mb-1" >Success <br /> Stories</h4>
          <h5>Students who ispire us!!</h5>
          </div>
         
          <div className="flex flex-wrap overflow-x-auto">
            <iframe 
              className="w-40 h-60 rounded-lg shadow-lg ml-3"
              src="https://www.youtube.com/embed/your-video-id" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
             <iframe 
              className="w-40 h-60 rounded-lg shadow-lg ml-3"
              src="https://www.youtube.com/embed/your-video-id" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
             <iframe 
              className="w-40 h-60 rounded-lg shadow-lg ml-3"
              src="https://www.youtube.com/embed/your-video-id" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
             <iframe 
              className="w-40 h-60 rounded-lg shadow-lg ml-3"
              src="https://www.youtube.com/embed/your-video-id" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
             <iframe 
              className="w-40 h-60 rounded-lg shadow-lg ml-3"
              src="https://www.youtube.com/embed/your-video-id" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
            
          </div>
        </div>
      </div>

  )
}

export default Champions
