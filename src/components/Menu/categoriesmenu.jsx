import React, { useState, useEffect } from 'react';
import './menu.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from '../../utils/axios';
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
  const [menucategories, setMenuCategories] = useState([]);
  const navigate = useNavigate();
  const fetchCategoriesMenu = async () => {
    try {
      const response = await axios.get('categoryByLimit/');
      const data = response.data;

      setMenuCategories(data);
      //
    } catch (e) {}
  };

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdownCat = () => setIsOpen(!isOpen);
  const onGetMenuCategoryProducts = categoryId => {
    navigate(`../../category/${categoryId}`);
  };
  useEffect(() => {
    fetchCategoriesMenu();
  }, []);

  return (
    <div className="categoryMenus" style={{ position: 'relative' }}>
      <p
        onClick={toggleDropdownCat}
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
          {menucategories.map(item => {
            return (
              <>
                <li
                  key={item._id}
                  className="li-menu"
                  onClick={e => {
                    onGetMenuCategoryProducts(item._id);
                  }}
                >
                  {item.name}
                </li>
              </>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
