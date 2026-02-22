import React from 'react'

const Banner = ({tittle, bgImage}) => {
  return (
    <div className=' h-[50vh] mt-25 flex justify-center items-center bg-center bg-cover relative'
    style={{backgroundImage:`url(${bgImage})`}}>

        <h2 data-aos="zoom-in" className='text-5xl text-zinc-800 bg-white p-5 rounded-xl font-bold z-10'>{tittle}</h2>
        <div className='bg-black/50 absolute inset-0'></div>

    </div>
  )
}

export default Banner