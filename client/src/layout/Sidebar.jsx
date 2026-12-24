import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";

import logo from '../assets/images/logo-icon.png';

import { IoIosClose } from "react-icons/io";

import './Sidebar.css'

export default function Sidebar({ sidebarOpen, setSidebarOpen, onClose }) {
    const menuRef = useRef(null);
    
    // Close dropdown when clicking outside or pressing Escape
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setSidebarOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSidebarOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
      <>
        <div
          ref={menuRef}
          className={`sidebar ${sidebarOpen ? "open" : ""}`}
        >
            <div>
              <div className="sidebar-header">
                <img src={logo} alt='Sidebar logo' />
                <h2>Menu</h2>
              </div>
              <ul className="sidebar-list">
                  <li><NavLink to='/' className='sidebar-link' onClick={onClose}>Home</NavLink></li>
                  <li><NavLink to='/shop' className='sidebar-link' onClick={onClose}>E-shop</NavLink></li>
                  <li><NavLink to='/fotogallery' className='sidebar-link' onClick={onClose}>Fotogallery</NavLink></li>
                  <li><NavLink to='/contact' className='sidebar-link' onClick={onClose}>Contact</NavLink></li>
              </ul>
            </div>
        </div>   
      </>
    );
}