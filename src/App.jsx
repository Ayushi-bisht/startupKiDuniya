import Footer from "./components/footer/Footer"
import Home from "./components/Home"
import Info from "./components/navbar/Info"
import Navbar from "./components/navbar/Navbar"
import './index.css'

export default function AppN() {
  return (
    <main>
      <Info/>
     <Navbar/>
     <Home />
     <Footer/>
      {/* <TeamMember /> */}
    </main>
  )
}
