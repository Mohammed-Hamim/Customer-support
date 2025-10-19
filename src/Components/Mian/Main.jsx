import React, { Suspense } from 'react';
import Customer_tickets from './Customer_Tickets/Customer_tickets';
import Task_Status from './Task_Status/Task_Status';
import Resolved_task from './Resolved_task/Resolved_task';

const Main = ({ resolved, handleCompleted, CustomerData, countProgress, clickedTicket, status, deleteTicket }) => {

    return (
        <div className='md:max-w-11/12 p-3 md:p-0 my-6 mx-auto  flex flex-col md:flex-row  gap-8 '>
            <div className='flex-3'>
                <Suspense fallback={<p>Loading........................</p>}>
                <Customer_tickets
                    status={status}
                    deleteTicket={deleteTicket}
                    clickedTicket={clickedTicket}
                    countProgress={countProgress}
                    CustomerData={CustomerData}>
                </Customer_tickets>
            </Suspense>
            </div>
            <div className='flex-1'>
                <Task_Status
                    handleCompleted={handleCompleted}
                    countProgress={countProgress}
                ></Task_Status>

                <Resolved_task
                    resolved={resolved}>
                </Resolved_task>
            </div>
        </div>
    );
};

export default Main;