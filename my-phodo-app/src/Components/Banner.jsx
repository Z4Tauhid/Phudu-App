import React, { useEffect, useState } from 'react';
import { Bars } from 'react-loader-spinner';


const Banner = ({handleSearch}) => {
   
    const [loading, setLoading] = useState(true)
    useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // 2 seconds delay

   

    return () => clearTimeout(timer);
  }, []);



 const[searchText, SetsearchText] = useState('')

    return (
        <div className='px-2 sm:px-0 font-jakarta flex flex-col justify-center items-center text-center gap-6 border-2 border-[#FFFFFF] w-19/20 mx-auto rounded-2xl bg-[linear-gradient(180deg,_rgba(255,255,255,0),_rgb(255,255,255)_100%)] py-16 mb-20 shadow-2xl'>
            <h1 className='text-lg sm:text-3xl lg:text-5xl font-extrabold text-[#0F0F0F]'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
            <p className='text-[16px] font-medium w-6/10'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className="flex flex-col md:flex-row items-center gap-4 justify-center">
                <form className='sm:flex-col md:flex-row md:gap-4' onSubmit={(e)=>{handleSearch(e, searchText)
                  SetsearchText('')
                }}>
                    <input
                    
                    value={searchText}
                    onChange={(e) => SetsearchText(e.target.value)}
                        type="text"
                        placeholder="Search any doctor..."
                        className="w-full md:w-80 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button type='submit' className="mt-4 p-1 rounded-xl sm:mt-4 md:ml-5 cursor-pointer sm:rounded-xl md:rounded-2xl lg:rounded-3xl bg-[#176AE5] text-white font-bold sm:text-lg md:text-xl lg:text-2xl sm:p-1 md:p-2.5 lg:p-4">Search Now</button>
                </form>   
                        
                
                
            </div>
            {/* <div className='flex justify-center gap-6 px-10'  >
                
                <img  className='overflow-hidden break-words max-w-full' src="/banner-img-1.png" alt="" />
                <img className='overflow-hidden break-words max-w-full' src="/banner-img-1.png" alt="" />

            </div> */}

                 <div className="w-full flex items-center justify-center">
      {loading ? (
        <Bars
          height="40"
          width="40"
          color="#176AE5"
          ariaLabel="loading-spinner"
          visible={true}
        />
      ) : (
        <div className='flex justify-center gap-6 px-10'  >
                
                <img  className='overflow-hidden break-words max-w-full' src="/banner-img-1.png" alt="" />
                <img className='overflow-hidden break-words max-w-full' src="/banner-img-1.png" alt="" />

            </div>
      )}
    </div>

        </div>
    );
};

export default Banner;