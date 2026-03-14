import Banner from "../components/Banner"
import Footer from "../components/Footer"
import OurTeam from "../components/OurTeam"
import React from "react";

function About(){
    return(
        <div>
            <Banner/>
            <div className="container mt-5 text-center">
        <h2>About Euphoria Bakery</h2>
        <p>
            Euphoria Bakery has been serving delicious baked goods with love and
            passion. We believe in quality ingredients and unforgettable taste.
        </p>
        </div>
        <div className="container mt-5">

            {/* Heading */}
            <div className="text-center mb-4">
                <h2 className="text-success">About Us</h2>
                <p className="text-muted">
                    Delivering quality products with trust and excellence.
                </p>
            </div>

            {/* Company Description */}
            <div className="row align-items-center">
                <div className="col-md-6">
                    <img 
                        src="https://images.unsplash.com/photo-1556740749-887f6717d7e4"
                        className="img-fluid rounded"
                        alt="about"
                    />
                </div>

                <div className="col-md-6">
                    <h4 className="text-success">Who We Are</h4>
                    <p>
                        We are a fast-growing e-commerce platform committed to providing
                        high-quality products at affordable prices. Our mission is to
                        ensure customer satisfaction through seamless shopping experience.
                    </p>

                    <h4 className="text-success">Our Mission</h4>
                    <p>
                        To provide reliable service, quality assurance, and quick delivery
                        while building long-term trust with our customers.
                    </p>

                    <h4 className="text-success">Why Choose Us?</h4>
                    <ul>
                        <li>✔ Quality Products</li>
                        <li>✔ Secure Payments</li>
                        <li>✔ Fast Delivery</li>
                        <li>✔ 24/7 Customer Support</li>
                    </ul>
                </div>
            </div>

        </div>
            <OurTeam/>
            <Footer/>
        </div>
    )

}
export default About