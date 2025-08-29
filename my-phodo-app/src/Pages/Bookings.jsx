import React, { useEffect, useState } from 'react';
import { getDoctor, removeDoc } from '../assets/Utilities/Utils';
import BookingCard from '../Components/BookingCard';
import Charts from '../Components/Charts';
import { Link } from 'react-router';



const Bookings = () => {

    
    
    const [bookings, setBookings] = useState([])
   

   
    
    useEffect(()=>{
        const bookingData = getDoctor()
        setBookings(bookingData)
        
        
        
        
    },[])


    
    
    const handleRemove =(id)=>{
            removeDoc(id)
            const allReaminDoc = getDoctor()
            setBookings(allReaminDoc)

            

            


            
            

        }




        useEffect(() => {
  
        
  if (Array.isArray(bookings) && bookings.length > 0) {
//   console.log(true);  // bookings is not empty
setlength(true)
} else {
//   console.log('pookie'); // bookings is empty or not an array
setlength(false)
}
}, [bookings]);

const [length, setlength] = useState(true)
console.log(length)
        

        
        

        

     

    return (
        <div className='bg-[#EFEFEF] pb-10'>

            <div className={`w-9/10 mx-auto flex flex-col justify-center items-center gap-8 ${length ? 'flex': 'hidden'}`}>
            <div className= '  flex-wrap items-start text-center w-9/10 flex justify-center bg-[#FFFFFF] rounded-2xl shadow-2xl py-12'>
                {<Charts bookings={bookings}></Charts>}
            </div>
            <h1 className='font-extrabold sm:text-[25px] md:text-[30px] lg:text-[40px]'>My Today Appointments</h1>
            <p className=' font-normal sm:text-[12px] md:text-[16px] text-[#0F0F0F]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
            
            <div className='w-full flex flex-col gap-8'>

                { bookings.map((myBooking, index) => <BookingCard handleRemove={handleRemove} myBooking={myBooking} key={index}></BookingCard>)}

            </div>



            </div>

            <div className={`min-h-[calc(100vh-500px)] w-9/10 mx-auto flex flex-col justify-center items-center gap-8 ${length ? 'hidden': 'flex'}`}>
                <h1 className='font-extrabold sm:text-[25px] md:text-[30px] lg:text-[40px]'>You Have not Booked any appointment yet</h1>
                <p className=' font-normal sm:text-[12px] md:text-[16px] text-[#0F0F0F]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
                <Link to={'/'}><button className="rounded-xl p-2 sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">Book Now</button></Link>
           </div>
            
        </div>
    );
};

export default Bookings;