import React from 'react';
import { useCart } from '../context/CartContext';

import { FaPlus, FaMinus } from "react-icons/fa6";
import { GoTrash } from "react-icons/go";

import { toast } from 'react-hot-toast'

import { IoClose } from "react-icons/io5";

import '../styles/CartItem.css';

export function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  const handleRemove = () => {
    removeItem(item.id);
    toast.success(`${item.name} was removed from cart!`);
  };

  return (
    <div className="cart-item">
        <div className='cart-item-header' style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                />
                <div>
                    <p>
                        <strong>
                            {item.name}
                        </strong>
                    </p>
                    <p style={{ fontSize: '13px' }}>
                        {item.description}
                    </p>
                    <p>
                        ${item.price.toFixed(2)}
                    </p>
                </div>
            </div>

            <button
                onClick={handleRemove}
                className="btn btn-remove-item"
            >
                <IoClose size={22} />
            </button>
        </div>
        <div className="cart-item-container">
            <div className="cart-item-footer">
                <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="btn btn-quantity"
                >
                    <FaMinus />
                </button>
                <div className="cart-item-quantity">
                    {item.quantity}
                </div>
                <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="btn btn-quantity"
                >
                    <FaPlus />
                </button>
            </div>
        </div>
    </div>
  );
}