import React from 'react';
import Completed from './completed/Completed';

const Resolved_task = ({ resolved }) => {

    return (
        <div>
            <h2 className='text-xl font-bold'>Resolved Task</h2>
            <div className='p-3'>
                {
                    resolved.length === 0 ? <p>No resolved tasks yet.</p> :
                        resolved.map(solved => <Completed
                            key={solved[0].id}
                            solved={solved}>
                        </Completed>)
                }
            </div>
        </div>
    );
};

export default Resolved_task;