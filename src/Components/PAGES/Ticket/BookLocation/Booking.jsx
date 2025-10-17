import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import BusList from '../BusList';
const Booking = ({ searchState, setSearchState }) => {
  const [busList, setBusList] = useState([]);
  const [filteredBus, setFilteredBus] = useState(null);

  const fetchBus = async () => {
    try {
      const res = await fetch('/busList.json'); // Must be in public folder
      const data = await res.json();
      setBusList(data);
    } catch (error) {
      console.error("Error fetching bus data:", error);
    }
  };

  useEffect(() => {
    fetchBus();
  }, []);

  // Get unique values for From and To dropdowns
  const uniqueFrom = [...new Set(busList.map(bus => bus.from))];
  const uniqueTo = [...new Set(busList.map(bus => bus.to))];

  const handleSearch = () => {
    const results = busList.filter(bus =>
      bus.from === searchState.from &&
      bus.to === searchState.to &&
      Array.isArray(bus.availableDates) &&
      bus.availableDates.includes(searchState.date)
    );
    setFilteredBus(results);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -800 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -800 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className='w-full bg-neutral-50/20 border-2 border-neutral-300 shadow-lg rounded-xl p-5 '
    >
      <div className='w-full flex items-center gap-4 justify-between flex-wrap '>
        {/* From */}
        <select
          className='w-[32%] h-14 border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 rounded-2xl'
          value={searchState.from}
          onChange={(e) =>
            setSearchState(prev => ({ ...prev, from: e.target.value }))
          }
        >
          <option value="">From</option>
          {uniqueFrom.map((from, index) => (
            <option key={index} value={from}>
              {from}
            </option>
          ))}
        </select>

        {/* To */}
        <select
          className='w-[32%] h-14 border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 rounded-2xl'
          value={searchState.to}
          onChange={(e) =>
            setSearchState(prev => ({ ...prev, to: e.target.value }))
          }
        >
          <option value="">To</option>
          {uniqueTo.map((to, index) => (
            <option key={index} value={to}>
              {to}
            </option>
          ))}
        </select>

        {/* Date Picker */}
        <div className='w-[32%] flex h-14 items-center border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 rounded-2xl'>
          <input
            type="date"
            className='w-full h-full border-none bg-transparent focus:outline-none'
            value={searchState.date}
            onChange={(e) =>
              setSearchState(prev => ({ ...prev, date: e.target.value }))
            }
          />
        </div>

        {/* Search Button */}
        <div className='flex items-center justify-center w-full'>
        <button
          className='mt-4 w-full sm:w-auto px-5 h-12 bg-red-600 hover:bg-transparent border-2 border-red-600 rounded-xl text-base font-medium text-white hover:text-red-600 transition-all '
          onClick={handleSearch}
        >
          <FaSearch className='inline mr-2' /> Search
          </button>
          </div>
      </div>

      {/* Results */}
      {filteredBus !== null && (
        <div className='mt-6 text-center'>
          <h3 className='text-lg font-semibold mb-2'>Available Buses:</h3>
          {filteredBus.length > 0 ? ( 
            <ul className='space-y-3'>
              {filteredBus.map((bus, index) => (
                <div key={index} className='border border-neutral-300 '>
                <li  className=' p-4 rounded-lg bg-white shadow-sm'>
                  <p className='font-bold text-lg'>{bus.name}</p>
                  <p>From: {bus.from} → To: {bus.to}</p>
                  <p>Departure: {bus.departure} | Arrival: {bus.arrival}</p>
                  <p>Price: {bus.price}</p>
                    <p>Date: {searchState.date}</p>
                    <div className='mt-2'>
                      <Link to={`/busbook/${bus.id || bus.name}`} className='bg-red-500 text-white px-2 py-2 rounded-2xl hover:bg-red-600'>Book</Link>
                      </div>
                  </li>
                  </div>
              ))}
            </ul>
          ) : (
            <p className='text-red-600'>No buses found for selected route and date.</p>
          )}
        </div>
      )}

      <div>

      </div>
    </motion.div>
  );
};

export default Booking;
