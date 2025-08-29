import React from 'react';
import CountUp from 'react-countup';

const BestMed = () => {
    return (
        <div className='pb-10 px-4 pt-4 font-jakarta flex flex-col gap-3 sm:gap-6 justify-center items-center text-center w-19/20 mx-auto sm:mb-10 md:mb-15 lg:mb-20 md:px-15'>
            <h1 className='sm:text-[25px] md:text-[30px] lg:text-[40px] font-extrabold'>We Provide Best Medical Services</h1>
            <p className='text-[16px] font-normal'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 sm:gap-4 lg:gap-6'>

                <div className='gap-3 px-12 py-10 flex flex-col justify-start items-start text-start bg-[#FFFFFF] rounded-xl shadow-xl' >

                    <img src="/success-doctor.png" alt="" />
                    <h1 className='sm:text-4xl md:text-4xl lg:text-6xl font-extrabold'><CountUp end={199} duration={10}></CountUp>+</h1>
                     <p className=' md:text-lg lg:text-xl font-medium text-[#0F0F0F99]'>Total Doctors</p>

                </div>
                <div className='gap-3 px-12 py-10 flex flex-col justify-start items-start text-start bg-[#FFFFFF] rounded-xl shadow-xl' >

                    <img src="/success-review.png" alt="" />
                    <h1 className='sm:text-4xl md:text-4xl lg:text-6xl font-extrabold'><CountUp end={467} duration={10}></CountUp>+</h1>
                     <p className=' md:text-lg lg:text-xl font-medium text-[#0F0F0F99]'>Total Doctors</p>

                </div>
                <div className='gap-3 px-12 py-10 flex flex-col justify-start items-start text-start bg-[#FFFFFF] rounded-xl shadow-xl' >

                    <img src="/success-patients.png" alt="" />
                    <h1 className='w-52 sm:text-4xl md:text-4xl lg:text-6xl font-extrabold'><CountUp end={1900} duration={10}></CountUp>+</h1>
                     <p className=' md:text-lg lg:text-xl font-medium text-[#0F0F0F99]'>Total Patients</p>

                </div>
                <div className='gap-3 px-12 py-10 flex flex-col justify-start items-start text-start bg-[#FFFFFF] rounded-xl shadow-xl' >

                    <img src="/success-staffs.png" alt="" />
                    <h1 className=' sm:text-4xl md:text-4xl lg:text-6xl font-extrabold'><CountUp end={300} duration={10}></CountUp>+</h1>
                     <p className=' md:text-lg lg:text-xl font-medium text-[#0F0F0F99]'>Total Stuffs</p>

                </div>
               
                
                
              

            </div>
        </div>
    );
};

export default BestMed;