import { useState, useMemo, useEffect } from 'react';
import { motion } from "framer-motion"

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

import { useDebounce } from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard';
import ProductMenu from '../components/ProductMenu';
import Loader from '../components/UI/Loader';

import Wrapper from '../layout/Wrapper';

import { PackageOpen } from 'lucide-react';

import products from '../data/data.json';

import { BsThreeDotsVertical } from "react-icons/bs";
import { FaTimes } from "react-icons/fa";

import '../styles/Products.css';


export default function Products() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const { totalPrice, totalItems } = useCart();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 250);

  /* Simulate initial data load */
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const hadleToggleMenu = () => {
    setIsOpen(!isOpen);
  }

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch = p.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [debouncedSearch, category]);

  if (!user) {
    return (
      <Wrapper>
        <div className='products'>
          <div className="products-title">
            <h1 style={{ margin: '16px 0' }}>E-shop</h1>
          </div>
          <p>We apologize, but you must log in to access this page!</p>
        </div>
      </Wrapper>
    )
  }

  return (
    <Wrapper>
      <div className='products'>
        <div className="products-title">
        <h1 style={{ margin: '16px 0' }}>E-shop</h1>
        </div>
        <div className="products-container">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <p style={{ marginLeft: '5px' }}>{totalItems} items - (${totalPrice})</p>
            <button 
              className='btn btn-product-card-toggle'
              onClick={hadleToggleMenu}
            >
              {isOpen ? 
                <FaTimes 
                  size={25} 
                  style={{
                    cursor: 'pointer'
                  }} 
                /> 
                : 
                <BsThreeDotsVertical 
                  size={25} 
                  style={{
                    cursor: 'pointer'
                  }} 
                />
              }            
            </button>
          </div>
        </div>
        <div className='product-card-menu'>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}   // start state
              animate={{ opacity: 1 }}   // target state
              transition={{ duration: 0.8, ease: "easeInOut" }} // optional timing
            >
              <ProductMenu 
                filtered={filtered}
                search={search} 
                setSearch={setSearch} 
                category={category} 
                setCategory={setCategory} 
              />
            </motion.div>
          )}
        </div>

        <div className='product-items' style={{
          width: '100%',
        }}>
          {filtered.length > 0 ? (
              <div 
                style={{
                  width: '100%',
                  display: 'flex', 
                  justifyContent: 'center', 
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                {filtered.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    filtered={filtered}
                    search={search}
                    setSearch={setSearch}
                    category={category}
                    setCategory={setCategory}
                  />
                ))}
              </div>
          ) : (
            <ul className="products-search">
              <PackageOpen className="" />
              <p className="">No products found...</p>
              <p className="">Try adjusting your search or filters.</p>
            </ul>
          )}
        </div>
      </div>
    </Wrapper>
  );
}