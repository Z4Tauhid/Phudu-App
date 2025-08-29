import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { PiTrademarkRegisteredLight } from "react-icons/pi";
import Days from '../Components/Days';
import { IoAlertCircleOutline } from "react-icons/io5";
import { addDoctor } from '../assets/Utilities/Utils';
import { ToastContainer, toast } from 'react-toastify';
const Details = () => {
    const docsData = useLoaderData()
    const {id} = useParams()
    const selectedDetails = docsData.find(doc => doc.id === parseInt(id) )
    const {image,available_days, consultation_fee,name,education,registrationNumber, speciality,hospital} = selectedDetails
    
    const handleAppointment=(selectedDetails)=>{
        const value = addDoctor(selectedDetails)

        if (value === 'one') {
          toast.info('Doctor already booked')  
        }
        if (value === 'zero') {
          toast.success('Doctor booked successfully!')
        }



        
    }
    
    return (
        <div className='bg-[#EFEFEF] font-jakarta flex flex-col gap-5 pb-10'>
            <div className='px-3 w-9/10 mx-auto py-16 sm:px-25 md:px-30 lg:px-40  bg-[#FFFFFF] flex flex-col justify-center text-center gap-4 rounded-2xl shadow-2xl'>
                <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-extrabold'>Doctor’s Profile Details</h1>
                <p className='text-[16px] font-medium'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
            </div>
            <div className='flex flex-col sm:flex-row justify-center  items-center text-center w-9/10 mx-auto bg-[#FFFFFF] py-8 sm:px-10 md:px-15 lg:px-20 sm:flex gap-6 rounded-2xl shadow-2xl'>
                <div className='flex justify-center'>
                    <img className='rounded-2xl rounded-t-2xl sm:w-[290px] md:w-[385px] w-[320px] h-[385px] object-cover shadow-2xl' src={image} alt="" />
                </div>
                <div className='flex flex-col justify-center text-center items-center sm:justify-start sm:items-start sm:text-start gap-3 w-full overflow-auto'>
                    <h1  className='sm:text-xl md:text-2xl lg:text-3xl font-extrabold'>{name}</h1>
                    <div className='sm:text-[12px] md:text-[16px], lg:text-[16px] font-medium text-[#0F0F0F99] flex flex-col gap-1'>
                        <p>{education}</p>
                        <p>{speciality}</p>
                    </div>
                    <div className='sm:text-[12px] md:text-[16px], lg:text-[16px] font-medium text-[#0F0F0F99] flex flex-col gap-1'>
                        <p>Working at</p>
                        <p className='text-[#0F0F0F] font-medium'>{hospital}</p>
                    </div>
                    <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
                     <div className='flex text-center justify-center sm:justify-start items-center gap-3'>
                                    <PiTrademarkRegisteredLight className='w-5 h-5'/>
                                    <p className='sm:text-[12px] lg:text-lg font-medium text-[#0F0F0FB3]'>Reg No: {registrationNumber}</p>
                    </div>
                    <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
                    <div className='flex sm:gap-1 lg:gap-4 items-center'>
                        
                        <div className='flex sm:px-0 sm:gap-1 gap-4 flex-wrap justify-center'>
                            <p className='sm:text-[11px] lg:text-[16px]'>Availiability : </p>
                            {available_days.map((day, index) => <Days key={index} day={day}></Days>)}
                        </div>
                        

                    </div>
                    <div className=''>
                        <p ><span className='textarea-md font-extrabold'>Consultation Fee :</span> <span className='text-[#176AE5] text-[16px] font-medium'> Taka : {consultation_fee}  <span className='text-[#14141480]'>(incl. Vat)</span> Per consultation</span></p>
                    </div>

                </div>
            </div>
            <div className='w-9/10 mx-auto py-16 px-6 sm:px-25 md:px-30 lg:px-40  bg-[#FFFFFF] flex flex-col sm:justify-center  items-center md:items-start text-center gap-4 rounded-2xl shadow-2xl'>
            <h1>Book An Appointment</h1>
            <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
            <div>
                <p>Availability</p>
            </div>
            <hr className="w-full  border-[#0F0F0F33] border-dashed border-1" />
            <div className='flex justify-center'>
                <div className="rounded-[99px] bg-[rgba(255,160,0,0.1)] flex items-start text-center px-7 py-2 text-[#FFA000] gap-2">

                <IoAlertCircleOutline className='w-7 h-7' />
                <p>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>

            </div>
            </div>
            <button onClick={()=>handleAppointment(selectedDetails)} className="p-2 rounded-xl sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">Book Appointment Now</button>
            <ToastContainer position="top-right" autoClose={3000} />

            </div>
            
        </div>
    );
};

export default Details;