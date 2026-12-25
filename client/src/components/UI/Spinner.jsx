import React from "react";
import { ClipLoader } from "react-spinners";

import logo from '../../assets/images/logo-main.png'

function Spinner({ message }) {

return (
        <div style={{
            background: 'transparent',
            width: '100%',
            height: '100%',
        }}>
            <div style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <ClipLoader color="#111111" size={50} />
                <img src={logo} lt='Logo spinner' />
                <p style={{ 
                    color: '#2d63ec', 
                    fontSize: '15px' 
                }}>
                    {message}
                </p>
            </div>
        </div>
    );
}

export default Spinner;