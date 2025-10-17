import React from "react";
import { motion } from "framer-motion";
const TopLay = ({ bgImg, title }) => {
  const variants = {
    hidden: { opacity: 0, y: -800 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <motion.div
      className={`w-full h-70 bg-cover bg-no-repeat bg-center relative `}
      style={{ backgroundImage: `url(${bgImg})` }}
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={variants}
      transition={{ duration: 0.85, ease: "easeInOut" }}
      >
          
  <div className="absolute top-0 left-0 w-full h-full pb-10 pt-[9ch] bg-gradient-to-b from-neutral-200/90 via-neutral-500/60 to-neutral-900/70 flex items-center flex-col gap-3">
      <motion.h1
        initial={{ opacity: 0, y: -800 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -800 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="text-5xl text-neutral-800 font-bold"
      >
        {title}
              </motion.h1>
  </div>
    </motion.div>
  );
};

export default TopLay;
