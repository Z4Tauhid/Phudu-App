import React from 'react';
import { NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";

import { IoLogoYoutube } from "react-icons/io";
import { RiLinkedinFill } from "react-icons/ri";

const Footer = () => {
    return (
        <div className='font-jakarta flex flex-col justify-center items-center gap-8 py-25'>
            <div className='flex justify-center text-center items-center'>
                <img  className='w-12 h-12' src='/logo.png' alt="" />
                <button className="btn btn-ghost sm:text-xl md:text-2xl lg:text-4xl font-extrabold">Phudu</button>
            </div>

            <div className='flex-col items-center sm:flex-row sm:textarea-xs md:textarea-sm lg:text-lg font-medium text-[#0F0F0FB3] flex justify-between gap-2 sm:gap-10 mx-auto'>
                <NavLink to={'/'}  className={({ isActive }) =>isActive? "border-b-2 border-blue-600 pb-1" : "pb-1"
  }>Home</NavLink>
                <NavLink to={'/bookings'} className={({ isActive }) =>isActive? "border-b-2 border-blue-600 pb-1" : "pb-1"
  }>My-Bookings</NavLink>
                <NavLink to={'/blogs'}>Blogs</NavLink>
                <NavLink>Contact Us</NavLink>
            </div>
            <hr className='w-6/10 mx-auto border border-[rgba(15,15,15,0.2)]'  />
            <div className='flex gap-6'>
                <FaFacebook className='w-9 h-9  text-[#006AFF]'/>
                <BsTwitterX className='w-9 h-9 p-1.5 bg-black text-white rounded-full'/>
            
            <RiLinkedinFill  className='w-9 h-9 p-1.5 bg-[#2489BE] text-white rounded-full'/>
            <IoLogoYoutube  className='w-9 h-9 p-1.5 bg-[#FF0000] text-white rounded-full'/>

            </div>
        </div>
    );
};

export default Footer;