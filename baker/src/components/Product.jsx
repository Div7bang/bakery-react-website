// import { LuIndianRupee } from "react-icons/lu";
// import { FaCartArrowDown, FaSquareMinus, FaSquarePlus } from "react-icons/fa6";

// function Product({ product, cartItems, addToCart, removeFromCart }) {
// return (
//     <div className="col-lg-3">
//     <div className="card h-100 shadow-sm">
//         <img src={product.image} className="card-img-top" alt={product.name} />

//         <div className="card-body text-center">
//         <h6 className="fw-bold">{product.name}</h6>
//         <p className="text-muted">{product.category}</p>
//         <p className="text-danger fw-bold">
//             <LuIndianRupee /> {product.price}
//         </p>

//         {!cartItems[product._id] ? (
//             <FaCartArrowDown
//             className="add-to-cart"
//             onClick={() => addToCart(product._id)}
//             />
//     ) : (
//             <div className="d-flex justify-content-center align-items-center gap-2">
//             <FaSquareMinus
//                 onClick={() => removeFromCart(product._id)}
//             />
//             <span>{cartItems[product._id]}</span>
//             <FaSquarePlus
//                 onClick={() => addToCart(product._id)}
//             />
//             </div>
//         )}
//         </div>
//     </div>
//     </div>
// );
// }

// export default Product;

import { LuIndianRupee } from "react-icons/lu";
import { FaCartArrowDown, FaSquareMinus, FaSquarePlus } from "react-icons/fa6";

function Product({ product, cartItems, addToCart, removeFromCart }) {
  return (
    <div className="col-lg-3" key={product._id}>
      <div className="card">
        <img src={product.image} className="card-img-top" alt={product.name} />
        <div className="card-body text-center">
          <p className="card-text text-success fw-bold">
            {product.name}
          </p>

          <p className="card-text text-danger">
            {product.category}
          </p>

          <p className="card-text text-success">
            <LuIndianRupee /> {product.price}
          </p>

          {!cartItems[product._id] ? (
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
              <span className="cart-counter mx-2">
                {cartItems[product._id]}
              </span>
              <FaSquarePlus
                className="cart-icon-plus"
                onClick={() => addToCart(product._id)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;