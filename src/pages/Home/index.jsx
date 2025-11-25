import Navbar from '../../components/Navbar';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import banner from '../../assets/banner1.jpg';
import BannerSlider from '../../components/Banner';
import { useNavigate } from 'react-router-dom';
import CategoryNavbar from '../../components/NavbarCategory';
import Slider from '../../components/Banner/silider';
import { increment, decrement } from '../../redux/counterSlice';
import { changetext } from '../../redux/textSlice';
import { useDispatch } from 'react-redux';
import './home.css';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
    const response = await axios.get('products');
    const data = response.data;
    setProducts(data);
    console.log(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  const onDetailAction = productID => {
    console.log(productID);
    navigate(`/product/${productID}`);
  };
  const onCountClick = () => {
    dispatch(increment());
  };
  const onCountDeClick = () => {
    dispatch(decrement());
  };
  const onTextChange = e => {
    dispatch(changetext(e.target.value));
  };
  return (
    <>
      <div className="home-products">
        <Navbar />
        <CategoryNavbar></CategoryNavbar>
        <input type="text" onChange={onTextChange}></input>
        <button className="count-btn" onClick={onCountClick}>
          Count
        </button>
        <button className="count-btn" onClick={onCountDeClick}>
          Countde
        </button>
        <div className="home-product-banner">
          <BannerSlider></BannerSlider>
        </div>
        <Slider />

        <div className="home-product-container">
          {products.map(item => {
            return (
              <div className="home-product-card">
                <img src={item.image}></img>
                <h1>{item.title}</h1>
                <span>Rs. {item.price}</span>
                <div className="home-cart">
                  {/* <button className="addtocart">Add to Cart</button>
                  <button className="buynow">Buy Now</button> */}
                  <button
                    className="home-view"
                    onClick={e => {
                      onDetailAction(item._id);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
