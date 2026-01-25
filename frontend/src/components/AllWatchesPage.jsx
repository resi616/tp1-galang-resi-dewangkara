import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AllWatchesPage() {
  const [watches, setWatches] = useState([]);
  const [filteredWatches, setFilteredWatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedCondition, setSelectedCondition] = useState('Semua');
  const [selectedPriceRange, setSelectedPriceRange] = useState('Semua');

  // Fetch ALL products dari backend
  useEffect(() => {
    const fetchWatches = async () => {
      try {
        const response = await axios.get(
          'https://tp1-galang-resi-dewangkara.vercel.app/api/products',
        );
        setWatches(response.data);
        setFilteredWatches(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Gagal mengambil data produk:', error);
        setLoading(false);
      }
    };
    fetchWatches();
  }, []);

  // Apply Filters
  useEffect(() => {
    let filtered = [...watches];

    // Filter by Condition
    if (selectedCondition !== 'Semua') {
      if (selectedCondition === 'Baru') {
        filtered = filtered.filter(
          (watch) =>
            watch.condition === 'Never Worn' ||
            watch.condition === 'Factory Sealed',
        );
      } else if (selectedCondition === 'Pre-Owned') {
        filtered = filtered.filter(
          (watch) =>
            watch.condition === 'Mint Condition' ||
            watch.condition === 'Certified Authentic',
        );
      }
    }

    // Filter by Price Range
    if (selectedPriceRange !== 'Semua') {
      filtered = filtered.filter((watch) => {
        const price = watch.price;
        switch (selectedPriceRange) {
          case 'Di bawah Rp 200 Juta':
            return price < 200000000;
          case 'Rp 200 - 500 Juta':
            return price >= 200000000 && price < 500000000;
          case 'Rp 500 Juta - 1 Miliar':
            return price >= 500000000 && price < 1000000000;
          case 'Di atas Rp 1 Miliar':
            return price >= 1000000000;
          default:
            return true;
        }
      });
    }

    setFilteredWatches(filtered);
  }, [selectedCondition, selectedPriceRange, watches]);

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-xl tracking-wider'>Loading...</div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header Section  */}
      <section className='bg-white pt-28 py-16 px-6'>
        <div className='max-w-7xl mx-auto'>
          <h1 className='text-5xl md:text-6xl font-light tracking-wider mb-4'>
            ALL WATCHES
          </h1>
          <p className='text-gray-600 text-lg'>
            {filteredWatches.length} jam tangan tersedia
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className='py-12 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-4 gap-8'>
            {/* Sidebar Filters */}
            <aside className='lg:col-span-1'>
              {/* Kondisi Filter - NEW/PRE-OWNED */}
              <div className='bg-white p-6 mb-6'>
                <h3 className='text-lg font-semibold tracking-wide mb-4 pb-3 border-b'>
                  KONDISI
                </h3>
                <div className='space-y-3'>
                  {['Semua', 'Baru', 'Pre-Owned'].map((condition) => (
                    <label
                      key={condition}
                      className='flex items-center gap-3 cursor-pointer group'
                    >
                      <input
                        type='radio'
                        name='condition'
                        value={condition}
                        checked={selectedCondition === condition}
                        onChange={(e) => setSelectedCondition(e.target.value)}
                        className='w-5 h-5 accent-black cursor-pointer'
                      />
                      <span className='text-gray-700 group-hover:text-black transition-colors'>
                        {condition}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className='bg-white p-6'>
                <h3 className='text-lg font-semibold tracking-wide mb-4 pb-3 border-b'>
                  RENTANG HARGA
                </h3>
                <div className='space-y-3'>
                  {[
                    'Semua',
                    'Di bawah Rp 200 Juta',
                    'Rp 200 - 500 Juta',
                    'Rp 500 Juta - 1 Miliar',
                    'Di atas Rp 1 Miliar',
                  ].map((range) => (
                    <label
                      key={range}
                      className='flex items-center gap-3 cursor-pointer group'
                    >
                      <input
                        type='radio'
                        name='priceRange'
                        value={range}
                        checked={selectedPriceRange === range}
                        onChange={(e) => setSelectedPriceRange(e.target.value)}
                        className='w-5 h-5 accent-black cursor-pointer'
                      />
                      <span className='text-gray-700 group-hover:text-black transition-colors text-sm'>
                        {range}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className='lg:col-span-3'>
              {filteredWatches.length === 0 ? (
                <div className='bg-white p-12 text-center'>
                  <p className='text-gray-500 text-lg'>
                    Tidak ada produk yang sesuai dengan filter
                  </p>
                </div>
              ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {filteredWatches.map((watch, index) => (
                    <motion.div
                      key={watch._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className='group bg-white overflow-hidden'
                    >
                      <Link to={`/product/${watch._id}`} className='block'>
                        <div className='relative overflow-hidden bg-black aspect-[4/5]'>
                          {/* Condition Badge */}
                          {watch.condition && (
                            <div className='absolute top-4 right-4 z-20 bg-black/90 text-white px-4 py-2 text-xs tracking-wider border border-white/20'>
                              {watch.condition}
                            </div>
                          )}

                          {/* Product Image */}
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
                        <div className='p-4 space-y-2'>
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

                          {/* Reference */}
                          {watch.reference && (
                            <p className='text-sm text-gray-500'>
                              {watch.reference}
                            </p>
                          )}

                          {/* Price */}
                          <p className='text-lg font-medium text-black pt-2'>
                            Rp {watch.price?.toLocaleString('id-ID')}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AllWatchesPage;
