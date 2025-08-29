import React, { useEffect, useState } from 'react';
import AllDoctors from './AllDoctors';

const Bestdoctor = ({doctorsData}) => {
 
const[show, setShow] = useState(true)
 const handleShow =() => {
   setShow(!show)

   if (!show) {
    window.scrollTo(0, 1050)
   }
//    else{
    
//    }
   
 }  
 
 const [displayDoc, setDisplayDoc] = useState([])

 useEffect(() => {

    if(show) {
        setDisplayDoc(doctorsData.slice(0, 6))
    }

    else{
        setDisplayDoc(doctorsData)
        
    }

 }, [doctorsData, show])

    return (
        <div className='font-jakarta flex flex-col gap-6 justify-center items-center text-center w-19/20 mx-auto sm:mb-10 md:mb-15 lg:mb-20 md:px-15'>
            <h1 className='sm:text-[25px] md:text-[30px] lg:text-[40px] font-extrabold'>Our Best Doctors</h1>
            <p className='sm:text-[12px] md:text-[16px] font-normal w-6/10'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className=''>

            {<AllDoctors displayDoc={displayDoc}></AllDoctors>}

            </div>
            <button onClick={handleShow} className="rounded-xl p-2 md:mt-6 sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">{show? 'View All Doctors' : 'Show Less Doctors'}</button>
        </div>
    );
};

export default Bestdoctor;