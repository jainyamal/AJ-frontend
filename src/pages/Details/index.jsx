import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../../utils/axios';
import Navbar from '../../components/Navbar';
import CategoryNavbar from '../../components/NavbarCategory';
import { ToastContainer, toast } from 'react-toastify';
import './details.css';
import { Eye } from 'lucide-react';
import ProductCard from '../../components/Products';

const ProductDetail = () => {
  const { id } = useParams();
  const [details, setDetails] = useState([]);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  //console.log(id);

  const onAddToCart = async (e, productId) => {
    try {
      e.preventDefault();
      const userId = localStorage.getItem('userId');
      setCart({ userId: userId, productId: productId, quantity: 1 });
      const response = await axios.post('cart/', cart);
      console.log(response);
      toast('Cart added succesfully...!');
    } catch (e) {
      toast(e.message);
    }
  };

  const fetchProduct = async () => {
    const response = await axios.get(`product/${id}`);
    const data = response.data;
    setDetails(data);

    if (data != '') {
      const catId = data.category._id;
      const response = await axios.get(`product-category/${catId}`);
      const result = response.data;
      setProducts(result);
    }
    //console.log(data.category._id);
  };
  useEffect(() => {
    fetchProduct();
  }, []);
  //   const products = [
  //     { id: 1, name: 'Product 1', price: 500, image: 'image1.jpg' },
  //     { id: 2, name: 'Product 2', price: 1000, image: 'image2.jpg' },
  //   ];
  //console.log(details);
  return (
    <>
      <Navbar></Navbar>
      <CategoryNavbar></CategoryNavbar>

      <div className="container">
        <div className="left-column">
          <img data-image="black" src={details.image} alt=""></img>
          <img data-image="blue" src={details.image} alt=""></img>
          <img
            data-image="red"
            className="active"
            src={details.image}
            alt=""
          ></img>
        </div>

        <div className="right-column">
          <div className="product-description">
            <span>{details.category?.name || ''}</span>
            <h1>{details.title}</h1>
            <p>{details.description}</p>
          </div>

          {/* <div className="product-configuration">
            <div className="product-color">
              <span>Color</span>

              <div className="color-choose">
                <div>
                  <input
                    data-image="red"
                    type="radio"
                    id="red"
                    name="color"
                    value="red"
                    checked
                  ></input>
                  <label for="red">
                    <span></span>
                  </label>
                </div>
                <div>
                  <input
                    data-image="blue"
                    type="radio"
                    id="blue"
                    name="color"
                    value="blue"
                  ></input>
                  <label for="blue">
                    <span></span>
                  </label>
                </div>
                <div>
                  <input
                    data-image="black"
                    type="radio"
                    id="black"
                    name="color"
                    value="black"
                  ></input>
                  <label for="black">
                    <span></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="cable-config">
              <span>Cable configuration</span>

              <div className="cable-choose">
                <button>Straight</button>
                <button>Coiled</button>
                <button>Long-coiled</button>
              </div>

              <a href="#">How to configurate your headphones</a>
            </div>
          </div> */}

          <div className="product-price">
            <span> {details.price} ₹</span>
            <button
              onClick={e => {
                onAddToCart(e, details._id);
              }}
              className="cart-btn"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
      <ToastContainer />
      <div className="similar-products">
        <h4>Similar products</h4>
        <ProductCard products={products} />;
      </div>
    </>
  );
};

export default ProductDetail;
