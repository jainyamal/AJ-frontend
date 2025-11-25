import React, { useState, useEffect, useRef } from 'react';
import axios from '../../utils/axios';

const InfiniteScroll = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loader = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(
        `https://fakestoreapi.com/products?page=${page}`
      );
      const newData = await response.json();
      //const response = await axios.get(`products?page=${page}`);
      //const newData = response.data;
      setData(prev => [...prev, ...newData]);
      setLoading(false);
    };
    fetchData();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );
    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {data.map((item, index) => (
        <div key={index} className="card">
          <img src={item.image}></img>
          <br></br>
          {item.title}
          <br></br>
          {item.description}
          <br></br>
          {item.price}
          <br></br>
          {item.category}
        </div>
      ))}
      {loading && <p>Loading...</p>}
      <div ref={loader} style={{ height: '20px' }} />
    </div>
  );
};

export default InfiniteScroll;
