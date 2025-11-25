import './catnavbar.css';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import { ToastContainer, toast } from 'react-toastify';
import CategoryMenus from '../Menu/categoriesmenu';

const CategoryNavbar = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const fetchCategories = async () => {
    try {
      const response = await axios.get('categoryByLimit/');
      const data = response.data;
      setCategories(data);
      //console.log(data);
    } catch (e) {
      toast(e.message);
    }
  };
  const onGetCategoryProducts = categoryId => {
    navigate(`../../category/${categoryId}`);
  };
  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <>
      <div className="cat-navbar">
        <div className="first">
          <h3>Categories</h3>
        </div>
        <CategoryMenus className="category-menus"></CategoryMenus>
        <div className="cat-menus">
          {categories.map(item => {
            return (
              <>
                <p
                  onClick={e => {
                    onGetCategoryProducts(item._id);
                  }}
                >
                  {item.name}
                </p>
              </>
            );
          })}
          <ToastContainer />
        </div>
      </div>
    </>
  );
};

export default CategoryNavbar;
