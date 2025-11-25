import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import CategoryNavbar from '../../components/NavbarCategory';
import axios from '../../utils/axios';
import { ToastContainer, toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import Footer from '../Footer';

function NewProduct() {
  const { id } = useParams();
  const [selectedOption, setSelectedOption] = useState('');
  const [categories, setCategory] = useState([]);
  const [product, setProduct] = useState({
    title: '',
    price: '',
    description: '',
    image: '',
    stock: '',
    category: '',
  });
  const onGetCategory = async () => {
    try {
      if (id) {
        const result = await axios.get(`product/${id}`);
        setProduct(result.data);
        setSelectedOption(result.data.category);
      }
      const response = await axios.get('category');
      setCategory(response.data);
    } catch (e) {
      toast(e.message);
    }
  };
  const handleChange = e => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = async e => {
    try {
      const formData = new FormData();
      formData.append('img', e.target.files[0]);
      const response = await axios.post('product/upload-image', formData);
      //console.log(response.data);
      setProduct({
        ...product,
        image: response.data.url,
        userId: localStorage.getItem('userId'),
      });
    } catch (e) {
      toast.error(e.message);
    }
  };

  const handleSubmit = async e => {
    try {
      e.preventDefault();
      if (id) {
        const response = await axios.patch(`product/${id}`, product);
        toast.success('New product updated successfully..!');
      } else {
        const response = await axios.post('product', product);
        toast.success('New product added successfully..!');
      }
    } catch (e) {
      toast.error(e.message);
    }
  };
  useEffect(() => {
    onGetCategory();
  }, []);

  return (
    <div className="new-product">
      <Navbar></Navbar>
      <CategoryNavbar></CategoryNavbar>
      <div className="new-product-container">
        <h2>{id ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit}>
          <label className="form-label">
            Category:
            <select
              defaultValue={selectedOption}
              onChange={handleChange}
              name="category"
              className="input-Label"
            >
              <option value="">Select Category</option>
              {categories.map(item => {
                let selected = selectedOption === item._id ? true : false;
                return (
                  <option
                    value={item._id}
                    selected={selectedOption == item._id}
                  >
                    {item.name}
                  </option>
                );
              })}
            </select>
          </label>
          <br></br>
          <label className="form-label">
            Product Name:
            <input
              type="text"
              name="title"
              value={product.title}
              onChange={handleChange}
              className="input-Label"
            />
          </label>
          <br />
          <label className="form-label">
            Price:
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              className="input-Label"
            />
          </label>
          <br />
          <label className="form-label">
            Description:
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              className="input-Label"
            />
          </label>
          <br />
          <label className="form-label">
            Upload Image:
            <input
              type="file"
              name="img"
              onChange={e => {
                handleImageChange(e);
              }}
              className="input-Label"
            />
          </label>
          <br></br>
          {id ? (
            <label className="form-label">
              <img
                src={product.image}
                style={{ width: '50px', height: '50px' }}
              ></img>
            </label>
          ) : (
            ''
          )}
          <br />
          <label className="form-label">
            Stock:
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              className="input-Label"
            />
          </label>
          <br></br>
          <button type="submit" className="product-button">
            {id ? 'Update Product' : ' Add Product'}
          </button>
          <ToastContainer />
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default NewProduct;
