import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Navbar from './Components/NAVBAR/Navbar'
import Home from './Components/PAGES/Home/Home'
import About from './Components/PAGES/About/About'
import Footer from './Components/FOOTER/Footer'
import Ticket from './Components/PAGES/Ticket/Ticket'
import ServicePg from './Components/PAGES/Home/Services/ServicePg'
import BusList from './Components/PAGES/Ticket/BusList'
import ConfirmPage from './Components/PAGES/Submit Details/ConfirmPage'

function App() {
 

  return (
    <BrowserRouter>
      <Navbar/> 
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<ServicePg/> } />
        <Route path='/busTickets' element={<Ticket/> } />
        <Route path='/about' element={<About />} />
        <Route path="/busbook/:id" element={<BusList />} />
        <Route path='/confirmation' element={<ConfirmPage/> } />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
