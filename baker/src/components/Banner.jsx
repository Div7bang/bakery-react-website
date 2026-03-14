import { NavLink } from "react-router-dom"

function Banner(){
    return(
        <div className="banner">
            <div className="banner-txt">
                <h1>Euphoria Bakery</h1>
                <p>"A bakery where happy memories are made deliciously"</p>
                <div>
                    <NavLink to="#"
                    className="btn-order"
                    onClick={(e) => {
                    e.preventDefault(); 
                    document.getElementById("products").scrollIntoView({
                    behavior: "smooth"
                    });
                    }}
                    >Order Now</NavLink>
                </div>
            </div>
            
        </div>
    )

}
export default Banner
  