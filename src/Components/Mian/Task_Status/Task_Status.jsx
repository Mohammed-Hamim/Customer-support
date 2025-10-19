
import ProgressTask from './ProgressTask';

const Task_Status = ({ countProgress, handleCompleted }) => {


    return (
        <div className=''>
            <h2 className='text-xl font-bold'>Task Status</h2>
            <div className='my-3 p-3'>
                {
                    countProgress.length === 0 ? <p>Select a ticket to add to Task Status</p> :
                        countProgress.map(count =>
                            <ProgressTask
                                handleCompleted={handleCompleted}
                                key={count.id} count={count}></ProgressTask>
                        )
                }
            </div>
        </div>
    );
};

export default Task_Status;