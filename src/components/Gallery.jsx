import React from 'react'
import g1 from '../assets/images/g1.jpg'
import g2 from '../assets/images/g2.jpg'
import g3 from '../assets/images/g3.jpg'
import g4 from '../assets/images/g4.jpg'
import g5 from '../assets/images/g5.jpg'
import g6 from '../assets/images/g6.jpg'
import g7 from '../assets/images/g7.jpg'
import g8 from '../assets/images/g8.jpg'
import g9 from '../assets/images/g9.jpg'

const Gallery = () => {
  return (
    <div className='bg-[#F2E9E4] md:px-[13.5vw] flex flex-col items-center pt-4'>
      <h1 className='text-6xl text-[#4CA1A3] font-serif py-8'>Gallary</h1>
      <div className='bg-slate-100 flex flex-wrap justify-center gap-20 py-16'>
        <div className='w-[350px] h-auto'>
          <img src={g1} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g2} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g3} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g4} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g5} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g6} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g7} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g8} alt="" className='w-full h-full rounded-lg' />
        </div>
        <div className='w-[350px] h-auto'>
          <img src={g9} alt="" className='w-full h-full rounded-lg' />
        </div>
      </div>
    </div>
  )
}

export default Gallery