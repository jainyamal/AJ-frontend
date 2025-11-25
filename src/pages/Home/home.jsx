import Navbar from '../../components/Navbar';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import banner from '../../assets/banner1.jpg';
import BannerSlider from '../../components/Banner';
import { useNavigate } from 'react-router-dom';
import CategoryNavbar from '../../components/NavbarCategory';
import Slider from '../../components/Banner/silider';
import './home.css';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const onDetailAction = productID => {
    console.log(productID);
    navigate(`/product/${productID}`);
  };

  return (
    <>
      <div className="home-products">
        <Navbar />
        <CategoryNavbar></CategoryNavbar>
        <div className="home-product-banner">
          <BannerSlider></BannerSlider>
        </div>
        <Slider />
      </div>
    </>
  );
};

export default Home;
