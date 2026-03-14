
import { Routes,Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import Banner from "./components/Banner"
import OurFeatures from "./components/OurFeatures"
import CallUs from "./components/CallUs"
import Cart from "./pages/Cart"
import Order from "./pages/Order"
import Footer from "./components/Footer"




function App(){
  return(
    <div>
      <Navbar/>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/about'element={<About/>}/>
        <Route path='/service'element={<Services/>}/>
        <Route path='/contact'element={<Contact/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<Order/>}/>
        <Route path='/footer' element={<Footer/>}/>
       
      </Routes>
      {/* <OurFeatures/>
      <CallUs/> */}
      
    </div>
    
  )
}
export default App