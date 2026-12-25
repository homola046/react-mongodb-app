import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import Logout from './UI/Logout';

import { TbMessagePlus } from "react-icons/tb";

import '../styles/AccountMenu.css'

export const AccountMenu = () => {
    const { user } = useAuth();
    const [name, setName] = useState([]);

    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // Close dropdown when clicking outside or pressing Escape
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleAccountClose = () => {
        setIsOpen(false);
    };

    const handleLogout = async () => {
        setIsOpen(false);
        await logout();
        navigate('/login');
    };

    const displayName = user?.name && user?.email || 'Account';
    const initials = displayName.charAt(0).toUpperCase();

    return (
        <div ref={menuRef} className='account-menu'>
            <div className='account-menu-container'> 
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-label="Account menu"
                    style={{
                        background: '#b45309',
                        color: '#faf9f6',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: '500',
                        fontSize: '13px',
                        padding: '6px 10px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                    }}
                >
                    {/* User Avatar Badge */}
                    <span
                        style={{
                            background: '#57534e',
                            color: '#fff',
                            width: '25px',
                            height: '25px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 10px 0 0',
                            fontSize: '14px',
                            fontWeight: 700,
                            borderRadius: '50%',
                        }}
                    >
                        {initials}
                    </span>

                    <span className='account-menu-name'>
                        {displayName}
                    </span>
                </button>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div
                        role="menu"
                        style={{
                            position: 'absolute',
                            top: '35px',
                            right: 0,
                            width: '300px',
                            marginTop: '0.5rem',
                            background: '#fff',
                            border: '1px solid #d1d5db',
                            borderRadius: '8px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            padding: '0.4rem',
                            zIndex: 100,
                            displayv: 'flex',
                            flexDirection: 'column',
                            gap: '0.2rem',
                        }}
                    >
                        {user ? (
                            <>
                                <div
                                    style={{
                                        marginLeft: '10px',
                                        marginBottom: '10px',
                                    }}
                                >
                                    <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                                        {user?.name || 'User'}
                                    </div>
                                    <div style={{ fontSize: '14px', color: '#6b7280', wordBreak: 'break-all' }}>
                                        {user?.email}
                                    </div>
                                </div>
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    listStyleType: 'none',
                                }}>
                                        <NavLink
                                            to="/dashboard"
                                            role="menuitem"
                                            onClick={() => setIsOpen(false)}
                                            className='menu-link'
                                        >
                                            Dashboard
                                        </NavLink>

                                        <NavLink
                                            to="/notepad"
                                            role="menuitem"
                                            onClick={() => setIsOpen(false)}
                                            className='menu-link'
                                        >
                                            <TbMessagePlus /> Leave a message
                                        </NavLink>

                                        <Logout />
                                </div>
                            </>
                        ) : (
                            <ul className='account-menu-list' style={{ display: 'flex', flexDirection: 'column', textAlign: 'right', listStyle: 'none' }}>
                                <li>
                                    <Link
                                        to="/login"
                                        onClick={handleAccountClose}
                                    >
                                        Login
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/register"
                                        onClick={handleAccountClose}
                                    >
                                        Register
                                    </Link>
                                </li>
                                <li style={{ color: 'brown', marginTop: '15px', textAlign: 'left', border: 'none' }}>
                                    No user logged in...
                                </li>
                            </ul>
                        )}
                        </div>
                    )}
            </div>
        </div>
    );
}