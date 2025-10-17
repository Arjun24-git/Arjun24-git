import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
const Footer = () => {
  return (
    <div className='w-full h-auto bg-neutral-950 py-12'>
          
          <div className='w-full grid grid-cols-5 gap-8'>
              <div className='col-span-2 space-y-4 md:pr-10 pr-0'>
                  <Link to={'/'} className='w-1/2 flex justify-center '>
                  <img src="https://static.vecteezy.com/system/resources/previews/022/052/454/large_2x/travel-bus-logo-template-with-white-background-suitable-for-your-design-need-logo-illustration-animation-etc-free-vector.jpg" alt="Logo" className='h-15 rounded-xl' /></Link>
                  <p className=' text-sm text-neutral-500 font-normal'>
                      Plan your journey with ease! Our online bus booking platform helps you find, compare, and reserve seats on buses across multiple routes. Enjoy a safe, comfortable, and affordable travel experience with real-time schedules, secure payments, and instant e-tickets. Book your seat today and travel hassle-free!
                  </p>

                   <div className='w-full flex items-center gap-x-5'>
                  <div className='flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-800/40 hover:bg-red-600 cursor-pointer ease-in-out duration-500 '>
                      <FaInstagram className='w-5 h-5 text-neutral-500' />
                  </div>
                  <div className='flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-800/40 hover:bg-red-600 cursor-pointer ease-in-out duration-500'>
                      <FaFacebook className='w-5 h-5 text-neutral-500' />
                  </div>
                  <div className='flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-800/40 hover:bg-red-600 cursor-pointer ease-in-out duration-500'>
                      <FaYoutube className='w-5 h-5 text-neutral-500'/>
                  </div>
                  <div className='flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-800/40 hover:bg-red-600 cursor-pointer ease-in-out duration-500'>
                      <BsTwitterX className='w-5 h-5 text-neutral-500'/>
                  </div>
              </div>
              </div>

              <div className='col-span-1 space-y-5'>
                  <h1 className='text-lg text-neutral-100 font-semibold'>Quick Links</h1>
                  <div className='space-y-2'>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>About Us</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>My Account</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>Tickets</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>Contact Us</li>
                    </div>
              </div>
              
              <div className='col-span-1 space-y-5'>
                   <h1 className='text-lg text-neutral-100 font-semibold'>Support Links</h1>
                  <div className='space-y-2'>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>Privacy Policy</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>Terms & Conditions</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>Help & Support</li>
                      <li className='block text-neutral-500 hover:text-neutral-300 font-normal ease-in-out duration-300 cursor-pointer'>FaQs</li>
                    </div>
              </div>
          </div>
          
          <div className='w-full h-px bg-neutral-800/50'></div>
    </div>
  )
}

export default Footer
