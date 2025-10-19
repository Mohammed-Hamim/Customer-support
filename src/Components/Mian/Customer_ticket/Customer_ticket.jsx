import { useState } from "react";
import CalanderImg from '../../../assets/calender.png'


const Customer_ticket = ({ customer, clickedTicket }) => {
    const [status, setStatus] = useState("open")


    return (
        <div onClick={() => {
            clickedTicket(customer, setStatus)

        }} className='bg-white  shadow-sm rounded-sm p-4 space-y-4'>
            <div className='  flex justify-between items-center'>
                <h2 className='text-xl font-semibold '>{customer.title}</h2>
                <button className={`${status === "In-Progress" ? 'bg-yellow-200' : 'bg-green-300'} text-sm font-semibold rounded-2xl px-4 py-1.5`}>{status}</button>
            </div>
            <p className='text-gray-400'>{customer.description}</p>
            <div className='flex justify-between'>
                <p className='text-gray-400'>#0{customer.id}</p>
                <p className={`${customer.priority === "High" ? 'text-red-500' : customer.priority === "Medium" ? 'text-yellow-300' : 'text-green-400'}`}>{customer.priority} Priority</p>
                <p className='text-gray-400'>{customer.name}</p>
                <p className='text-gray-400 flex gap-1 items-center'> <img className="w-[30px] h-[30px] bg-transparent" src={CalanderImg} alt="" /> {customer.createdAt}</p>
            </div>
        </div>
    );
};

export default Customer_ticket;