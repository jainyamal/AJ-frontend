import React, { useState } from 'react';
import './filter.css'; // Add your custom styles here
import { filterData } from '../../utils/filter';

const RangeSlider = () => {
  const [price, setPrice] = useState(50);
  const [title, setTitle] = useState();
  const [filter, setFilter] = useState({
    title: '',
    minprice: '',
    maxprice: '',
  });

  const handleChange = e => {
    setPrice(e.target.value);
    setFilter({ ...filter, minprice: 100, maxprice: price });
  };
  const handleTitleChange = e => {
    setTitle(e.target.value);
    setFilter({ ...filter, title: title });
  };

  return (
    <div className="slider-container">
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
    </div>
  );
};

export default RangeSlider;
