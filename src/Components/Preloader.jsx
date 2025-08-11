import React from 'react'
import preloader from '../assets/preloader.gif'

function Preloader() {
  return (
   <div className='flex items-center justify-center h-screen overflow-hidden'>
         <img src={preloader} alt="" className=" object-cover h-full w-full"  />
       </div>
  )
}

export default Preloader
