import React, { useContext, useState } from 'react'
import { FaBars, FaRegHeart } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import { CartContext } from '../context/CartContext';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ searchTerm, setSearchTerm }) => {
  const { cart } = useContext(CartContext)
  const [open, setOpen] = useState(false)
  const totalItems = cart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );
  const location = useLocation()
  const isCartPage = location.pathname === '/cart'

  return (
    <div className='max-w-8xl px-4 py-8'>
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${open ? "translate-x-0" :"-translate-x-full" 
          }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <button onClick={() => setOpen(false)}>✕</button>
        </div>

        <ul className="p-4 space-y-4">
          <li className="hover:text-blue-600 cursor-pointer">Liked Products</li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to='/about'>About</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to='/contact'>Contact</Link></li>
          <li className='w-full flex justify-around'>
            <button className='border py-2 px-6 rounded bg-gray-500 text-white'><Link to='/signin'>Signin</Link></button>
            <button className='border py-2 px-6 rounded bg-green-500 text-white'><Link to='/login'>Login</Link></button>
          </li>
        </ul>
      </div>
      <div className='flex justify-between items-center'>
        <div className='flex items-center'>
          <FaBars size={25} className='sm:hidden' onClick={() => setOpen(true)} />
          <Link to='/' className="text-3xl">Ecommerce</Link>
        </div>
        <div className={`flex gap-2 ${isCartPage ? "hidden" : ""} sm:block hidden`}>
          <input
            type="text"
            placeholder='Search item ...'
            disabled={isCartPage}
            className='border border-gray-400 px-2 rounded-lg w-75 h-10 mr-2'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className='bg-gray-800 py-2 px-4 rounded-lg text-white'>Search</button>
        </div>
        <div className="navigation">
          <ul className='flex gap-2 items-center'>
            <li className='hidden sm:block'><FaRegHeart size={25} /></li>
            <li className='relative'>
              <Link to='/cart'>
                <SlBasket size={25} /> {
                  cart == 0 ? null : <span className='absolute top-0 -translate-y-4 border-2 rounded-full w-7 h-7 bg-red-600 text-white'>{totalItems}</span>
                }
              </Link>
            </li>
            <li className='hidden sm:block'>
              <Link to='/login'>
                <CgProfile size={25} />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Header
