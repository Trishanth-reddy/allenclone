import React from 'react'
import EmblaCarousel from '../embala/EmblaCarousel'
function Tresnding() {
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
    }
  ]
  const SLIDES2 = [
    {
      title: "ALLEN ONLINE",
      subtitle: "Learn from the best, succeed everywhere.",
      bg: "bg-[#1976D2]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Your journey to success starts here.",
      bg: "bg-[#1565C0]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Empowering students for a brighter future.",
      bg: "bg-[#0D47A1]",
    },
        {
      title: "ALLEN ONLINE",
      subtitle: "Learn from the best, succeed everywhere.",
      bg: "bg-[#1976D2]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Your journey to success starts here.",
      bg: "bg-[#1565C0]",
    },
    {
      title: "ALLEN ONLINE",
      subtitle: "Empowering students for a brighter future.",
      bg: "bg-[#0D47A1]",
    }

  ]
  return (
          <div className="bg-gradient-to-b from-blue-50 to-blue-100 py-8">
  {/* First Carousel */}
  <div className="mb-12">
    <EmblaCarousel SLIDES={SLIDES}/>
  </div>
  
  {/* Stats Section - "Proven Results in 2024" */}
  <div className="max-w-6xl mx-auto px-4 mb-16">
    <div className="bg-white rounded-3xl shadow-xl p-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-50 to-transparent rounded-l-3xl"></div>
      
      <div className="relative z-10 flex items-center justify-between">
        {/* Left side - Proven Results */}
        <div className="flex items-center">
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 mr-12 shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 mb-1">Proven Results</h3>
            <p className="text-lg text-gray-600">in 2024</p>
          </div>
          
          {/* Stats */}
          <div className="flex gap-16">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-3">450+</div>
              <p className="text-gray-600 text-base font-medium">Got into Govt. Medical Colleges</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-3">600+</div>
              <p className="text-gray-600 text-base font-medium">Got into top IITs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* What's Trending Section */}
  <div className="max-w-6xl mx-auto px-4">
    <h1 className="text-4xl font-bold text-gray-800 text-center mb-3">What's Trending</h1>
    <EmblaCarousel SLIDES={SLIDES2}/>
  </div>
</div>

  )
}

export default Tresnding
