import React from 'react'
import Cards from './Service Card/Cards'
import { RiSecurePaymentFill } from "react-icons/ri";
import { RiRefund2Fill } from "react-icons/ri";
import { FaHeadset } from "react-icons/fa";
const Service = () => {
  return (
      <div className='space-y-12'>
          <div className='w-full items-center justify-center text-center'>
          <h1 className='text-3xl text-neutral-800 font-bold'>
              Our <span className='text-red-600'>Services</span>
              </h1>
          </div>

          <div className='w-full grid lg:grid-cols-3 gap-10 md:grid-cols-2 md:m-5 md:w-fit sm:grid-cols-1 sm:m-3 sm:w-fit'>
              <Cards icon={RiSecurePaymentFill} title={"Secure Payment"} desc={"Secure Payment for users to pay for their tickets"} />
              <Cards icon={RiRefund2Fill} title={"Refund Policy"} desc={"Offers options for the users to purchase refundable tickets with clear terms"} />
              <Cards icon={FaHeadset} title={"24/7 hours"} desc={"Get assistance anytime through chat, email or phone"} />
          </div>
    </div>
  )
}

export default Service
