import React from 'react';

const CategoryFilter = ({ category, setCategory }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={{ marginRight: '10px' }}>Filter by Category: </label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: '5px' }}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Home">Home</option>
      </select>
    </div>
  );
};

export default CategoryFilter;