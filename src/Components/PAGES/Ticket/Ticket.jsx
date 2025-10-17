import React, { useState } from 'react'
import TopLay from '../../LayOut/TopLay'
import { motion } from "framer-motion";
import Booking from './BookLocation/Booking';
import RangeSlider from '../../Range/RangeSlider';
import Filter from './FilterSection/Filter';
import TopCard from '../Home/TopSearch/TopCard/TopCard';
import TopSearch from '../Home/TopSearch/TopSearch';
const Ticket = () => {
    const [searchState, setSearchState] = useState({
        from: '',
        to: '',
        date: ""
    })

    // const fetchBus = async () => {
    //     try {
    //         const res = await fetch('/busAdv.json')
    //         const data = await res.json()
    //         setSearchState(data)
    //     } catch (error) {
    //         console.log("error",error);
            
    //     }
    // }
    // useEffect(() => {
    //     fetchBus()
    // },[])
  return (
      <div className='w-full space-y-12 pb-16'>
          
          <TopLay bgImg={"https://images.unsplash.com/photo-1726520948237-5b643ccaa9df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJ1cyUyMHNlYXRzfGVufDB8fDB8fHww"}
              title={ "Book Your Tickets"} />
      
          <div className='space-y-5 w-full bg-neutral-50 flex flex-col py-4 justify-center items-center sticky top-0 z-30'>
              <motion.h1
                  initial={{ opacity: 0, y: -800 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -800 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
                  className="text-3xl text-neutral-800 font-bold">
                  Change In Routes?
              </motion.h1>
          </div>

          <div>
              <Booking searchState={searchState} setSearchState={setSearchState} />
          </div>

          <div className='w-full h-auto grid gird-cols-4 gap-6 relative'>
              <div className='col-span-1'>
                  {/* <RangeSlider/> */}
              </div>

              <div className='col-span-1'>
                  <Filter className="space-y-4 sticky top-52 z-20"/>
              </div>
          
          </div>
    </div>
  )
}

export default Ticket
