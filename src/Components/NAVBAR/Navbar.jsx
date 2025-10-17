// Navbar.jsx

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdAccountCircle } from 'react-icons/md';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-5 py-3 flex justify-between items-center relative z-20">
      {/* Logo */}
      <div>
        <img
          src="https://static.vecteezy.com/system/resources/previews/022/052/454/large_2x/travel-bus-logo-template-with-white-background-suitable-for-your-design-need-logo-illustration-animation-etc-free-vector.jpg"
          alt="Logo"
          className="h-12"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-10 font-semibold">
        <li>
          <Link to="/" className="hover:text-red-600 ">Home</Link>
        </li>
        <li>
          <Link to="/services" className="hover:text-red-600">Services</Link>
        </li>
        <li>
          <Link to="/busTickets" className="hover:text-red-600">Tickets</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-red-600">About</Link>
        </li>
      </ul>

      {/* Account Icon */}
      <div className="hidden md:block">
        <button className="bg-red-600 text-white px-3 py-2 rounded-full">
          <MdAccountCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden z-30">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden z-10">
          <ul className="flex flex-col items-center py-4 space-y-4 font-semibold">
            <li onClick={() => setIsOpen(false)}>
              <Link to="/">Home</Link>
            </li>
            <li onClick={() => setIsOpen(false)}>
              <Link to="/services">Services</Link>
            </li>
            <li onClick={() => setIsOpen(false)}>
              <Link to="/busTickets">Tickets</Link>
            </li>
            <li onClick={() => setIsOpen(false)}>
              <Link to="/about">About</Link>
            </li>
            <button className="bg-red-600 text-white px-3 py-2 rounded-full mt-2">
              <MdAccountCircle className="w-5 h-5" />
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
