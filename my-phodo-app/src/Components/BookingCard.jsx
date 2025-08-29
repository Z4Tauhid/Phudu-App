import React from 'react';


const BookingCard = ({myBooking, handleRemove}) => {
    
   
    const {name, education, consultation_fee, id} = myBooking

    

    return (
        
        <div className=' p-4 font-jakarta bg-[#FFFFFF] flex flex-col gap-4 shadow-2xl rounded-2xl sm:p-4 md:p-6 lg:p-8'>
            
            <div className='flex justify-between  w-full '>
                <div>
                <p className='text-lg font-bold' >{name}</p>
                <p className='text-lg font-medium text-[#0F0F0F99]'>{education}</p>

            </div>
            <div>
                <p className='text-lg font-medium text-[#0F0F0F99]'>Appointment Fee : {consultation_fee} Taka+Vat</p>

            </div>

            </div>
            <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
            <button onClick={()=>handleRemove(id)}  className="font-semibold text-[18px] px-5 py-3 text-[#FF0000] box-border border border-red-500 rounded-full">Cancel Appointment</button>
        </div>
    );
};

export default BookingCard;