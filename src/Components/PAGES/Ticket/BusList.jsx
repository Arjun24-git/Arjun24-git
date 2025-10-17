import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Seat from './BusDetails/Seat/Seat';

const BusList = () => {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectSeats, setSelectSeats] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBus = async () => {
      try {
        const res = await fetch('/busList.json'); 
        const data = await res.json();

        //  Match by ID only
        const foundBus = data.find((b) => String(b.id) === id);

        setBus(foundBus || null);
        setLoading(false);
      } catch (error) {
        console.error('Error loading bus data:', error);
        setLoading(false);
      }
    };

    fetchBus();
  }, [id]);

  const handleConfirm = () => {
    if (selectSeats.length === 0) {
      alert("Please Select Seats")
      return
    }

    const confirmBooking = {
      busId: bus.id,
      busName: bus.name,
      from: bus.from,
      to: bus.to,
      departure: bus.departure,
      selectSeats: selectSeats,
      price: selectSeats.length*1650
    }
    localStorage.setItem('bookingConfirmation', JSON.stringify(confirmBooking))
    navigate('/confirmation')
  }

  if (loading) return <div className="p-6">Loading bus details...</div>;

  if (!bus) return <div className="p-6 text-red-600 font-semibold">❌ Bus not found</div>;

  return (
    <div className=" mx-auto p-6 bg-white rounded-lg shadow-md mt-6">
      <h1 className="text-2xl font-bold mb-4">{bus.name}</h1>
      <img src={bus.image} alt={bus.name} className="h-64 object-cover rounded-md mb-4" />
      <p className="mb-2"><strong>Description:</strong> {bus.description}</p>
      <p className="mb-2"><strong>Route:</strong> {bus.from} → {bus.to}</p>
      <p className="mb-2"><strong>Departure:</strong> {bus.departure} | <strong>Arrival:</strong> {bus.arrival}</p>
      <p className="mb-2"><strong>Price:</strong> {bus.price}</p>
      <p className="mb-2"><strong>Seats Available:</strong> {bus.numberOfSeats}</p>
   
      <div>
        <h2 className='text-2xl font-semibold'>Select Seats</h2>
        <Seat onSeatSelect={setSelectSeats } />
    </div>
      
      <div className="mt-6">
        <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 cursor-pointer" onClick={handleConfirm}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default BusList;
