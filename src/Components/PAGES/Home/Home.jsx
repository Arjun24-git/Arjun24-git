import React from 'react'
import Hero from './Hero/Hero'
import Service from './Services/Service'
import TopSearch from './TopSearch/TopSearch'

const Home = () => {
  return (
    <div className='space-y-10 w-full min-h-screen '>
          <Hero />
          
          <Service />
          
          <TopSearch/>
    </div>
  )
}

export default Home
