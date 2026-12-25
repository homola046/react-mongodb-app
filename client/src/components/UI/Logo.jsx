import { Link } from 'react-router-dom';

import logo from '../../assets/images/base_logo.png';

import '../../styles/Logo.css';

export default function Logo() {
  return (
    <Link to="/" className='logo-container'>
      <img src={logo} alt='Header logo' className='logo' />   
    </Link>
  );
}
