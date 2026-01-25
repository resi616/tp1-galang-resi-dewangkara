import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Lock, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    password: '',
    confirmPassword: '',
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return alert('Passwords do not match!');
    }

    try {
      await axios.post(
        'https://tp1-galang-resi-dewangkara.vercel.app/api/users/register',
        formData,
      );
      alert('Registration successful! Please sign in.');
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-6'>
      <div className='bg-white p-10 rounded-xl shadow-sm border border-gray-100 w-full max-w-2xl'>
        <div className='text-center mb-10'>
          <h1 className='text-2xl tracking-[0.3em] font-light mb-2'>
            CHRONOLUX
          </h1>
          <p className='text-gray-500 text-sm'>Create your collector account</p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Full Name */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Full Name
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <User size={18} />
                </span>
                <input
                  type='text'
                  placeholder='John Doe'
                  className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Email Address
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <Mail size={18} />
                </span>
                <input
                  type='email'
                  placeholder='your.email@example.com'
                  className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Phone Number
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <Phone size={18} />
                </span>
                <input
                  type='text'
                  placeholder='+62 xxx xxxx xxxx'
                  className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({ ...formData, phoneNumber: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Address
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <MapPin size={18} />
                </span>
                <input
                  type='text'
                  placeholder='City, Country'
                  className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Password
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Create a password'
                  className='w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className='space-y-2'>
              <label className='text-sm font-semibold tracking-wide'>
                Confirm Password
              </label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Confirm your password'
                  className='w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:border-black outline-none'
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
                <button
                  type='button'
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-3 py-2'>
            <input
              type='checkbox'
              className='w-4 h-4 accent-black cursor-pointer'
              required
            />
            <p className='text-xs text-gray-600'>
              I agree to the{' '}
              <span className='text-black font-semibold underline cursor-pointer'>
                Terms of Service
              </span>{' '}
              and{' '}
              <span className='text-black font-semibold underline cursor-pointer'>
                Privacy Policy
              </span>
            </p>
          </div>

          <button
            type='submit'
            className='w-full bg-black text-white py-4 rounded-lg font-bold tracking-widest hover:bg-gray-900 transition-colors'
          >
            CREATE ACCOUNT
          </button>
        </form>

        <p className='text-center mt-8 text-sm text-gray-500'>
          Already have an account?{' '}
          <Link
            to='/login'
            className='text-black font-semibold hover:underline'
          >
            Sign in here
          </Link>
        </p>
      </div>
      <p className='mt-6 text-[11px] text-gray-400 text-center tracking-wide uppercase'>
        Join our exclusive community of watch collectors and enthusiasts
      </p>
    </div>
  );
};

export default Register;
