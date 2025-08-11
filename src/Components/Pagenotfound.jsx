import React from 'react'
import pnf from '../assets/pnf.gif'

function Pagenotfound() {
  return (
   <div className='flex items-center justify-center h-screen 'style={{ backgroundColor: '#f0f6f6ff' }}>
      <img src={pnf} alt="" className=" object-contain" height={400} />
    </div>
  )
}

export default Pagenotfound
