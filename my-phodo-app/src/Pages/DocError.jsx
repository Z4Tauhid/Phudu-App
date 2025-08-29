import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useParams } from 'react-router';
import { FaPlusCircle } from "react-icons/fa";

const DocError = () => {
    
    const {id} = useParams()
    
    return (
        <div>
            
            <div className='min-h-[calc(100vh-500px)] flex flex-col justify-center px-5'>

                <div className='text-center flex flex-col gap-2'>
                <h1 className='text-3xl text-orange-600 font-bold'>Doctors Not Found !!!</h1>
                <p className='text-[#0F0F0FB3]'>No Doctors Found with the following ID</p>
                <div className='flex justify-center items-center gap-3 text-2xl'>
                    <FaPlusCircle />
                    <p className='font-medium'>{id}</p>
                </div>
                <Link to={'/'}><button className="rounded-xl p-2 sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">View All Doctor</button></Link>
                
            </div>

            </div>
            
        </div>
    );
};

export default DocError;