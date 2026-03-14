// import { useContext } from "react"
// import { StoreContext } from "../Context/StoreContext"
// import {LuIndianRupee} from "react-icons/lu"
// import { FaCartArrowDown  } from "react-icons/fa6";
// import { FaSquareMinus } from "react-icons/fa6";
// import { FaSquarePlus } from "react-icons/fa6";

// function ProductsList(){
//     const {product_list,cartItems,addToCart,removeFromCart}= useContext(StoreContext)
//     console.log(product_list);
    
//     return(
//         <div className="container mt-5">
//             <div className="row g-3">
//                 {
//                     product_list.map((product)=>{
//                         return(
//                             <div className="col-lg-3" key={product._id}> 
//                             <div className="card">
//                                 <img src={product.image} className="card-img-top" alt="..."/>
//                                 <div className="card-body">
//                                     <p className="card-text text-success">
//                                         {product.name}
//                                     </p>
//                                     <p className="card-text text-danger">
//                                         {product.category}
//                                     </p>
//                                     <p className="card-text text-success"><LuIndianRupee/>:{product.price}</p>
//                                 </div>
//                             </div>
//                             <div>
//                                 <p>Add to Cart</p>
//                             </div>
                        
//                             <div>
//                                 {
//                                     !cartItems[product._id] ? (
//                                 <FaCartArrowDown className="add-to-cart" onClick={() => addToCart(product._id)} />
//                                     ) : (
//                                     <div>
//                                         <FaSquareMinus className="cart-icon-minus" onClick={() => removeFromCart(product._id)} />
//                                         <span className="cart-counter">{cartItems[product._id]}</span>
//                                         <FaSquarePlus className="cart-icon-plus" onClick={() => addToCart(product._id)} />
//                                     </div>
//                                     )
//                                 }
                                
//                             </div>

                            

//                             </div>
//                         )
//                     }
//                 )
//                 }

//             </div>

//         </div>
//     )
// }
// export default ProductsList


import { useContext } from "react"
import { StoreContext } from "../Context/StoreContext"
import { LuIndianRupee } from "react-icons/lu"
import { FaCartArrowDown } from "react-icons/fa6";
import { FaSquareMinus } from "react-icons/fa6";
import { FaSquarePlus } from "react-icons/fa6";

function ProductsList() {

    const { product_list, cartItems, addToCart, removeFromCart, searchQuery } = useContext(StoreContext)

    //  Filter Products Based on Search
    const filteredProducts = product_list.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        // <div className="container mt-5">
        <div className="container mt-5" id="products">
            <div className="row g-3">

                {
                    filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => {
                            return (
                                <div className="col-lg-3" key={product._id}>
                                    <div className="card">
                                        <img src={product.image} className="card-img-top" alt="..." />
                                        <div className="card-body">
                                            <p className="card-text text-success">
                                                {product.name}
                                            </p>
                                            <p className="card-text text-danger">
                                                {product.category}
                                            </p>
                                            <p className="card-text text-success">
                                                <LuIndianRupee />:{product.price}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <p>Add to Cart</p>
                                    </div>

                                    <div>
                                        {
                                            !cartItems[product._id] ? (
                                                <FaCartArrowDown
                                                    className="add-to-cart"
                                                    onClick={() => addToCart(product._id)}
                                                />
                                            ) : (
                                                <div>
                                                    <FaSquareMinus
                                                        className="cart-icon-minus"
                                                        onClick={() => removeFromCart(product._id)}
                                                    />
                                                    <span className="cart-counter">
                                                        {cartItems[product._id]}
                                                    </span>
                                                    <FaSquarePlus
                                                        className="cart-icon-plus"
                                                        onClick={() => addToCart(product._id)}
                                                    />
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                            )
                        })

                    ) : (
                        <div className="text-center mt-5">
                            <h4>No products found 😔</h4>
                        </div>
                    )
                }

            </div>
        </div>
    )
}

export default ProductsList