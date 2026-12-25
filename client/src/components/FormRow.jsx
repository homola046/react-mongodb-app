import React, { useState } from 'react'

import '../styles/FormRow.css'

const FormRow = ({ children, label, name, icon, type, value, onChange, onFocus, placeholder, min, max, style }) => {

  return (
    <div className='form-row'>
      <label htmlFor={name}>
        {label}
      </label>
      <div className='form-row-group'>
        <div className='form-row-icon'>
          {icon}
        </div>
        <input
          className='form-row-input'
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
      </div>
      {children}
    </div>
  )
}

export default FormRow
