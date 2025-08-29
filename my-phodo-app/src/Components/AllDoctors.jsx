import React from 'react';
import SingleDocCard from './SingleDocCard';

const AllDoctors = ({displayDoc}) => {
    const allDoctorsData = displayDoc
    return (
        <div className='grid grid-cols-1 gap-3 sm:gap-3 md:gap-4 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {
                allDoctorsData.map((aDoc,index) => <SingleDocCard aDoc = {aDoc} key={index}></SingleDocCard>)
            }
        </div>
    );
};

export default AllDoctors;