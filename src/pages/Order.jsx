import React from "react";
import "./Order.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Order = () => {
  const navigate = useNavigate();

  const price = 500;
  const qty = 1;
  const gstAmount = (price * 18) / 100;
  const discountAmount = (price * 10) / 100;
  const totalAmount = price + gstAmount - discountAmount;

  const handlePlaceOrder = () => {
    toast.success("Order Placed Successfully! 🎉", {
      position: "top-center",
      autoClose: 2000, // 2 sec la close
    });

    // After toast close → homepage redirect
    setTimeout(() => {
      navigate("/home"); // change if route different
    }, 2000);
  };

  return (
    <div className="order-container">
      <div className="order-box">
        <h2>Order Summary</h2>

        <div className="order-row"><span>Product:</span><span>Tokyo Mist Jacket</span></div>
        <div className="order-row"><span>Price:</span><span>₹{price}</span></div>
        <div className="order-row"><span>Quantity:</span><span>{qty}</span></div>
        <div className="order-row"><span>GST (18%):</span><span>₹{gstAmount}</span></div>
        <div className="order-row"><span>Discount (10%):</span><span>- ₹{discountAmount}</span></div>

        <hr />

        <div className="order-total">
          <span>Total Amount:</span>
          <span>₹{totalAmount}</span>
        </div>

        <button className="order-btn" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Order;
