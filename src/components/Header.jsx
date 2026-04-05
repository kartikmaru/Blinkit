import React from 'react'
import { IoCaretDownSharp } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
  return (
    <header className='border-b border-gray-200 px-3 block lg:flex items-center'>
        <div className='hidden lg:block text-amber-300 text-4xl font-extrabold border-r py-5 pr-7 pl-4 border-gray-200 h-full' >blink<span className='text-green-500'>it</span></div>

        <div className='flex flex-col ml-10 mt-3 lg:mt-0'>
          <span className='font-bold text-lg'>
            Delivery in 17 minutes
          </span>
          <div className='flex items-center text-sm'>
            RQM6+GP5, Sumer Nagar, Sang.....
            <IoCaretDownSharp />
          </div>
        </div>
        <div className='flex bg-gray-100 rounded-xl items-center px-3 py-3 gap-2 text-lg flex-1 lg:ml-10 mt-5 lg:mt-0'>
          <FiSearch />
          <input placeholder='Search "bread"' type="text" className='w-full outline-0 text-sm' />
        </div>
        <div className=' hidden lg:flex items-center gap-10 mx-9'>
          <div className='flex gap-2 items-center text-lg'>
            Account <IoCaretDownSharp />
          </div>
          <div>
            <button className='flex bg-gray-200 text-white items-center font-bold px-3 py-3.5 rounded-lg gap-2'><FaShoppingCart />My Cart</button>
          </div>
        </div>
      </header>
  )
}
