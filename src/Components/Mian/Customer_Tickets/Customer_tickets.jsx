
import Customer_ticket from '../Customer_ticket/Customer_ticket';

const Customer_tickets = ({ status, clickedTicket, CustomerData, countProgress }) => {

    return (
        <div className=' '>
            <h2 className='font-bold text-xl mb-3'>Customer Tickets</h2>
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                {
                    CustomerData.map(customer => <Customer_ticket
                        status={status}
                        clickedTicket={clickedTicket}
                        countProgress={countProgress}
                        key={customer.id}
                        customer={customer}></Customer_ticket>)
                }
            </div>

        </div>
    );
};

export default Customer_tickets;