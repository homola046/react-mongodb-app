import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import { validateRegisterForm } from "../utils/validateForm";

import Wrapper from '../layout/Wrapper';
import FormRow from '../components/FormRow';
import Error from '../components/UI/Error';

import { LuEye, LuEyeOff } from 'react-icons/lu';
import { MdOutlineEmail, MdOutlinePerson4 } from 'react-icons/md';
import { FaPagelines } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";
import { GoImage } from "react-icons/go";

import '../styles/Auth.css'

export default function Register() {
  const { register, uploadAvatar, loading, loadButton } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    age: 18,
    image: null,
    password: '',
    confirmPassword: '',
  });
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [fieldErrors, setFieldErrors] = useState({});

  const [color, setColor] = useState("black");

  useEffect(() => {
    if (!formData.image) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(formData.image);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [formData.image]);

  useEffect(() => {
    if (formData.age < 18) {
        setColor("#cc0000");
    } else {
        setColor("black");
    }
  }, [formData.age]);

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

  // Uploads avatar directly to Cloudinary when file is selected
  const handleAvatarChange = async (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files && files[0] ? files[0] : null;
      setFormData((prev) => ({ ...prev, image: file }));
      setFieldErrors((prev) => ({ ...prev, image: undefined }));
      setPreviewUrl(file ? URL.createObjectURL(file) : null);

      setUploadingAvatar(true);
      const uploadedUrl = await uploadAvatar(file);
      if (uploadedUrl) {
        setAvatarUrl(uploadedUrl);
      }
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploadingAvatar) return;

    const validationErrors = validateRegisterForm(formData);
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.log('Fill all inputs!')
      return;
    }

    const success = await register({
      ...formData,
      image: avatarUrl,
    });

    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <Wrapper>
      <div className='auth-container'>
        <div className='auth-container-header'>
          <h1 style={{ margin: '16px 0' }}>Register</h1>
          <p style={{ margin: 0, fontSize: '13px', color: '#78716c' }}>
            Complete your details below to join our community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='auth-form'>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ width: '100%' }}>
              <FormRow
                label="Name: "
                icon={<MdOutlinePerson4 size={20} style={{ width: '40px' }} />}
                type="text"
                name="name"
                placeholder="Jan"
                value={formData.name}
                onChange={handleChange}
                onFocus={handleFocus}
              >

              </FormRow>
              <Error message={fieldErrors.name} type="error" />
            </div>

            <div style={{ width: '100%' }}>
              <FormRow
                label="Surname: "
                icon={<MdOutlinePerson4 size={20} style={{ width: '40px' }} />}
                type="text"
                name="surname"
                placeholder="Novak"
                value={formData.surname}
                onChange={handleChange}
                onFocus={handleFocus}
              >

              </FormRow>
              <Error message={fieldErrors.surname} type="error" />
            </div>
          </div>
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
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ width: '160px' }}>
              <FormRow
                label="Age: "
                icon={<FaPagelines size={20} style={{ width: '40px' }} />}
                type="number"
                name="age"
                min="1"
                max="120"
                value={formData.age}
                onChange={handleChange}
                onFocus={handleFocus}
                style={{
                  color: color
                }}
              >

              </FormRow>
              <Error message={fieldErrors.age} type="error" />
            </div>

            <div style={{ width: '100%' }}>
              <FormRow
                label="Avatar: "
                icon={<GoImage size={20} style={{ width: '40px' }} />}
                type="file"
                name="image"
                accept="image/*"
                onChange={handleAvatarChange}
                onFocus={handleFocus}
                disabled={uploadingAvatar || loading}
              >

              </FormRow>
              {uploadingAvatar && (
                <p style={{ marginTop: '3px', fontSize: '12px', color: '#b45309', marginBottom: '16px' }}>
                  Uploading portrait to Cloudinary...
                </p>
              )}

              {avatarUrl && !uploadingAvatar && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '10px 14px',
                    backgroundColor: '#faf9f6',
                    border: '1px solid #e7e5e4',
                    borderRadius: '8px',
                    marginBottom: '18px',
                  }}
                >
                  <img
                    src={avatarUrl}
                    alt="Uploaded Avatar"
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #b45309',
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#166534' }}>
                      Portrait Ready
                    </div>
                    <div style={{ fontSize: '11px', color: '#78716c' }}>
                      Stored securely on Cloudinary CDN
                    </div>
                  </div>
                </div>
              )}
              <Error message={fieldErrors.image} type="error" />
            </div>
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
          <div>
            <FormRow
              label="Confirm password: "
              icon={<RiLockPasswordLine size={20} style={{ width: '40px' }} />}
              type="password"
              name="confirmPassword"
              placeholder="Enter confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={handleFocus}
            >

            </FormRow>
            <Error message={fieldErrors.confirmPassword} type="error" />
          </div>

          <div className='auth-container-footer'>
            <button
              type="submit"
              disabled={loadButton || uploadingAvatar}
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
                opacity: loadButton || uploadingAvatar ? 0.65 : 1,
              }}
            >
              {uploadingAvatar
                ? 'Uploading Avatar...'
                : loadButton
                ? 'Creating Account...'
                : 'Complete Registration'}
            </button>
          </div>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', color: '#78716c' }}>
          Already a member?{' '}
          <Link to="/login" style={{ color: '#b45309', textDecoration: 'none', fontWeight: '500' }}>
            Sign in here
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}
