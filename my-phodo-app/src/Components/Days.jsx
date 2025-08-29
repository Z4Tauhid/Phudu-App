import React from 'react';

const Days = ({day}) => {
    return (
        <div className="sm:text-[11px] text-center p-1 sm:px-1 sm:py-0.5 lg:px-3.5 lg:py-1.5 text-[#FFA000] box-border border border-[rgba(255,160,0,0.2)] rounded-[99px] bg-[rgba(255,160,0,0.1)]">
            {day}
        </div>
    );
};

export default Days;