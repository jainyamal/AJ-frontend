import React, { useState } from 'react';
import './menu.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  User,
  ShoppingBasket,
  LogOut,
  BadgePlus,
  ArrowRightLeft,
  Notebook,
  Menu,
} from 'lucide-react';

function Dropdown() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const onGoAccount = () => {
    navigate('/login');
  };

  const onLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('userId');
    navigate('/login');
  };
  return (
    <div className="icon-bar" style={{ position: 'relative' }}>
      <p
        onClick={toggleDropdown}
        style={{ padding: '10px', cursor: 'pointer' }}
      >
        <Menu />
      </p>
      {isOpen && (
        <ul
          style={{
            width: '170px',
            borderRadius: '10px',
            position: 'absolute',
            top: '100%',
            left: '20px',
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            listStyle: 'none',
            padding: '10px',
            margin: 0,
          }}
        >
          <li className="li-menu">
            <Link to="/">Home</Link>
          </li>
          <li className="li-menu">
            <Link to="/products">Products</Link>
          </li>
          <li className="li-menu">
            <Link to="/about">About Us</Link>
          </li>
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
