import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.title} style={styles.image} />
      <h3 style={styles.title}>{product.title}</h3>
      <p style={styles.description}>{product.description}</p>
      <p style={styles.price}>₹{product.price}</p>
      <button style={styles.button}>Add to Cart</button>
    </div>
  );
};
const ProductList = ({ products }) => (
  <div
    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}
  >
    {products.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    width: '300px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
  },
  title: {
    fontSize: '18px',
    margin: '12px 0',
  },
  description: {
    fontSize: '14px',
    color: '#555',
  },
  price: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
  },
  button: {
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '10px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default ProductList;
