import Navbar from '../../components/Navbar';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import banner from '../../assets/banner1.jpg';
import BannerSlider from '../../components/Banner';
import { useNavigate } from 'react-router-dom';
import CategoryNavbar from '../../components/NavbarCategory';
import './products.css';
import Footer from '../../pages/Footer';
import { ToastContainer, toast } from 'react-toastify';
import { Trash2, SquarePen, Eye } from 'lucide-react';

const MyProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const userId = localStorage.getItem('userId');
  const fetchMyProducts = async userId => {
    try {
      const response = await axios.get(`my-products/${userId}`);
      const data = response.data;
      setProducts(data);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchMyProducts(userId);
    }
  }, [userId]);
  const onDetailAction = productID => {
    console.log(productID);
    navigate(`/product/${productID}`);
  };
  const onDeleteAction = async productID => {
    try {
      const response = await axios.delete(`product/${productID}`);
      toast.success(response.data.message);
    } catch (e) {
      toast.error(e.message);
    }
  };

  const onEditAction = async productID => {
    try {
      navigate(`/new-product/${productID}`);
    } catch (e) {
      toast.error(e.message);
    }
  };
  return (
    <>
      <div className="products">
        <Navbar />
        <CategoryNavbar></CategoryNavbar>
        <h4>My Products</h4>
        <div className="product-container">
          {products.map(item => {
            return (
              <div className="card">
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
                  <button
                    className="edit"
                    onClick={e => {
                      onEditAction(item._id);
                    }}
                  >
                    <SquarePen color="white" />
                  </button>
                  <button
                    className="delete"
                    onClick={e => {
                      onDeleteAction(item._id);
                    }}
                  >
                    <Trash2 color="white" />
                  </button>
                </div>
              </div>
            );
          })}
          <ToastContainer />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MyProducts;
