import React from 'react';
import { PiTrademarkRegisteredLight } from "react-icons/pi";
import { Link } from 'react-router';

const SingleDocCard = ({aDoc}) => {
  
    const {image,experience,name,education,registrationNumber, id, } = aDoc || {}

    return (
        <div className=' bg-[#FFFFFF] p-3  sm:p-3 md:p-4 lg:p-6 flex flex-col justify-center items-start gap-3.5 rounded-2xl shadow-2xl'>
            <div className='font-jakarta'>
                <img className='rounded-2xl shadow-2xl w-[320px] sm:w-[347px] h-[248px] object-cover rounded-t' src={image} alt="" />
                <div className='flex flex-row pt-4 gap-4 justify-start text-center items-center text-[14px] font-medium'>
                    <div className="rounded-full border py-2 px-4 text-[#09982F]"
                                style={{
                                    borderColor: 'rgba(9, 152, 47, 0.2)',
                                    background: 'rgba(9, 152, 47, 0.1)'
                                }}><p>Available</p>
                        </div>
                    <div className="py-2 px-4 box-border border rounded-full"style={{borderColor: 'rgba(23, 106, 229, 0.2)',background: 'rgba(23, 106, 229, 0.1)'}}>
                        <p className='text-[#176AE5]'>{experience} of Experience</p>
                    </div>
                </div>
            </div>
            <h1 className='text-2xl font-extrabold'>{name}</h1>
            <p className='text-lg font-medium'>{education}</p>
            <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
            <div className='flex justify-center items-center gap-3'>
                <PiTrademarkRegisteredLight className='w-5 h-5'/>
                <p className='text-lg font-medium text-[#0F0F0FB3]'>Reg No: {registrationNumber}</p>
            </div>
 
            <div className=' w-full'>
                <Link to={`/details/${id}`}><button className="rounded-xl w-full sm:rounded-xl md:rounded-2xl lg:rounded-3xl border text-[#176AE5] font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:py-3 px-5">View Details</button></Link>
            </div>

            

             

            
            
        </div>
    );
};

export default SingleDocCard;