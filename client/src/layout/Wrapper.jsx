import React from 'react'

import '../styles/Wrapper.css'

export default function Wrapper({ children }) {
  return (
    <div className='wrapper'>
        <div className='wrapper-layout'>
            {children}
        </div>
    </div>
  )
}
