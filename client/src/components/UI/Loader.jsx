import React from "react";
import { ClipLoader } from "react-spinners";

function Loader({ message }) {

return (
        <div style={{
            background: 'transparent',
            width: '100%',
            height: '100%',
        }}>
            <div style={{
                height: '30vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <ClipLoader color="#2d63ec" size={50} />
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

export default Loader;