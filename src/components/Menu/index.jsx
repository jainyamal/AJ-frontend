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
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <p
        onClick={toggleDropdown}
        style={{ padding: '10px', cursor: 'pointer' }}
      >
        Welcome <br></br> {localStorage.getItem('name')}
      </p>
      {isOpen && (
        <ul
          style={{
            width: '170px',
            borderRadius: '10px',
            position: 'absolute',
            top: '100%',
            left: '-62px',
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            listStyle: 'none',
            padding: '10px',
            margin: 0,
          }}
        >
          {localStorage.getItem('token') ? (
            ''
          ) : (
            <>
              <li className="li-menu">
                <h3>Welcome</h3>{' '}
                <button onClick={onGoAccount} className="card-account">
                  LOGIN/SIGN UP
                </button>
              </li>
              <li className="li-menu">
                <hr></hr>
              </li>
            </>
          )}

          <li className="li-menu">
            {/* <User color="blue" /> */}
            <Link to="/profile">Your Account</Link>
          </li>
          {/* <li className="li-menu">
            <ArrowRightLeft color="blue" />
            Your Order
          </li> */}
          <li className="li-menu">
            {/* <ShoppingBasket color="blue" /> */}
            <Link to="/cart">My Cart</Link>
          </li>
          <li className="li-menu">
            {/* <BadgePlus color="blue" /> */}
            <Link to="/product">Product for Seller</Link>
          </li>
          <li className="li-menu">
            {/* <Notebook color="blue" /> */}
            <Link to="/my-products">My Products</Link>
          </li>
          {localStorage.getItem('token') ? (
            <li className="li-menu" onClick={onLogout}>
              Logout
            </li>
          ) : (
            ''
          )}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
