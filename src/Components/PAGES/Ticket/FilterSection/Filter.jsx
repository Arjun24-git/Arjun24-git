import React from 'react'

const Filter = () => {
  return (
    <div className='ml-3'>
          <h1 className='text-xl text-neutral-700 font-semibold'>
              Apply Filters
      </h1>

          <div className='text-xl text-neutral-700 font-semibold border rounded border-neutral-300 w-50 px-3 py-2 space-y-2'>
              <h1>Bus Types</h1>
              <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='ac' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="ac" className='text-sm text-neutral-600 font-normal cursor-pointer'>AC <span className='text-xs text-neutral-600'></span></label>
              </div>
              <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='tourist-ac' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="tourist-ac" className='text-sm text-neutral-600 font-normal cursor-pointer'>Tourist-AC <span className='text-xs text-neutral-600'>{10}</span></label>
              </div>
              <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='Non-AC' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="Non-AC" className='text-sm text-neutral-600 font-normal cursor-pointer'>Non-AC <span className='text-xs text-neutral-600'></span></label>
              </div>
              <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='luxury' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="ac" className='text-sm text-neutral-600 font-normal cursor-pointer'>Tourist-AC Deluxe <span className='text-xs text-neutral-600'>{10}</span></label>
              </div>
          </div>

          <div className='text-xl text-neutral-700 font-semibold border rounded border-neutral-300 w-50 px-3 py-2 space-y-2 mt-2'>
              <h1 className=''>Bus Luxuries</h1>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='internet' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="internet" className='text-sm text-neutral-600 font-normal cursor-pointer'> Internet/Wifi</label>
              </div>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='acair' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="ac" className='text-sm text-neutral-600 font-normal cursor-pointer'> AC</label>
              </div>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='bottle' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="bottles" className='text-sm text-neutral-600 font-normal cursor-pointer'> Water Bottles</label>
              </div>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='TV' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="TV" className='text-sm text-neutral-600 font-normal cursor-pointer'> TV</label>
              </div>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='charging' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="charging" className='text-sm text-neutral-600 font-normal cursor-pointer'> Charging Ports</label>
              </div>
                <div className='w-full flex items-center gap-2 '>
                  <input type="checkbox" id='fan' className='h-3.5 w-3.5 border border-neutral-300 text-neutral-300 cursor-pointer' />
                  <label htmlFor="fan" className='text-sm text-neutral-600 font-normal cursor-pointer'> Fan</label>
              </div>
          </div>
    </div>
  )
}

export default Filter
