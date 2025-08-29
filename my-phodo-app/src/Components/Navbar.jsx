import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='bg-[#EFEFEF]'>
                 <div className="navbar  sm:w-9/10 mx-auto  pb-6 font-jakarta flex flex-row justify-between">
  <div className="flex justify-center text-center items-center">
    
    <img className='w-12 h-12 w-6'  src='/logo.png' alt="" />
    <button className="btn btn-ghost sm:text-xl md:text-2xl lg:text-4xl font-extrabold">Phudu</button>
    
  </div>
  <div className="navbar-center flex">
    <ul className="menu menu-horizontal px-1 sm:xl lg:text-2xl font-medium sm:gap-5 lg:gap-10 sm:flex-row justify-center items-center flex-col">
      
      <NavLink to={'/'}  className={({ isActive }) =>isActive? "border-b-2 border-blue-600 pb-1" : "pb-1"
  } >Home</NavLink>
      <NavLink to={'/bookings'} className={({ isActive }) =>isActive? "border-b-2 border-blue-600 pb-1" : "pb-1"
  }>My-Bookings</NavLink>
      <NavLink to={'/blogs'}>Blogs</NavLink>
      <NavLink to={'/contact'}>Contact Us</NavLink>
      
    
      
    </ul>
    
    
  
  </div>
  <button className="p-2 rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">Emergency</button>
  
                </div>
        </div>
    );
};

export default Navbar;