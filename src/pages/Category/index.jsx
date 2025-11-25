import Navbar from '../../components/Navbar';
import './category.css';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import banner from '../../assets/banner1.jpg';
import BannerSlider from '../../components/Banner';
import { useNavigate, useParams } from 'react-router-dom';
import CategoryNavbar from '../../components/NavbarCategory';
import Footer from '../../pages/Footer';
import { Eye } from 'lucide-react';

import PriceFilter from '../../components/Filter';
import { filterData } from '../../utils/filter';
import '../../components/Filter/filter.css';

const Category = () => {
  const [filteredData, setFilteredData] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [data, setData] = useState([]);
  const [price, setPrice] = useState(50);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState(''); // Filter query

  const fetchProductsByCategory = async () => {
    const response = await axios.get(`product-category/${id}`);
    const data = response.data;
    setCategoryProducts(data);
    setData(data);
  };

  useEffect(() => {
    fetchProductsByCategory();
  }, [id]);
  const handleChange = e => {
    setPrice(e.target.value);
    setFilter({ ...filter, minprice: 100, maxprice: price });
    const filtered = filterData(data, filter);
    setCategoryProducts(filtered);
  };
  const handleTitleChange = e => {
    setTitle(e.target.value);
    setFilter({ ...filter, title: title });
    const filtered = filterData(data, filter);
    setCategoryProducts(filtered);
  };
  console.log(categoryProducts);
  // const handleFilter = e => {
  //   setFilter({ title: title, minprice: minprice, maxprice: maxprice });

  //   const filtered = filterData(data, filter);
  //   console.log(filtered, '=Filtered');
  //   setCategoryProducts(filtered);
  //   //setVisibleData(filtered.slice(0, ITEMS_PER_PAGE));
  //   //setPage(1);
  //   //conssst result = filterData(filteredData, criteria);
  //   setFilteredData(filtered);
  // };
  // console.log(filteredData);
  //console.log(filter);
  const onDetailAction = productID => {
    console.log(productID);
    navigate(`/product/${productID}`);
  };
  return (
    <>
      <div className="category-products">
        <Navbar />
        <CategoryNavbar></CategoryNavbar>
        <div className="category-container">
          <div className="slider-container">
            <h3>Filter</h3>
            <input
              type="text"
              placeholder="Search"
              className="inputLabel"
              onChange={e => {
                handleTitleChange(e);
              }}
            ></input>
            <h3>Price Range </h3>
            <input
              type="range"
              min="100"
              max="100000"
              value={price}
              onChange={handleChange}
              className={`product-slider ${price < 50 ? 'low' : 'high'}`}
            />
            <p>Maximum Price: {price}</p>
          </div>
          {categoryProducts.length > 0 ? (
            categoryProducts.map(item => {
              return (
                <>
                  <div
                    className="card"
                    onClick={e => {
                      onDetailAction(item._id);
                    }}
                  >
                    <img src={item.image}></img>
                    <h1>{item.title}</h1>
                    <span className="price"> Rs. {item.price}</span>
                    <div className="category-card">
                      {/* <button
                        className="view"
                        
                      >
                        <Eye />
                      </button> */}
                    </div>
                  </div>
                </>
              );
            })
          ) : (
            <p className="no-data">No products found</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Category;
