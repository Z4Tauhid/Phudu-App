import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link } from 'react-router';

const UniError = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='min-h-[calc(100vh-500px)] flex flex-col justify-center'>

                
            <div className='p-7'> 
                
                <img src="/errimg.jpg" className='text-center justify-center items-center mx-auto h-70' alt="" />
            
            
            </div>

            <div className='text-center flex flex-col gap-2 px-5'>
                <h1 className='text-3xl text-orange-600 font-bold'>404-Page Not Found</h1>
                <p className='font-medium'>Oops! The page you are looking for doesn't exist</p>
                <Link to={'/'}><button className="rounded-xl p-2 sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">Home</button></Link>
                
            </div>
                
                
                {/* <div className='bg-white'>
            
           

            
            
           

            
        </div> */}

            </div>
            <Footer></Footer>
        </div>
    );
};

export default UniError;