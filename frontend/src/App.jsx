import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';

import Home from './components/Home.jsx';
import NewPage from './components/NewPage.jsx';
import PreOwnedPage from './components/PreOwnedPage.jsx';
import AllWatchesPage from './components/AllWatchesPage.jsx';

function Navigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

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
                className={`text-sm tracking-wide transition-colors hover:text-white ${
                  isActive('/') ? 'text-white' : 'text-gray-400'
                }`}
              >
                HOME
              </Link>
              <Link
                to='/new'
                className={`text-sm tracking-wide transition-colors hover:text-white ${
                  isActive('/new') ? 'text-white' : 'text-gray-400'
                }`}
              >
                NEW
              </Link>
              <Link
                to='/preowned'
                className={`text-sm tracking-wide transition-colors hover:text-white ${
                  isActive('/preowned') ? 'text-white' : 'text-gray-400'
                }`}
              >
                PRE-OWNED
              </Link>
              <Link
                to='/products'
                className={`text-sm tracking-wide transition-colors hover:text-white ${
                  isActive('/products') ? 'text-white' : 'text-gray-400'
                }`}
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
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='md:hidden text-white p-1 hover:text-gray-300 transition-colors'
                aria-label='Toggle menu'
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

export default function App() {
  return (
    <Router>
      <div>
        <Navigation />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/new' element={<NewPage />} />
          <Route path='/preowned' element={<PreOwnedPage />} />
          <Route path='/products' element={<AllWatchesPage />} />
        </Routes>
      </div>
    </Router>
  );
}
