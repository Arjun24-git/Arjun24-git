import React from 'react'
import TopCard from './TopCard/TopCard'

const TopSearch = () => {
  return (
    <div className='space-y-12 pb-10'>
          <div className='w-full items-center justify-center text-center'>
              <h1 className='text-3xl text-neutral-800 font-bold'>
                  Top Search <span className='text-red-600'>Routes</span>
              </h1>
          </div>
          
          <div className='w-full grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5'>
              <TopCard routeFrom={'Loaction 1'} routeTo={"Location 2"} timeDuration={"8Hrs"} price={"2000"}/>
              <TopCard routeFrom={'Loaction 1'} routeTo={"Location 3"} timeDuration={"18Hrs"} price={"2000"}/>
              <TopCard routeFrom={'Loaction 3'} routeTo={"Location 2"} timeDuration={"5Hrs"} price={"2000"}/>
              <TopCard routeFrom={'Loaction 2'} routeTo={"Location 1"} timeDuration={"7Hrs"} price={"2000"}/>
              <TopCard routeFrom={'Loaction 0'} routeTo={"Location 2"} timeDuration={"5Hrs"} price={"2000"}/>
              <TopCard routeFrom={'Loaction 0'} routeTo={"Location 3"} timeDuration={"8Hrs"} price={"2000"}/>
             
          </div>
    </div>
  )
}

export default TopSearch
