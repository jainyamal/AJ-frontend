import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const ProductSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Number of items visible
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // Adjust for smaller screens
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  const products = [
    {
      id: 1,
      name: 'Product 1',
      image: 'http://localhost:5173/public/p6.jpeg',
    },
    {
      id: 2,
      name: 'Product 2',
      image: 'http://localhost:5173/public/p5.jpeg',
    },
    {
      id: 3,
      name: 'Product 3',
      image: 'http://localhost:5173/public/p1.jpeg',
    },
    {
      id: 4,
      name: 'Product 4',
      image: 'http://localhost:5173/public/p2.jpeg',
    },
    {
      id: 5,
      name: 'Product 1',
      image: 'http://localhost:5173/public/p4.jpeg',
    },
    {
      id: 6,
      name: 'Product 1',
      image: 'http://localhost:5173/public/p3.jpeg',
    },
  ];

  return (
    <div style={{ width: '80%', margin: 'auto' }}>
      {/* <h2>Product Slider</h2> */}
      <Slider {...settings}>
        {products.map(product => (
          <div key={product.id} style={{ padding: '10px' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', borderRadius: '8px' }}
            />
            {/* <h4 style={{ textAlign: 'center' }}>{product.name}</h4> */}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProductSlider;
