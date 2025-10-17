import React, { useEffect, useState } from "react";
import { GiSteeringWheel } from "react-icons/gi";
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { MdOutlineChair } from "react-icons/md";
import busSeatData from "../busSeatData/SeatData";
import { Link } from "react-router-dom";
const Seat = ({onSeatSelect}) => {
  const [selectSeat, setSelectSeat] = useState([]);
  const [showError, setShowError] = useState(false);

  const handleSeatClick = (seatId) => {
    const selectSeats = busSeatData.find((seat) => seat.id === seatId); // if seat booked - disable
    if (selectSeat.status === "booked") {
      return;
    }

    // available seat - select
    setSelectSeat((prevSeats) => {
      if (prevSeats.includes(seatId)) {
        return prevSeats.filter((seat) => seat !== seatId);
      } else {
        // more than 10 seat show error
        if (prevSeats.length >= 10) {
          setShowError(true);

          return prevSeats;
        } else {
          return [...prevSeats, seatId];
        }
      }
    });
  };

  useEffect(() => {
    if (showError) {
      const timer = setTimeout(() => {
        setShowError(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [showError]);
    
    useEffect(() => {
        if (onSeatSelect) {
            onSeatSelect(selectSeat)
        }
    },[selectSeat,onSeatSelect])

  // Seat status
  const getSeatName = (seat) => {
    if (seat.status === "booked") {
      return "text-red-600 bg-red-100 border border-red-400 cursor-not-allowed";
    }
    if (selectSeat.includes(seat.id)) {
      return "text-yellow-600 bg-yellow-100 border border-yellow-500 cursor-pointer"; // selected seat
    }
    return "text-neutral-600 bg-white border border-neutral-400 hover:border-blue-400 hover:bg-blue-50 cursor-pointer"; // available seat
  };

  return (
    <div className="w-full grid grid-cols-5 gap-10">
      <div className="col-span-3 w-full flex items-center justify-center shadow-sm rounded-xl p-4 border border-neutral-200">
        <div className="w-full space-y-7">
          <p className="text-base text-neutral-600 font-medium text-center">
            Select your Seats
          </p>

          <div className="w-full flex items-stretch gap-x-1.5 mb-24">
            <div className="w-10 h-fit">
              <GiSteeringWheel className="text-3xl mb-7  text-red-600 -rotate-90" />
            </div>

            {/* Seats */}
            <div className="flex flex-col items-center border-l border-dashed border-neutral-700 h-30 pl-7">
              <div className="flex-1 space-y-5">
                <div className="w-full h-auto grid grid-cols-9 gap-x-5 justify-end">
                  {busSeatData.slice(0, 9).map((seat) => (
                    <div
                      key={seat.id}
                      className="flex items-center gap-x-0"
                      onClick={() => handleSeatClick(seat.id)}
                    >
                      <h6 className="text-base text-neutral-600 font-bold">
                        {seat.id}
                      </h6>
                      <MdOutlineChair
                        className={`text-3xl -rotate-90  ${getSeatName(seat)}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="w-full h-auto grid grid-cols-9 gap-x-5 justify-end mb-9 ">
                  {busSeatData.slice(9, 18).map((seat) => (
                    <div
                      key={seat.id}
                      className="flex items-center gap-x-0"
                      onClick={() => handleSeatClick(seat.id)}
                    >
                      <h6 className="text-base text-neutral-600 font-bold">
                        {seat.id}
                      </h6>
                      <MdOutlineChair
                        className={`text-3xl -rotate-90  ${getSeatName(seat)}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="w-full h-auto grid grid-cols-9 gap-x-5 justify-end ">
                  <div className="col-span-9"></div>
                  {busSeatData.slice(18, 27).map((seat) => (
                    <div
                      key={seat.id}
                      className="flex items-center gap-x-0"
                      onClick={() => handleSeatClick(seat.id)}
                    >
                      <h6 className="text-base text-neutral-600 font-bold">
                        {seat.id}
                      </h6>
                      <MdOutlineChair
                        className={`text-3xl -rotate-90  ${getSeatName(seat)}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="w-full h-auto grid grid-cols-9 gap-x-5 justify-end">
                  {busSeatData.slice(27, 36).map((seat) => (
                    <div
                      key={seat.id}
                      className="flex items-center gap-x-0"
                      onClick={() => handleSeatClick(seat.id)}
                    >
                      <h6 className="text-base text-neutral-600 font-bold">
                        {seat.id}
                      </h6>
                      <MdOutlineChair
                        className={`text-3xl -rotate-90  ${getSeatName(seat)}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex items-center justify-center gap-6 border-t border-neutral-300  pt-5">
            <div className="flex items-center gap-x-2">
              <MdOutlineChair className="text-xl text-neutral-500 -rotate-90" />
              <p className="text-sm text-neutral-500 font-medium">Available</p>
            </div>

            <div className="flex items-center gap-x-2">
              <MdOutlineChair className="text-xl text-red-600 -rotate-90" />
              <p className="text-sm text-neutral-500 font-medium">Booked</p>
            </div>

            <div className="flex items-center gap-x-2">
              <MdOutlineChair className="text-xl text-yellow-600 -rotate-90" />
              <p className="text-sm text-neutral-500 font-medium">Selected</p>
            </div>

            <div className="flex items-center gap-x-2">
              <RiMoneyRupeeCircleLine className="text-xl text-neutral-500 " />
              <p className="text-sm text-neutral-500 font-medium">MRP. 1650</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-2 w-full space-y-5 bg-neutral-50 rounded-xl py-4 px-6 border border-neutral-200 shadow-sm ">
        <h1 className="text-2xl font-semibold text-neutral-400">
          Selected Seats
        </h1>
        {selectSeat.join(" ")}

        {showError && (
          <div className="text-red-600 font-medium text-sm">
            You can only select up to 10 seats.
          </div>
        )}
        <p className="font-bold mt-4">
          Total Seats : <span className="font-light"> {selectSeat.length}</span>{" "}
              </p>
              
              <p className="font-bold">Price : <span className="font-light"> MRP. {selectSeat.length * 1650}</span> </p>

      </div>
      {/* 
          <div className='col-span-2 w-full space-y-5 bg-neutral-50 rounded-xl py-4 px-6 border border-neutral-200 shadow-sm'>
              <div className='w-full space-y-2'>
                  <div className='w-full flex items-center justify-between'>
                      <h1 className='text-lg text-neutral-600 font-medium'>
                          Your Destination
                      </h1>

                      <li className='text-sm text-red-600 font-normal'>Change Route</li>
                  </div>
              </div>  
            
              <div className='w-full space-y-2'>
                 
              </div>  
            
              <div className='w-full space-y-2'>
              </div>  
            
              <div className='w-full space-y-2'></div>  
          </div> */}
    </div>
  );
};

export default Seat;
