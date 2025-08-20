export default function Header(){
    return(
        <div className="flex items-center justify-between">
      <div className="flex items-center jusify-between">
           <img className="size-30" src="data:image/png;base64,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" alt="" />
      <ul className="flex m-2 text-l">
        <li className="p-2 text-xl font-small m-2">Courses</li>
        <li className="p-2 text-xl font-small m-2">Test Series</li>
        <li className="p-2 text-xl font-small m-2">Classroom</li>
        <li className="p-2 text-xl font-small m-2">Results </li>
        {/* <li className="text-red-900 bg-orange-400 rounded p-2">new</li> */}
        <li className="p-2 text-xl font-small m-2">Study Materials</li>
        <li className="p-2 text-xl font-small m-2">Scholarships</li>
        <li className="p-2 text-xl font-small m-2">ALLEN E-Store</li>
        <li className="p-2 text-xl font-small m-2">More</li>
      </ul>
      </div>
     <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="m-1 size-8 bg-blue-600 text-white rounded-full p-1">
            <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
           </svg>
           <button className="bg-white border-2 border-blue-600  circle m-1 inline-block px-5 py-2 text-sm font-medium  rounded-full">Login</button>
    </div>
      
    </div>
    )
}