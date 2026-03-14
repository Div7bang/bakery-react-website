
// import { useContext } from "react"
// import { LuIndianRupee } from "react-icons/lu"
// import { StoreContext } from "../Context/StoreContext";

// function Order(){
//     const{getTotalCartAmount}=useContext(StoreContext)
//     return(
//         <div className="container mt-5">
//             <div className="row">
//                 <div className="col-lg-6">
//                     <p className="my-2 fw-bold">
//                         Delivery Information
//                     </p>
//                     <form>
//                         <div className="my-3">
//                             <input type="text" placeholder="First Name" className="form-control" />
//                         </div>
//                         <div className="my-3">
//                             <input type="text" placeholder="Last Name" className="form-control" />
//                         </div>
//                         <div className="my-3">
//                             <input type="text" placeholder="Email" className="form-control" />
//                         </div> 
//                         <div className="my-3">
//                             <input type="text" placeholder="City" className="form-control" />
//                         </div> 
//                             <div className="my-3">
//                             <input type="text" placeholder="State" className="form-control" />
//                         </div> 
//                             <div className="my-3">
//                             <input type="text" placeholder="Zip Code" className="form-control" />
//                         </div> 
//                             <div className="my-3">
//                             <input type="text" placeholder="Country" className="form-control" />
//                         </div> 
//                             <div className="my-3">
//                             <input type="text" placeholder="Phone" className="form-control" />
//                         </div> 
//                     </form>
//                 </div>
//                 <div className="col-lg-6">
//                     <div className="mt-5">
//                         <p>Payment:<LuIndianRupee className="text-success"/> <span className="fw-bold">{getTotalCartAmount()}</span></p>
//                     </div>
//                     <div className="mt-3">
//                     <button className="btn btn-dark">Proceed To Payment</button>
//                 </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
// export default Order

import { useContext, useState } from "react";
import { LuIndianRupee } from "react-icons/lu";
import { FaCheckCircle } from "react-icons/fa";
import { StoreContext } from "../Context/StoreContext";

function Order() {

    const { getTotalCartAmount, clearCart } = useContext(StoreContext);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        phone: ""
    });

    const [errors, setErrors] = useState({});
    const [showPaymentOptions, setShowPaymentOptions] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    // ✅ NEW PAYMENT STATES
    const [selectedPayment, setSelectedPayment] = useState("");
    const [upiId, setUpiId] = useState("");
    const [cardDetails, setCardDetails] = useState({
        number: "",
        expiry: "",
        cvv: ""
    });

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Validate Form
    const validateForm = () => {
        let newErrors = {};

        if (!/^[A-Za-z]+$/.test(formData.firstName)) {
            newErrors.firstName = "First name should contain only letters";
        }

        if (!/^[A-Za-z]+$/.test(formData.lastName)) {
            newErrors.lastName = "Last name should contain only letters";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!/^[A-Za-z\s]+$/.test(formData.city)) {
            newErrors.city = "City should contain only letters";
        }

        if (!/^[A-Za-z\s]+$/.test(formData.state)) {
            newErrors.state = "State should contain only letters";
        }

        if (!/^[0-9]{5,6}$/.test(formData.zip)) {
            newErrors.zip = "Zip code must be 5-6 digits";
        }

        if (!/^[A-Za-z\s]+$/.test(formData.country)) {
            newErrors.country = "Country should contain only letters";
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone number must be 10 digits";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Proceed to Payment
    const handleProceed = () => {
        if (validateForm()) {
            setShowPaymentOptions(true);
        }
    };

    // Complete Payment
    const completePayment = () => {

        if (!selectedPayment) {
            alert("Please select a payment method");
            return;
        }

        if (selectedPayment === "UPI" && upiId === "") {
            alert("Enter UPI ID");
            return;
        }

        if (
            selectedPayment === "Card" &&
            (cardDetails.number === "" ||
                cardDetails.expiry === "" ||
                cardDetails.cvv === "")
        ) {
            alert("Enter complete card details");
            return;
        }

        setPaymentSuccess(true);
        clearCart();

        setTimeout(() => {
            setShowPaymentOptions(false);
        }, 2000);
    };

    return (
        <div className="container mt-5">
            <div className="row">

                {/* Left Side - Delivery Info */}
                <div className="col-lg-6">
                    <p className="my-2 fw-bold">Delivery Information</p>

                    <form>
                        {Object.keys(formData).map((key) => (
                            <div className="my-3" key={key}>
                                <input
                                    type="text"
                                    name={key}
                                    value={formData[key]}
                                    onChange={handleChange}
                                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                                    className="form-control"
                                />
                                {errors[key] && (
                                    <small className="text-danger">{errors[key]}</small>
                                )}
                            </div>
                        ))}
                    </form>
                </div>

                {/* Right Side - Payment */}
                <div className="col-lg-6">

                    <div className="mt-5">
                        <p>
                            Payment:
                            <LuIndianRupee className="text-success" />
                            <span className="fw-bold">
                                {" "}{getTotalCartAmount()}
                            </span>
                        </p>
                    </div>

                    <div className="mt-3">
                        <button className="btn btn-dark" onClick={handleProceed}>
                            Proceed To Payment
                        </button>
                    </div>

                    {/* Payment Options */}
                    {showPaymentOptions && !paymentSuccess && (
                        <div className="mt-4">
                            <p className="fw-bold">Select Payment Method:</p>

                            {/* UPI */}
                            <div className="form-check mb-2">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="payment"
                                    value="UPI"
                                    onChange={(e) => setSelectedPayment(e.target.value)}
                                />
                                <label className="form-check-label">UPI</label>
                            </div>

                            {selectedPayment === "UPI" && (
                                <input
                                    type="text"
                                    placeholder="Enter UPI ID"
                                    className="form-control mb-3"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                />
                            )}

                            {/* Card */}
                            <div className="form-check mb-2">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="payment"
                                    value="Card"
                                    onChange={(e) => setSelectedPayment(e.target.value)}
                                />
                                <label className="form-check-label">
                                    Credit / Debit Card
                                </label>
                            </div>

                            {selectedPayment === "Card" && (
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        placeholder="Card Number"
                                        className="form-control mb-2"
                                        value={cardDetails.number}
                                        onChange={(e) =>
                                            setCardDetails({
                                                ...cardDetails,
                                                number: e.target.value
                                            })
                                        }
                                    />

                                    <input
                                        type="text"
                                        placeholder="Expiry (MM/YY)"
                                        className="form-control mb-2"
                                        value={cardDetails.expiry}
                                        onChange={(e) =>
                                            setCardDetails({
                                                ...cardDetails,
                                                expiry: e.target.value
                                            })
                                        }
                                    />

                                    <input
                                        type="password"
                                        placeholder="CVV"
                                        className="form-control"
                                        value={cardDetails.cvv}
                                        onChange={(e) =>
                                            setCardDetails({
                                                ...cardDetails,
                                                cvv: e.target.value
                                            })
                                        }
                                    />
                                </div>
                            )}

                            {/* COD */}
                            <div className="form-check mb-3">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="payment"
                                    value="COD"
                                    onChange={(e) => setSelectedPayment(e.target.value)}
                                />
                                <label className="form-check-label">
                                    Cash on Delivery
                                </label>
                            </div>

                            <button
                                className="btn btn-success w-100"
                                onClick={completePayment}
                            >
                                Confirm Payment
                            </button>
                        </div>
                    )}

                    {/* Success Animation */}
                    {paymentSuccess && (
                        <div className="mt-4 text-success text-center">
                            <FaCheckCircle size={60} />
                            <h4 className="mt-3">Payment Successful!</h4>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Order;