import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

// --- Dot Button Hook and Component ---
const useDotButton = (emblaApi) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState([])

  const onDotButtonClick = useCallback(
    (index) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const onInit = useCallback((emblaApi) => {
    setScrollSnaps(emblaApi.scrollSnapList())
  }, [])

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onInit(emblaApi)
    onSelect(emblaApi)
    emblaApi.on('reInit', onInit).on('reInit', onSelect).on('select', onSelect)
    return () => {
      if (emblaApi) {
        emblaApi.off('reInit', onInit)
        emblaApi.off('reInit', onSelect)
        emblaApi.off('select', onSelect)
      }
    }
  }, [emblaApi, onInit, onSelect])

  return {
    selectedIndex,
    scrollSnaps,
    onDotButtonClick
  }
}

const DotButton = (props) => {
  const { children, ...restProps } = props
  return (
    <button type="button" {...restProps}>
      {children}
    </button>
  )
}

// --- Main Embla Carousel Component ---
export default function EmblaCarousel({ SLIDES = [] }) { // Destructure SLIDES from props
  const [emblaRef, emblaApi] = useEmblaCarousel()
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi)

  return (
    <section className="embla w-full max-w-6xl mx-auto p-10">
      <div className="embla__viewport overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {SLIDES.map((slide, index) => (
            <div
              className="embla__slide flex-[0_0_100%] p-4"
              key={index}
            >
              <div className={`flex items-center h-48 md:h-56 lg:h-64 w-full px-8 ${slide.bg} rounded-xl shadow-lg`}>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-white text-lg font-semibold mb-2">{slide.title}</div>
                  <div className="text-white text-2xl md:text-3xl font-bold">{slide.subtitle}</div>
                </div>
                <div className="hidden md:block flex-1">
                  {/* <img src="..." alt="" className="h-32 w-32 object-cover rounded-lg" /> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Centered Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => onDotButtonClick(index)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              index === selectedIndex ? "bg-black w-4" : "bg-gray-400 w-2"
            }`}
            style={{ outline: "none", border: "none" }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
