import React from 'react'

const Navbar = () => {
  return (
    <div className=''>
      <div className='p-5 '>
        <div className='flex justify-between  m'>
        <h2 className='font-bold text-2xl cursor-pointer'>Faidat.Dev</h2>
        <div >
          <ul className='flex gap-4 justify-between'>
            <li className='font-bold text-lg cursor-pointer'>Home</li>
            <li className='font-bold text-lg cursor-pointer'>About</li>
            <li className='font-bold text-lg cursor-pointer'>Skills</li>
            <li className='font-bold text-lg cursor-pointer'>Project</li>
            <li className='font-bold text-lg cursor-pointer'>Contact</li>
          </ul>
        </div>
      </div></div>
      <hr className='text-gray-200' />
      
    </div>
  )
}

export default Navbar
