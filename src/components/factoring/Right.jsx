import React from 'react'

function Right() {
      const courses = [
    {
      title: "NEET Courses",
      subtitle: "View Courses",
      bg: "bg-blue-50",
      icon: "🩺" // You can replace with actual icons/images
    },
    {
      title: "JEE Courses", 
      subtitle: "View Courses",
      bg: "bg-blue-50",
      icon: "⚙️"
    },
    {
      title: "Courses for class 6-10",
      subtitle: "View Courses", 
      bg: "bg-blue-50",
      icon: "🚀"
    }
  ]

  return (
         <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl max-w-6xl mx-auto mb-4 font-bold">
          Pick the right course for you
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div 
              key={index}
              className={`${course.bg} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between min-h-[280px] relative overflow-hidden group cursor-pointer`}
            >
              {/* Background decorative elements */}
              <div className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-30 transition-opacity">
                {course.icon}
              </div>
              
              {/* Main content */}
              <div className="flex flex-col flex-grow">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                  {course.title}
                </h2>
                
                {/* Spacer to push bottom content down */}
                <div className="flex-grow"></div>
                
                {/* Bottom section */}
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                    <span className="font-semibold text-lg">{course.subtitle}</span>
                    <svg 
                      className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  
                  {/* Decorative illustration placeholder */}
                  <div className="w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center opacity-60">
                    <span className="text-2xl">{course.icon}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
  )
}

export default Right
