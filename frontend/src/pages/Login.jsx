import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Menghubungkan ke API Login yang sudah kita buat di backend
      const response = await axios.post(
        'http://localhost:3000/api/users/login',
        formData,
      );

      // Simpan Token JWT ke localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));

      // Arahkan ke halaman utama setelah login berhasil
      navigate('/');
      window.location.reload(); // Refresh untuk mengaktifkan Navbar di App.jsx
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className='min-h-screen bg-gray-50 flex flex-col justify-center items-center px-6'>
      <div className='bg-white p-10 rounded-xl shadow-sm border border-gray-100 w-full max-w-md'>
        {/* Header Section */}
        <div className='text-center mb-10'>
          <h1 className='text-2xl tracking-[0.3em] font-light mb-2'>
            CHRONOLUX
          </h1>
          <p className='text-gray-500 text-sm'>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          {/* Email Input */}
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
                className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors'
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
          </div>

          {/* Password Input */}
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
                placeholder='Enter your password'
                className='w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors'
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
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

          {/* Remember & Forgot */}
          <div className='flex items-center justify-between text-sm'>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input
                type='checkbox'
                className='rounded border-gray-300 accent-black'
              />
              <span>Remember me</span>
            </label>
            <button
              type='button'
              className='text-gray-600 hover:text-black transition-colors'
            >
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            className='w-full bg-black text-white py-4 rounded-lg font-bold tracking-widest hover:bg-gray-900 transition-colors mt-4'
          >
            SIGN IN
          </button>
        </form>

        {/* Footer Link */}
        <p className='text-center mt-8 text-sm text-gray-500'>
          Don't have an account?{' '}
          <Link
            to='/register'
            className='text-black font-semibold hover:underline'
          >
            Create one here
          </Link>
        </p>
      </div>

      {/* Legal Footer */}
      <p className='mt-8 text-[10px] text-gray-400 text-center max-w-xs leading-relaxed'>
        By signing in, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
};

export default Login;
