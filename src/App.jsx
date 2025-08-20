import Header from "./components/factoring/header"
import Lineheader from "./components/factoring/Lineheader"
import FirstCarousel from "./components/factoring/FirstCarousel"
import Right from "./components/factoring/Right"
import EmblaCarousel from "./components/embala/EmblaCarousel"
import Tresnding from "./components/factoring/Trending"
import Champions from "./components/factoring/Champions"
import AppAdvantage from "./components/factoring/AppAdvantage"

export default function App() {


  return (
    <>
      <Header/>
      <Lineheader/>
      <FirstCarousel/>
      <Right/>
      <Tresnding/>
      <Champions/>
      <AppAdvantage/>
      <div>
        <h1 className="text-3xl max-w-6xl mx-auto mb-4 font-bold">Testimonials From Our Students</h1>
        <div className="bg-blue-100 h-50 w-100 ml-10 rounded-2xl">
          <p className="m-5">I chose ALLEN Online Courses because I wanted to balance my NEET prep with my school schedule. The course structure, from daily homework to post-class handouts, was well-organized.</p>
          <div className="flex justify-between">
            <img src="" alt="" />
            <div className="">
              <h4>Sarth Patel</h4>
              <h5>neet-ug2024score</h5>
            </div>
          </div>
        </div>
      </div>
          </>
  )
}
