import React from "react";
import { FaWifi } from "react-icons/fa";
import { FaBottleWater } from "react-icons/fa6";
import { IoMdTv } from "react-icons/io";
import { GiCharging } from "react-icons/gi";
import { Link } from "react-router-dom";
const TopCard = ({ routeFrom, routeTo, timeDuration, price }) => {
  return (
    <div className="w-full rounded-xl p-5 border-2 border-neutral-300 space-y-10">
      <div className="space-y-3.5 w-full">
        <div className="space-y-0">
          <div className="w-full flex items-center justify-between">
            <p className="text-xs text-neutral-400 font-normal">From</p>
            <p className="text-xs text-neutral-400 font-normal">To</p>
          </div>

          <div className="w-full flex items-center justify-between gap-x-3">
            <h1 className="text-xl text-neutral-600 font-semibold">
              {routeFrom}
            </h1>
            <div className="flex-1 border-dashed border border-neutral-400 relative">
              <p className="absolute w-fit px-3 h-6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neutral-50 rounded-full flex items-center justify-center text-sm text-neutral-500 font-normal border-dashed border border-neutral-400">
                {timeDuration}
              </p>
            </div>
            <h1 className="text-xl text-neutral-600 font-semibold">
              {routeTo}
            </h1>
          </div>
        </div>

        <div className="w-full flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-x-1">
            <FaWifi className="w-3 h-3 text-neutral-600 font-normal" />
            <p className="text-s text-neutral-500">Internet</p>
          </div>
          <div className="flex items-center gap-x-1">
            <FaBottleWater className="w-3 h-3 text-neutral-600 font-normal" />
            <p className="text-s text-neutral-500">Snacks</p>
          </div>
          <div className="flex items-center gap-x-1">
            <IoMdTv className="w-3 h-3 text-neutral-600 font-normal" />
            <p className="text-s text-neutral-500">TV</p>
          </div>
          <div className="flex items-center gap-x-1">
            <GiCharging className="w-3 h-3 text-neutral-600 font-normal" />
            <p className="text-s text-neutral-500">Mobile Charging</p>
          </div>
        </div>
      </div>
      <div className="w-full flex items-center justify-between">
        <h1 className="text-xl text-neutral-700 font-semibold">Rs. {price}</h1>

        <Link to='/busTickets'><button className="w-fit px-5 h-full bg-red-600 hover:bg-transparent border-2 border-red-600 hover:border-red-600 rounded-xl text-base font-medium text-neutral-50 flex items-center gap-x-2 hover:text-red-600 ease-in-out duration-300">
          Reserve Seat
        </button></Link>
      </div>
    </div>
  );
};

export default TopCard;
