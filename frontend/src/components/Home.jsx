import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Shield, Award, Clock } from 'lucide-react';

export function Home() {
  const [featuredWatches, setFeaturedWatches] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await axios.get(
          'https://tp1-galang-resi-dewangkara.vercel.app/api/productshttps://tp1-galang-resi-dewangkara.vercel.app/api/products',
        );
        setFeaturedWatches(response.data.slice(0, 3));
      } catch (error) {
        console.error('Gagal mengambil data produk:', error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className='min-h-screen'>
      <section className='relative w-full h-screen flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0 w-full h-full'>
          <img
            src='https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=1920&q=80'
            alt='Luxury watch'
            className='w-full h-full object-cover object-center'
          />
          <div className='absolute inset-0 bg-linear-to-br from-gray-900/75 via-black/65 to-gray-800/75'></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className='relative z-10 text-center text-white px-6 max-w-5xl'
        >
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-light tracking-wider mb-6'>
            TIMELESS ELEGANCE
          </h1>
          <p className='text-lg md:text-xl lg:text-2xl text-gray-200 mb-12 tracking-wide'>
            Koleksi Jam Tangan Mewah Pilihan untuk Kolektor Eksklusif
          </p>
          <Link
            to='/products'
            className='inline-flex items-center gap-2 bg-white text-black px-8 py-4 text-sm tracking-widest font-semibold hover:bg-gray-200 transition-all duration-300 hover:gap-4'
          >
            EXPLORE COLLECTION
            <ChevronRight className='w-5 h-5' />
          </Link>
        </motion.div>

        <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10'>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className='w-6 h-10 border-2 border-white/50 rounded-full flex justify-center'
          >
            <div className='w-1 h-3 bg-white/70 rounded-full mt-2'></div>
          </motion.div>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className='py-20 px-6 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-5xl tracking-wider mb-4 font-light'>
              WHY CHRONOLUX
            </h2>
            <p className='text-gray-600 text-lg'>Excellence in every detail</p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            {[
              {
                icon: Shield,
                title: 'AUTHENTICATED',
                desc: 'Every timepiece verified by certified experts',
              },
              {
                icon: Award,
                title: 'PREMIUM QUALITY',
                desc: 'Only the finest luxury watches in our collection',
              },
              {
                icon: Clock,
                title: 'LIFETIME SUPPORT',
                desc: 'Dedicated service for your investment',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className='text-center'
              >
                <div className='inline-flex items-center justify-center w-16 h-16 mb-6 border-2 border-black'>
                  <item.icon className='w-8 h-8' />
                </div>
                <h3 className='text-xl tracking-wider mb-3 font-semibold'>
                  {item.title}
                </h3>
                <p className='text-gray-600'>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Featured Collection Section */}
      <section className='py-20 px-6 bg-white'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-5xl tracking-wider mb-4 font-light'>
              FEATURED COLLECTION
            </h2>
            <p className='text-gray-600 text-lg'>
              Handpicked masterpieces from our curated selection
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {featuredWatches.map((watch, index) => (
              <motion.div
                key={watch._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='group'
              >
                <Link to={`/product/${watch._id}`} className='block'>
                  {/* Image Container */}
                  <div className='relative overflow-hidden bg-gray-100 aspect-4/5 mb-4'>
                    {watch.condition && (
                      <div className='absolute top-4 right-4 z-10 bg-black/80 text-white px-3 py-1 text-xs tracking-wider'>
                        {watch.condition}
                      </div>
                    )}

                    <img
                      src={watch.image}
                      alt={`${watch.name} ${watch.model || ''}`}
                      className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                    />

                    {/* Status Overlay */}
                    {watch.status !== 'Available' && (
                      <div className='absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center'>
                        <span className='text-white tracking-widest px-6 py-3 border-2 border-white text-sm font-semibold'>
                          {watch.status === 'Reserved'
                            ? 'RESERVED'
                            : watch.status.toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className='space-y-2'>
                    {/* Brand Name */}
                    <h3 className='text-lg font-semibold tracking-wide group-hover:text-gray-600 transition-colors'>
                      {watch.name}
                    </h3>

                    {/* Model */}
                    {watch.model && (
                      <p className='text-gray-600 tracking-wide'>
                        {watch.model}
                      </p>
                    )}

                    {/* Price */}
                    <p className='text-lg font-medium text-black'>
                      Rp {watch.price?.toLocaleString('id-ID')}
                    </p>

                    {/* Specifications Preview */}
                    {watch.specifications && (
                      <div className='flex gap-3 text-xs text-gray-500 pt-2'>
                        {watch.specifications.year && (
                          <span>{watch.specifications.year}</span>
                        )}
                        {watch.specifications.material && (
                          <span>• {watch.specifications.material}</span>
                        )}
                        {watch.specifications.caseSize && (
                          <span>• {watch.specifications.caseSize}</span>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className='text-center mt-12'>
            <Link
              to='/products'
              className='inline-flex items-center gap-2 border-2 border-black px-8 py-3 hover:bg-black hover:text-white transition-all duration-300 tracking-wider font-semibold'
            >
              VIEW ALL WATCHES
              <ChevronRight className='w-5 h-5' />
            </Link>
          </div>
        </div>
      </section>

      {/* New vs Pre-Owned Section */}
      <section className='py-20 px-6 bg-black text-white'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <Link
              to='/products?condition=new'
              className='group relative h-96 bg-black flex items-center justify-center border border-gray-800 hover:border-gray-600 transition-all duration-500'
            >
              <div className='text-center px-6'>
                <h3 className='text-5xl md:text-6xl tracking-[0.3em] mb-4 font-light group-hover:tracking-[0.35em] transition-all duration-500'>
                  NEW
                </h3>
                <p className='text-gray-300 text-lg tracking-wide'>
                  Never Worn • Factory Sealed
                </p>
              </div>
            </Link>

            {/* PRE-OWNED Section */}
            <Link
              to='/products?condition=pre-owned'
              className='group relative h-96 bg-black flex items-center justify-center border border-gray-800 hover:border-gray-600 transition-all duration-500'
            >
              <div className='text-center px-6'>
                <h3 className='text-5xl md:text-6xl tracking-[0.3em] mb-4 font-light group-hover:tracking-[0.35em] transition-all duration-500'>
                  PRE-OWNED
                </h3>
                <p className='text-gray-300 text-lg tracking-wide'>
                  Mint Condition • Certified Authentic
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className='bg-gray-900 text-white py-16 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-8'>
            <h2 className='text-3xl tracking-widest mb-4 font-light'>
              CHRONOLUX
            </h2>
            <p className='text-gray-400 text-lg mb-6'>
              Your destination for exceptional timepieces
            </p>
          </div>

          <div className='border-t border-gray-800 pt-8 text-center'>
            <p className='text-sm text-gray-500'>
              © 2024 ChronoLux. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
