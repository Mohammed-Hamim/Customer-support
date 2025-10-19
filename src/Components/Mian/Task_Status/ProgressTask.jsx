

const ProgressTask = ({ count, handleCompleted }) => {


    return (
        <div className='bg-white rounded-sm p-3 my-2 space-y-5'>
            <h2 className='font-semibold text-2xl '>{count.title}</h2>
            <button onClick={() => handleCompleted(count)} className='bg-green-600 cursor-pointer rounded-md w-full py-3 text-xl font-bold'>Complete</button>
        </div>
    );
};

export default ProgressTask;