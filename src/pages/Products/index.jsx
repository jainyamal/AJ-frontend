import Navbar from '../../components/Navbar';
import { useState, useEffect, useRef } from 'react';
import axios from '../../utils/axios';
import banner from '../../assets/banner1.jpg';
import BannerSlider from '../../components/Banner';
import { useNavigate } from 'react-router-dom';
import CategoryNavbar from '../../components/NavbarCategory';
import './products.css';
import Footer from '../../pages/Footer';
import { Eye } from 'lucide-react';
import { filterData } from '../../utils/filter';
import ProductList from '../../components/Products';

const Products = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]); // Full dataset
  const [filteredData, setFilteredData] = useState([]); // Filtered dataset
  const [visibleData, setVisibleData] = useState([]); // Data currently visible
  const [page, setPage] = useState(1); // Current page
  const [filter, setFilter] = useState(''); // Filter query
  const observerRef = useRef(null);
  const [minprice, setMinprice] = useState('');
  const [title, setTitle] = useState('');
  const [maxprice, setMaxprice] = useState('');

  const ITEMS_PER_PAGE = 10;

  // Simulate fetching data
  useEffect(() => {
    const fetchData = async () => {
      //   const fakeData = Array.from({ length: 100 }, (_, i) => ({
      //     id: i + 1,
      //     name: `Item ${i + 1}`,
      //   }));
      const response = await axios.get(`products?page=${page}`);
      const fakeData = response.data;
      setData(fakeData);
      setFilteredData(fakeData);
      setVisibleData(fakeData.slice(0, ITEMS_PER_PAGE));
    };
    fetchData();
  }, []);

  // Filter data when the filter query changes
  //   useEffect(() => {
  //     console.log(filter, '=filterclick');
  //     // const filtered = data.filter(item =>
  //     //   item.title.toLowerCase().includes(filter.toLowerCase())
  //     // );
  //     const filtered = filterData(data, filter);
  //     setFilteredData(filtered);
  //     setVisibleData(filtered.slice(0, ITEMS_PER_PAGE));
  //     setPage(1); // Reset pagination
  //   }, [filter, data]);

  // Load more data when the page changes
  useEffect(() => {
    if (page > 1) {
      const nextItems = filteredData.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
      );
      setVisibleData(prev => [...prev, ...nextItems]);
    }
  }, [page, filteredData]);

  // Intersection Observer to detect when the user scrolls to the bottom
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (
          entries[0].isIntersecting &&
          visibleData.length < filteredData.length
        ) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [visibleData, filteredData]);
  const handleTitleChange = event => {
    setTitle(event.target.value); // Update state with input value
  };
  const handleMinpriceChange = event => {
    setMinprice(event.target.value); // Update state with input value
  };
  const handleMaxpriceChange = event => {
    setMaxprice(event.target.value); // Update state with input value
  };
  const onDetailAction = productID => {
    console.log(productID);
    navigate(`/product/${productID}`);
  };
  const handleFilter = e => {
    setFilter({ title: title, minprice: minprice, maxprice: maxprice });
    const filtered = filterData(data, filter);
    setFilteredData(filtered);
    setVisibleData(filtered.slice(0, ITEMS_PER_PAGE));
    setPage(1);
    //const result = filterData(filteredData, criteria);
    //setFilteredData(result);
  };
  console.log('visble=', visibleData);
  return (
    <>
      <div className="products">
        <Navbar />
        <CategoryNavbar></CategoryNavbar>

        <div className="product-container">
          <div className="side-container">
            <h3>Filter</h3>
            <input
              type="text"
              placeholder="Search"
              className="inputLabel"
              onChange={e => {
                handleTitleChange(e);
              }}
            ></input>
            <h3>Price Range</h3>
            <input
              type="number"
              placeholder="Min"
              className="inputLabel"
              onChange={e => {
                handleMinpriceChange(e);
              }}
            ></input>
            <input
              type="number"
              placeholder="Max"
              className="inputLabel"
              onChange={e => {
                handleMaxpriceChange(e);
              }}
            ></input>
            <button
              className="inputLabel btn-search"
              type="button"
              onClick={e => {
                handleFilter(e);
              }}
            >
              Search
            </button>
          </div>
          {visibleData.map((item, index) => {
            return (
              <div key={index} className="card">
                <img src={item.image}></img>
                <h1>{item.title}</h1>
                <span>Rs. {item.price}</span>
                <div className="cart">
                  {/* <button className="addtocart">Add to Cart</button>
                  <button className="buynow">Buy Now</button> */}
                  <button
                    className="view"
                    onClick={e => {
                      onDetailAction(item._id);
                    }}
                  >
                    <Eye color="white" />
                  </button>
                </div>
              </div>
            );
          })}
          <div
            ref={observerRef}
            style={{ height: '20px', background: 'transparent' }}
          />
        </div>
      </div>
      <Footer />
    </>
    // <div>
    //   <h1>Infinite Scroll with Filter</h1>
    //   <input
    //     type="text"
    //     placeholder="Filter items..."
    //     value={filter}
    //     onChange={e => setFilter(e.target.value)}
    //     style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
    //   />
    //   <ul>
    //     {visibleData.map(item => (
    //       <li key={item._id}>{item.title}</li>
    //     ))}
    //   </ul>
    //   <div
    //     ref={observerRef}
    //     style={{ height: '20px', background: 'transparent' }}
    //   />
    // </div>
  );
};

export default Products;
