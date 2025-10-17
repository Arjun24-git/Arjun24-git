import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from "react-icons/fa";
import { TbArrowsExchange } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";

const Search = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -800 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -800 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="w-full bg-neutral-50/20 border-2 border-neutral-300 shadow-lg rounded-xl p-5"
    >
      <div className="w-full flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* FROM/TO SECTION */}
        <div className="relative flex flex-col sm:flex-row gap-4 w-full md:w-2/3">
          {/* FROM */}
          <div className="flex-1 h-14 border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 flex items-center gap-x-2 rounded-2xl">
            <input
              type="text"
              placeholder="From"
              className="flex-1 h-full border-none bg-transparent focus:outline-none"
            />
            <FaMapMarkerAlt className="w-5 h-5 text-red-600" />
          </div>

          {/* TO */}
          <div className="flex-1 h-14 border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 flex items-center gap-x-2 rounded-2xl">
            <input
              type="text"
              placeholder="To"
              className="flex-1 h-full border-none bg-transparent focus:outline-none"
            />
            <FaMapMarkerAlt className="w-5 h-5 text-red-600" />
          </div>

          {/* Exchange button */}
          <button className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 px-2 py-2 rounded-full flex items-center justify-center bg-red-600 shadow-lg">
            <TbArrowsExchange className="w-6 h-6 text-white rotate-90 sm:rotate-0" />
          </button>
        </div>

        {/* DATE + SEARCH BUTTON */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-1/3">
          {/* Date input */}
          <div className="flex-1 h-14 w-full border border-neutral-300 bg-white text-base text-neutral-700 font-medium px-5 flex items-center gap-x-2 rounded-2xl">
            <input
              type="date"
              className="flex-1 h-full border-none bg-transparent focus:outline-none"
            />
          </div>

          {/* Search Button */}
          <button className="w-full sm:w-auto px-5 h-14 bg-red-600 hover:bg-transparent border-2 border-red-600 rounded-xl text-base font-medium text-white hover:text-red-600 transition duration-300 flex items-center justify-center gap-x-2">
            <FaSearch />
            Search
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Search;
