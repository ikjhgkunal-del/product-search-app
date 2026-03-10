import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <strong>{product.name}</strong> - {product.category} - ₹{product.price}
    </div>
  );
};

export default ProductCard;