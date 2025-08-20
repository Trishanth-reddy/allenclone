import React from 'react'
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
function AppAdvantage() {
      const [activeAccordion, setActiveAccordion] = useState("item-1");

  const accordionData = [
    {
      id: "item-1",
      title: "400 Lakh+ Questions Practised",
      description: "Boost your score with practice! Pick topics & difficulty level, and let AI target your weak areas",
      image: {
        type: "practice",
        header: "Custom Practice",
        subject: "Maths",
        subjectIcon: "M",
        buttonText: "Start Practice"
      }
    },
    {
      id: "item-2", 
      title: "10 Lakh+ hours of Learning Content consumed",
      description: "Watch live or recorded lectures from ALLEN's top faculty, covering every topic and difficulty level.",
      image: {
        type: "learning",
        header: "Video Lectures",
        subject: "Physics",
        subjectIcon: "P",
        buttonText: "Watch Now"
      }
    },
    {
      id: "item-3",
      title: "10 Lakh+ Doubts Solved", 
      description: "Get instant answers with faculty help & our AI Assistant available 24/7 in any language.",
      image: {
        type: "doubts",
        header: "Ask Doubts",
        subject: "Chemistry", 
        subjectIcon: "C",
        buttonText: "Ask Now"
      }
    }
  ];

  const currentImageData = accordionData.find(item => item.id === activeAccordion)?.image;

  const renderPhoneContent = () => {
    if (!currentImageData) return null;

    switch (currentImageData.type) {
      case "practice":
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold">{currentImageData.header}</div>
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="bg-blue-100 rounded-lg p-3 mb-2">
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{currentImageData.subjectIcon}</span>
                  </div>
                  <div className="text-xs font-semibold">{currentImageData.subject}</div>
                </div>
              </div>
              <button className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm font-semibold">
                {currentImageData.buttonText}
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Physics</span>
                <span>Chemistry</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <div key={num} className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-xs">
                    {num}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "learning":
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold">{currentImageData.header}</div>
              <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="bg-red-100 rounded-lg p-3 mb-2">
                <div className="text-center">
                  <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{currentImageData.subjectIcon}</span>
                  </div>
                  <div className="text-xs font-semibold">{currentImageData.subject}</div>
                </div>
              </div>
              <button className="w-full bg-red-500 text-white py-2 rounded-lg text-sm font-semibold">
                {currentImageData.buttonText}
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs text-center mb-2">Live Lecture</div>
              <div className="grid grid-cols-3 gap-2">
                {["Ch-1", "Ch-2", "Ch-3", "Ch-4", "Ch-5", "Ch-6"].map((chapter) => (
                  <div key={chapter} className="bg-gray-100 rounded p-2 text-center text-xs">
                    {chapter}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "doubts":
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold">{currentImageData.header}</div>
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">?</span>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="bg-green-100 rounded-lg p-3 mb-2">
                <div className="text-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{currentImageData.subjectIcon}</span>
                  </div>
                  <div className="text-xs font-semibold">{currentImageData.subject}</div>
                </div>
              </div>
              <button className="w-full bg-green-500 text-white py-2 rounded-lg text-sm font-semibold">
                {currentImageData.buttonText}
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs text-center mb-2">Recent Doubts</div>
              <div className="space-y-1">
                {["Organic Chemistry", "Thermodynamics", "Atomic Structure"].map((doubt, idx) => (
                  <div key={idx} className="bg-gray-100 rounded p-2 text-xs">
                    <div className="flex justify-between">
                      <span>{doubt}</span>
                      <span className="text-green-500">✓</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };
  return (
    <div>
      {/* ALLEN App Advantage Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-16 text-center">
            ALLEN App Advantage
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Accordion */}
            <div className="space-y-4">
              <Accordion
                type="single"
                collapsible
                className="w-full space-y-4"
                value={activeAccordion}
                onValueChange={setActiveAccordion}
              >
                {accordionData.map((item) => (
                  <AccordionItem 
                    key={item.id}
                    value={item.id} 
                    className="border border-gray-200 rounded-lg px-6 py-2"
                  >
                    <AccordionTrigger className="text-xl font-bold text-gray-800 hover:no-underline">
                      {item.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 text-base leading-relaxed pt-2 pb-4">
                      <p>{item.description}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Right side - Dynamic Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Background with gradient */}
                <div className="w-96 h-80 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl relative overflow-hidden">
                  {/* Background decorative elements */}
                  <div className="absolute top-8 left-8 w-16 h-16 bg-white/10 rounded-full"></div>
                  <div className="absolute top-16 right-12 w-8 h-8 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-16 left-16 w-12 h-12 bg-white/15 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-6 h-6 bg-yellow-300 rounded-full"></div>
                  
                  {/* Phone mockup */}
                  <div className="absolute bottom-0 right-8 transform rotate-12">
                    <div className="w-48 h-80 bg-black rounded-3xl p-2 shadow-2xl">
                      <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                        {/* Dynamic Phone screen content */}
                        {renderPhoneContent()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Explore More Button */}
          <div className="text-center mt-16">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
              Explore More
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default AppAdvantage
