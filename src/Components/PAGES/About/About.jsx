import React from "react";
import { motion } from "framer-motion";
import Aboutlist from "./Aboutlist";
import TopLay from "../../LayOut/TopLay";
const About = () => {
  const variants = {
    hidden: { opacity: 0, y: -800 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div>
      <TopLay bgImg={"https://www.abhibus.com/img/abhibus-about-banner.png"} />
    {/* // <motion.div
    //   className=" w-full flex-1 h-fit bg-[url(https://www.abhibus.com/img/abhibus-about-banner.png)] bg-cover bg-no-repeat bg-top relative"
    //   initial="hidden"
    //   animate="visible"
    //   exit="hidden"
    //   variants={variants}
      // transition={{ duration: 0.85, ease: "easeInOut" }}
    // > */}
      <div className="text-center py-2 tracking-wider pb-7">
        <motion.h1
          initial={{ opacity: 0, y: -800 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -800 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-5xl text-neutral-800 font-bold"
        >
          About Page
        </motion.h1>
      
       
      
          <motion.p className="lg:w-[70%] font-semibold mx-50 pt-2 md:w-[100%] md:m-auto sm:w-[100%] sm:m-auto"
          initial={{ opacity: 0, y: -800 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -800 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          Our bus booking platform is built to simplify your travel experience
          by making it easy, affordable, and reliable. Whether you're planning a
          short trip or a long journey, we offer a seamless way to search
          routes, select your preferred seats, and book tickets securely — all
          in just a few clicks. With real-time seat availability, secure payment
          options, and a growing network of trusted bus operators, we're here to
          ensure your journey is smooth from start to finish. Your comfort and
            convenience are at the heart of everything we do.
        </motion.p>
      </div>
        <Aboutlist/>
    {/* // </motion.div> */}
    </div>
  );
};

export default About;
