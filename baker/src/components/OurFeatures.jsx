import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaRegUser } from "react-icons/fa";
import {RiBreadLine} from "react-icons/ri";
import { SlBasket } from "react-icons/sl";

function OurFeatures(){
    return(
        <div className="row gy-5">
            <div className="col-lg-3">
                <div className="card-features">
                    <VscWorkspaceTrusted className="icon-features"/>
                    <h6>50+</h6>
                    <p>Years Experience</p>
                </div>
            </div>
            <div className="col-lg-3">
                <div className="card-features">
                    <FaRegUser className="icon-features"/>
                    <h6>30+</h6>
                    <p>Skilled Professionals</p>
                </div>
            </div>
            <div className="col-lg-3">
                <div className="card-features">
                    <RiBreadLine className="icon-features"/>
                    <h6>100+</h6>
                    <p>Total Products</p>
                </div>
            </div>
            <div className="col-lg-3">
                <div className="card-features">
                    <SlBasket className="icon-features"/>
                    <h6>1000+</h6>
                    <p>Order Everyday</p>
                </div>
            
            </div>
        </div>
        
    )
}
export default OurFeatures