import React from 'react';

const Completed = ({ solved }) => {

    return (
        <div className='bg-[#E0E7FF] my-2 p-3 space-y-5 rounded-sm'>
            <h2 className='font-semibold text-2xl '>{solved[0].title}</h2>
        </div>
    );
};

export default Completed;