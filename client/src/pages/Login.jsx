import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import { validateLoginForm } from '../utils/validateForm';

import Wrapper from '../layout/Wrapper';
import FormRow from '../components/FormRow';
import Error from '../components/UI/Error';

import { LuEye, LuEyeOff } from 'react-icons/lu';
import { MdOutlineEmail } from 'react-icons/md';
import { RiLockPasswordLine } from "react-icons/ri";

import '../styles/Auth.css';

export default function Login() {
  const { login, loading, loadButton } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  
  const handleFocus = (e) => {
    const { name } = e.target;
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLoginForm(formData);
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.log('Fill all inputs!')
      return;
    }

    const success = await login(formData.email, formData.password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <Wrapper>
      <div className='auth-container'>
        <div className='auth-container-header'>
          <h1 style={{ margin: '16px 0' }}>Login</h1>
          <p style={{ margin: 0, fontSize: '13px', color: '#78716c' }}>
            Sign in with your credentials to access your dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='auth-form'>
          <div>
            <FormRow
              label="Email: : "
              icon={<MdOutlineEmail size={20} style={{ width: '40px' }} />}
              type="email"
              name="email"
              placeholder="novak@undercode.cz"
              value={formData.email}
              onChange={handleChange}
              onFocus={handleFocus}
            >

            </FormRow>
            <Error message={fieldErrors.email} type="error" />
          </div>

          <div>
            <FormRow
              label="Password: "
              icon={<RiLockPasswordLine size={20} style={{ width: '40px' }} />}
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              onFocus={handleFocus}
            >

            </FormRow>
            <Error message={fieldErrors.password} type="error" />
          </div>

          <div className='auth-container-footer'>
            <button
              type="submit"
              disabled={loadButton}
              style={{
                background: '#18181b',
                color: '#faf9f6',
                border: '1px solid #18181b',
                padding: '12px 24px',
                borderRadius: '6px',
                fontWeight: '500',
                cursor: 'pointer',
                fontSize: '13px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                width: '100%',
                marginTop: '6px',
                opacity: loadButton ? 0.65 : 1,
              }}
            >
              {loadButton ? 'Authenticating...' : 'Sign In'}
            </button>
          </div>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', color: '#78716c' }}>
          Do not have an account yet?{' '}
          <Link to="/register" style={{ color: '#b45309', textDecoration: 'none', fontWeight: '500' }}>
            Create membership
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}
