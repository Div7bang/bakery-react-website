import Footer from "../components/Footer"
import OurServices from "../components/OurSevices"
import ProductsList from "../components/ProductList"
import React from "react";
import { FaTruckFast } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import { FaHeadset } from "react-icons/fa";
import { FaTags } from "react-icons/fa";


function Service(){
    return(
        <div >
            
            <OurServices/>
            {/* <ProductsList/> */}
           <div className="container mt-5">
             <div className="text-center mb-5">
                {/* <h2 className="text-success">Our Services</h2> */}
                <p className="text-muted">
                    We provide the best services for your better experience.
                </p>
            </div>

            <div className="row g-4">

                <div className="col-md-3 text-center">
                    <div className="card p-4 shadow-sm">
                        <FaTruckFast size={40} className="text-success mb-3" />
                        <h5>Fast Delivery</h5>
                        <p>Quick and reliable delivery at your doorstep.</p>
                    </div>
                </div>

                <div className="col-md-3 text-center">
                    <div className="card p-4 shadow-sm">
                        <FaShieldAlt size={40} className="text-success mb-3" />
                        <h5>Secure Payments</h5>
                        <p>100% secure and safe online payment methods.</p>
                    </div>
                </div>

                <div className="col-md-3 text-center">
                    <div className="card p-4 shadow-sm">
                        <FaHeadset size={40} className="text-success mb-3" />
                        <h5>24/7 Support</h5>
                        <p>Customer support available anytime you need help.</p>
                    </div>
                </div>

                <div className="col-md-3 text-center">
                    <div className="card p-4 shadow-sm">
                        <FaTags size={40} className="text-success mb-3" />
                        <h5>Best Offers</h5>
                        <p>Exciting discounts and seasonal offers available.</p>
                    </div>
                </div>

            </div>
            </div>
             <Footer/>
        </div>
    )

}
export default Service