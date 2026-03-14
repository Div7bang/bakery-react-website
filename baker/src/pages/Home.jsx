import Banner from "../components/Banner"
import CallUs from "../components/CallUs"
import Footer from "../components/Footer"
import OurFeatures from "../components/OurFeatures"
import ProductsList from "../components/ProductList"
import { StoreContext } from "../Context/StoreContext"
function Home(){
    return(
        <div>
            <Banner />
            <div className="container mt-5">
            <OurFeatures/></div>
            <CallUs/>
            <ProductsList/>
            <Footer/>
            <StoreContext/>
        </div>
    )

}
export default Home