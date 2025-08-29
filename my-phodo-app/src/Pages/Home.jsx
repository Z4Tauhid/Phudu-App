import React, { useState } from 'react';
import Banner from '../Components/Banner';
import Bestdoctor from '../Components/Bestdoctor';
import { useLoaderData } from 'react-router';
import BestMed from './BestMed';

const Home = () => {
    
    const data = useLoaderData()
    
    const [doctorsData, setDoctorsData] = useState(data)

    const handleSearch =(e, searchText) => {
        if (searchText === '') return setDoctorsData(data)
        e.preventDefault()
        const searchedDoc = data.filter(
            profile => 
                profile.name.toLowerCase().split(' ').includes(searchText.toLowerCase()) ||
        profile.education.toLowerCase().split(' ').includes(searchText.toLowerCase())
    )
    setDoctorsData(searchedDoc)
    console.log(doctorsData)
    }
   
    
    return (
        <div className='bg-[#EFEFEF]'>
            <Banner handleSearch ={handleSearch}></Banner>
            <Bestdoctor doctorsData ={doctorsData}></Bestdoctor>
            <div className='sm:pb-14 md:pb-17 lg:pb-20'><BestMed></BestMed></div>
        </div>
    );
};

export default Home;