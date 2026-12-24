import React, { useState } from 'react'

const FormRow = ({ children, label, name, icon, type, value, onChange, onFocus, placeholder, min, max, style }) => {

  return (
    <div style={{
      padding: '5px 0 2px 0'
    }}>
      <label htmlFor={name} style={{ fontWeight: 500, fontSize: "0.9rem" }}>
        {label}
      </label>
      <div 
        style={{
          position: 'relative',
          display: 'flex',
          alignItems:' center'
        }}
      >
        <div style={{
            background: '#2d63ec',
            color: '#fff',
            height: '40px',
            width: '45px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            border: 'none',
            borderRight: '1px dashed #fff',
          }}
        >
          {icon}
        </div>
        <input
          className='form-row'
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          onFocus={onFocus}
          style={style}
        />
        {children}
      </div>
    </div>
  )
}

export default FormRow
