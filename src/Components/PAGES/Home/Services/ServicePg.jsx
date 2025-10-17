import React from 'react'
import {motion} from 'framer-motion'
import TopLay from '../../../LayOut/TopLay';
const ServicePg = () => {
  const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
};
  return (
    <div className='space-y-4'>
      <TopLay bgImg={"https://images.unsplash.com/photo-1572675339312-3e8b094a544d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} />
       <motion.h1  
                           initial={{ opacity: 0, y: -800 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -800 }}
                           transition={{ duration: 1, ease: "easeOut" }}
                           className='text-4xl text-neutral-800 font-bold text-center'  
                       >
                          Services
      </motion.h1>
      
      <motion.p
         initial={{ opacity: 0, y: -800 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -800 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        className='my-2 mx-10 text-center'
      >We make bus travel easy, reliable, and convenient. Whether you're planning a short trip or a long-distance journey, our platform allows you to search, compare, and book bus tickets in just a few clicks. With real-time seat availability, secure booking, and instant confirmation, you can travel with confidence. We partner with trusted bus operators to ensure safety, comfort, and timely service on every route. Start your journey with us today — because your next destination is just a booking away.
      </motion.p>

      <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
        className='grid md:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto mt-10 max-w-7xl p-6'>
        <div className='bg-neutral-200 shadow-md border border-neutral-100 rounded-2xl px-3 py-3 text-center'>
          <h3 className='text-2xl'>Online Seat Booking</h3>
          <p>Book your preferred seat with real-time seat layout and instant confirmation</p>
        </div>
        <div className='bg-neutral-200 shadow-md border border-neutral-100 rounded-2xl px-3 py-3 text-center'>
          <h3 className='text-2xl'>Wide Bus Routes</h3>
          <p>Travel across cities with multiple route options and flexible timings</p>
        </div>
        <div className='bg-neutral-200 shadow-md border border-neutral-100 rounded-2xl px-3 py-3 text-center '>
          <h3 className='text-2xl'>24/7 Support</h3>
          <p>We’re here to help you anytime with booking or travel-related queries.</p>
        </div>
        <div className='bg-neutral-200 shadow-md border border-neutral-100 rounded-2xl px-3 py-3 text-center mr-2'>
          <h3 className='text-2xl'>Secure Payment</h3>
          <p>Pay safely through UPI, cards, or net banking with 100% secure transactions</p>
        </div>
      </motion.div>
    </div>
  )
}

export default ServicePg
