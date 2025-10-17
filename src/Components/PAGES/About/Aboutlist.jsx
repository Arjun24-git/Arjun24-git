import React from "react";
import {motion} from 'framer-motion'
const Aboutlist = () => {
    const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
};
  return (
    <motion.div
      variants={cardVariants}
          initial="hidden"
          animate="visible"className="bg-white ">
      <h2 className="w-full text-3xl font-semibold text-center mb-5">
        How it works </h2>
        
      <div className="grid lg:grid-cols-4 md:grid-cols-2 max-sm:grid-cols-1  my-4 leading-9 text-center gap-8 font-semibold">
      <p className="bg-neutral-200 rounded-2xl py-4 shadow-md">Search for your route by entering the source and destination.</p>

      <p className="bg-neutral-200 rounded-2xl py-4 shadow-md">Choose your seat from the interactive layout.</p>

      <p className="bg-neutral-200 rounded-2xl py-4 shadow-md">Pay securely using your preferred method.</p>

      <p className="bg-neutral-200 rounded-2xl py-4 shadow-md">Get your e-ticket instantly and you're ready to go!</p>
        </div>
           
     
      </motion.div>
  );
};

export default Aboutlist;
