import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

import { FaShoppingBag, FaSignOutAlt } from 'react-icons/fa';

import '../styles/CartButton.css'

export default function CartButton() {
  const { totalItems } = useCart();
  return (
    <Link to="/cart" className="cart-button" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#b45309', margin: '0 0px 0 15px' }}>
      <div style={{ display: 'flex', alignItems:'center' }}>
        <span><FaShoppingBag /> Cart</span>
        <div className='cart-button-count'>
          {totalItems}
        </div>
      </div>
    </Link>
  );
}
