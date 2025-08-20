import React from 'react'
import EmblaCarousel from '../embala/EmblaCarousel'
function FirstCarousel() {
  const SLIDES = [
    {
      title: "ALLEN ONLINE",
      subtitle: "Making India proud on a global stage!",
      bg: "bg-[#5B4FE9]",
      // Add image or avatar as needed
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Achieve your dreams with expert guidance.",
      bg: "bg-[#1E88E5]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Learn from the best, succeed everywhere.",
      bg: "bg-[#1976D2]",
    }
    
  ]
    return (
      <div className="bg-blue-100">
          <EmblaCarousel SLIDES={SLIDES}/>
    </div>
  )
}

export default FirstCarousel
