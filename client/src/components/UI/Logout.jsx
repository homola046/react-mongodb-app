import React from 'react'
import { useAuth } from '../../context/AuthContext';

import { FaSignOutAlt } from 'react-icons/fa';

import '../../styles/Logout.css'

export default function Logout() {
    const { logout } = useAuth();

    return (
        <>
            <button
                onClick={logout}
                className='btn-logout'
            >
                <FaSignOutAlt /> Sign Out
            </button>
        </>
    )
}
