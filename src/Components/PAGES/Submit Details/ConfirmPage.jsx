import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ConfirmPage = () => {
    const [booking, setbooking] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const data = localStorage.getItem("bookingConfirmation")
        if (data) {
            setbooking(JSON.parse(data))
        }
    }, [])
    
    if (!booking) {
        return (
            <div>
                <p className='text-3xl font-semibold'>No Booking Exist</p>
                <button className='bg-blue-400 text-white px-4 py-2 rounded' onClick={()=>navigate('/')}>Home</button>
            </div>
        )
    }
    return (
      
      <div className='text-center flex items-center justify-center'>
          <div className=' w-100 bg-neutral-100 border border-neutral-100 shadow-md py-3 space-y-4 my-6'>
          <h1 className='text-2xl mb-3 font-semibold'>Booking Confirmed</h1>
          <p className='font-semibold'>Bus: <span className='font-light'>{booking.busName}</span></p>
          <p className='font-semibold'>Route: <span className='font-light'>{booking.from} → {booking.to}</span></p>
          <p className='font-semibold'>Departure: <span className='font-light'>{booking.departure}</span></p>
          <p className='font-semibold'>Seats: <span className='font-light'>{booking.selectSeats.join(' ')}</span></p>
          <p className='font-semibold'>Price: ₹<span className='font-light'>{booking.price}</span></p>
          <Link to='/' className=' text-white px-2 py-2 rounded-2xl bg-blue-500 hover:bg-blue-700 duration-200'>Done</Link>
          </div>

          </div>
  )
}

export default ConfirmPage
