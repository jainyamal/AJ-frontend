import logo from '../../assets/logo-golden.png';
import { useNavigate } from 'react-router-dom';
import { SearchCheck } from 'lucide-react';
import { X } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';
import Dropdown from '../Menu';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './navbar.css';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import { ToastContainer, toast } from 'react-toastify';
import IconBar from '../Menu/menu';
import { Menu } from 'lucide-react';

const Navbar = () => {
  const userId = localStorage.getItem('userId');
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  const onGetCartCount = async userId => {
    try {
      if (userId) {
        const response = await axios.get(`cart/${userId}`);
        const datas = response.data;
        let totalQuantity = 0;

        datas.forEach(item => {
          totalQuantity += item.quantity;
        });
        setCount(totalQuantity);
      }
    } catch (e) {
      toast(e.message);
    }
  };
  const onCartpage = () => {
    navigate('/cart');
  };
  useEffect(() => {
    if (userId) {
      onGetCartCount(userId);
    }
  }, [userId]);
  return (
    <>
      <div className="navbar">
        <div className="first">
          <IconBar className="icon-bar"></IconBar>
          <img src={logo} className="logo"></img>
        </div>

        <div className="menus">
          <p>
            <Link to="/">Home</Link>
          </p>
          <p>
            <Link to="/products">Products</Link>
          </p>
          <p>
            <Link to="/about">About</Link>
          </p>
        </div>
        <div className="search-container">
          <input type="text" />
          <SearchCheck className="fa-solid fa-magnifying-glass" />
          <span className="search-text">Search</span>
          <span className="k">
            <X />
          </span>
        </div>
        <div className="profile">
          <CircleUserRound></CircleUserRound>
          <Dropdown></Dropdown>
          <div className="nav-cart" onClick={onCartpage}>
            <ShoppingCart className="shopping-cart"></ShoppingCart>
            <span className="cart-count">{count}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
