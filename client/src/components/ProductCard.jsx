import React,{ useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext';

import Loader from './UI/Loader';

import { ShoppingCart, Star } from 'lucide-react';

import { FaShieldAlt, FaCloudUploadAlt, FaUsers } from 'react-icons/fa';

import toast from 'react-hot-toast';

import '../styles/ProductCard.css'

const ProductCard = ({ product, filtered, search, setSearch, category, setCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (!imgLoaded) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [imgLoaded])

  const navigate = useNavigate();

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    toast.success(`${product.name} was added to cart!`);
    setTimeout(() => setAdded(false), 4000);
  };

  return (
    <>
      <div className="product-card">
        <div className='product-card-container'>
          <div className='product-card-card'>
            <span style={{ display: 'flex', gap: '8px' }}>
              <ShoppingCart size={20} color="#b45309" />
              <h3 style={{ fontSize: '18px', textDecoration: 'underline' }}>Vercel Cross-Origin Auth</h3>
            </span>
            <div className='product-card-content'>
              <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                HttpOnly JWT cookies paired with strict CORS policies for seamless Vercel deployments.
              </p>
              {product.badge && (
                <span style={{
                  color: '#2d63ec',
                  fontSize: '13px',
                  margin: '10px auto'
                }}>
                  {product.badge}
                </span>
              )}
              <h4 className="product-card-name" onClick={() => navigate(`/products/${product.id}`)} style={{
                  fontSize: '15px',
                  cursor:' pointer'
                }}>
                {product.name}
              </h4>
              <div className="product-card-image">
                {!imgLoaded ? (
                  <Loader message={"Loading image..."} />
                ) : (
                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => navigate(`/products/${product.id}`)}
                    onLoad={() => setImgLoaded(true)}
                    className='img-product'
                    style={{
                      cursor:' pointer',
                      margin: '10px auto'
                    }}
                  />
                )}
              </div>
              <p>
                {product.description}
              </p>
              <p 
                style={{
                  margin: '10px auto'
                }}
              >
                $<span style={{
                  color: 'brown',
                }}>
                  {product.price.toFixed(2)}
                </span>
              </p>
              <div style={{ textAlign: 'right' }}>
                <button
                  onClick={handleAdd}
                  disabled={added}
                  className='btn btn-add-to-cart'>
                  {added ? <span style={{ color: 'green', display: 'flex', alignItems: 'center', gap:'5px' }}><ShoppingCart />Added!</span> : <span style={{ color: '#111', display: 'flex', alignItems: 'center', gap:'5px' }}><ShoppingCart className="btn btn-shop-add" />Add To Cart</span>}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCard