import React, { useState, useEffect } from 'react';
import './cart.css';
import Navbar from '../../components/Navbar';
import CategoryNavbar from '../../components/NavbarCategory';
import axios from '../../utils/axios';
import { useSelector } from 'react-redux';

const CartPage = () => {
  const count = useSelector(state => {
    return { count: state.counter.count, text: state.data.text };
  });
  console.log(count);
  const userId = localStorage.getItem('userId');
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState();
  const [orderData, setOrderData] = useState([]);
  const onGetCart = async userId => {
    const response = await axios.get(`cart/${userId}`);
    setCartItems(response.data);
  };

  const updateQuantity = (id, delta) => {
    console.log(id);
    setCartItems(prevItems =>
      prevItems.map(item =>
        item._id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = id => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.productId?.price * item.quantity,
    0
  );
  //
  useEffect(() => {
    onGetCart(userId);
    setTotal(totalAmount);
  }, [userId]);
  const onPlaceOrder = async e => {
    console.log('order');
    setOrderData([{ total: totalAmount, userId: userId }]);
    const response = await axios.post(`order/`, orderData);
    const result = await axios.delete(`cart/${userId}`);
    console.log(response.data);
    //setCartItems(response.data);
    // const formData = new FormData();
  };

  return (
    <>
      <Navbar></Navbar>
      <CategoryNavbar></CategoryNavbar>
      <div className="cartpage">
        <div className="cart-container">
          <h1>My Cart {state.count}</h1>
          <h2>{state.text}</h2>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <img src={item.productId?.image}></img>
                <span>{item.productId?.title}</span>
                <span>₹ {item.productId?.price}</span>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item._id, -1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, 1)}>+</button>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total: ₹{totalAmount}</p>
            {/* <button className="checkout-btn">Proceed to Checkout</button> */}
          </div>
        </div>
        <div className="checkout-container">
          <h1>Checkout</h1>

          <div className="section">
            <h2>Billing Details</h2>
            <label for="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              required
            ></input>

            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="example@email.com"
              required
            ></input>

            <label for="address">Address</label>
            <input
              type="text"
              id="address"
              placeholder="123 Main Street"
              required
            ></input>

            <label for="city">City</label>
            <input type="text" id="city" placeholder="City" required></input>

            <label for="zip">ZIP Code</label>
            <input type="text" id="zip" placeholder="123456" required></input>
          </div>

          <div className="section">
            <h2>Payment Details</h2>
            <label for="card-name">Cardholder Name</label>
            <input
              type="text"
              id="card-name"
              placeholder="John Doe"
              required
            ></input>

            <label for="card-number">Card Number</label>
            <input
              type="text"
              id="card-number"
              placeholder="1111-2222-3333-4444"
              required
            ></input>

            <label for="expiry">Expiry Date</label>
            <input type="month" id="expiry" required></input>

            <label for="cvv">CVV</label>
            <input type="text" id="cvv" placeholder="123" required></input>
          </div>

          <div className="section">
            <h2>Order Summary</h2>

            <p>
              <strong>Total: ₹{totalAmount}</strong>
            </p>
          </div>

          <button
            type="button"
            className="btn"
            onClick={e => {
              onPlaceOrder(e);
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
};

export default CartPage;
