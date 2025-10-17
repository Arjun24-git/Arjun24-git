import React, { useState } from 'react'
import {motion} from 'framer-motion'
import Search from './Search/Search'
const Hero = () => {
  

    const variants = {
        hidden: {opacity:0, y:-800 },
        visible: { opacity: 1, y: 0 }
    }
 
 

  return (
      <motion.div
          className=' w-full flex-1 h-screen bg-[url("./assets/LandingMain.avif")] bg-cover bg-no-repeat bg-top relative'
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={variants}
          transition={{ duration:0.85, ease:"easeInOut"}}
      >
          <div className='text-center py-2 space-y-2'>
              <motion.p
                  initial={{ opacity: 0, y: -800 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -800 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
              >
                  Get Your Bus Tickets
              </motion.p >

              <motion.h1  
                  initial={{ opacity: 0, y: -800 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -800 }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  className='text-5xl text-neutral-800 font-bold'  
              >
                  Find the Bus for you
              </motion.h1>

              <Search/>
           </div>
    </motion.div>
  )
}

export default Hero
