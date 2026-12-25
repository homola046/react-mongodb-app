import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import '../styles/CategoryFilter.css';

const CATEGORIES = [
  'All',
  'Audio',
  'Wearables',
  'Cameras',
  'Peripherals',
  'Accessories',
  'Storage',
  'Displays',
];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className='category-filter'>
      <h4>Filters:</h4>
      {CATEGORIES.map((cat) => {
        const isActive = selected === cat;
        return (
          <div style={{
            display: 'flex',
          }}>
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`btn btn-category ${
                isActive
                  ? 'active'
                  : ''
              }`}
            >
              {cat}
            </button>
          </div>
        );
      })}
    </div>
  );
}