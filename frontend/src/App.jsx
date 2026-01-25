import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate,
} from 'react-router-dom';
import { ShoppingBag, Menu, X, LogOut } from 'lucide-react';

import Home from './components/Home.jsx';
import NewPage from './components/NewPage.jsx';
import PreOwnedPage from './components/PreOwnedPage.jsx';
import AllWatchesPage from './components/AllWatchesPage.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ReactGA from 'react-ga4';

ReactGA.initialize('G-JEGT599TD0');

ReactGA.send({ hitType: 'pageview', page: window.location.pathname });

function Navigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <>
      <nav className='fixed top-0 left-0 right-0 bg-black text-white z-50 border-b border-gray-800'>
        <div className='max-w-7xl mx-auto px-6 py-4'>
          <div className='flex items-center justify-between'>
            <Link
              to='/'
              className='text-xl tracking-widest font-light'
              onClick={() => setIsMenuOpen(false)}
            >
              CHRONOLUX
            </Link>

            <div className='hidden md:flex items-center gap-8'>
              <Link
                to='/'
                className={`text-sm tracking-wide transition-colors hover:text-white ${isActive('/') ? 'text-white' : 'text-gray-400'}`}
              >
                HOME
              </Link>
              <Link
                to='/new'
                className={`text-sm tracking-wide transition-colors hover:text-white ${isActive('/new') ? 'text-white' : 'text-gray-400'}`}
              >
                NEW
              </Link>
              <Link
                to='/preowned'
                className={`text-sm tracking-wide transition-colors hover:text-white ${isActive('/preowned') ? 'text-white' : 'text-gray-400'}`}
              >
                PRE-OWNED
              </Link>
              <Link
                to='/products'
                className={`text-sm tracking-wide transition-colors hover:text-white ${isActive('/products') ? 'text-white' : 'text-gray-400'}`}
              >
                ALL WATCHES
              </Link>
            </div>

            <div className='flex items-center gap-4'>
              <Link
                to='/cart'
                className='text-gray-400 hover:text-white transition-colors'
              >
                <ShoppingBag size={20} />
              </Link>

              <button
                onClick={handleLogout}
                className='text-gray-400 hover:text-red-500 transition-colors'
                title='Logout'
              >
                <LogOut size={20} />
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='md:hidden text-white p-1 hover:text-gray-300 transition-colors'
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className='fixed inset-0 bg-black/95 z-40 md:hidden'
          style={{ top: '65px' }}
          onClick={() => setIsMenuOpen(false)}
        >
          <div className='px-6 py-8'>
            <div className='space-y-1'>
              <Link
                to='/'
                className={`block text-lg tracking-widest py-4 border-b border-gray-800 transition-colors ${
                  isActive('/') ? 'text-white' : 'text-gray-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                HOME
              </Link>
              <Link
                to='/new'
                className={`block text-lg tracking-widest py-4 border-b border-gray-800 transition-colors ${
                  isActive('/new') ? 'text-white' : 'text-gray-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                NEW
              </Link>
              <Link
                to='/preowned'
                className={`block text-lg tracking-widest py-4 border-b border-gray-800 transition-colors ${
                  isActive('/preowned') ? 'text-white' : 'text-gray-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                PRE-OWNED
              </Link>
              <Link
                to='/products'
                className={`block text-lg tracking-widest py-4 border-b border-gray-800 transition-colors ${
                  isActive('/products') ? 'text-white' : 'text-gray-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                ALL WATCHES
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to='/login' replace />;
  }
  return children;
};

export default function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <div className='min-h-screen bg-white'>
        {token && <Navigation />}

        <Routes>
          {/* Rute Publik */}
          <Route
            path='/login'
            element={!token ? <Login /> : <Navigate to='/' />}
          />
          <Route
            path='/register'
            element={!token ? <Register /> : <Navigate to='/' />}
          />

          <Route
            path='/'
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path='/new'
            element={
              <ProtectedRoute>
                <NewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/preowned'
            element={
              <ProtectedRoute>
                <PreOwnedPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/products'
            element={
              <ProtectedRoute>
                <AllWatchesPage />
              </ProtectedRoute>
            }
          />

          <Route path='*' element={<Navigate to='/' />} />
        </Routes>
      </div>
    </Router>
  );
}
