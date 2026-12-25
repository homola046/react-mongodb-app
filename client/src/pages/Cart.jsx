import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

import Wrapper from '../layout/Wrapper';
import { CartItem } from '../components/CartItem';

import '../styles/Cart.css'

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart();

  return (
    <Wrapper>
      <div className='cart'>
        <h1 style={{ margin: '16px 0' }}>Curated Shopping Bag</h1>
        {items.length === 0 ? (
          <div className='cart-empty'>
            <p style={{ color: '#78716c', fontSize: '14px' }}>Your shopping bag is currently empty.</p>
            <p>Add some products to get started...</p>
          </div>
        ) : (
          <div className='cart-items'>
            {items.map((item) => (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom: '1px solid #f5f5f4',
                }}
              >
                <CartItem key={item.id} item={item} />
              </div>
            ))}
            {items.length > 0 && (
              <>
                <div className="cart-footer">
                  <span className="cart-footer-total-items">Total items: </span>
                  <span className="cart-footer-total">
                    {totalItems}
                  </span>
                </div>
                <div className="cart-footer">
                  <span className="cart-footer-total-price">Price: $</span>
                  <span className="cart-footer-price">
                    {totalPrice.toFixed(2)}
                  </span>
                </div>
              </>
            )}
            <button onClick={() => navigate('/products')} className="btn btn-checkout">
              Back To Products
            </button>
          </div>
        )}
      </div>
    </Wrapper>
  );
}
