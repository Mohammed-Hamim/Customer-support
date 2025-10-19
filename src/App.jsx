
import { use, useState } from 'react'
import './App.css'
import Footer from './Components/Footer/Footer'
import Main from './Components/Mian/Main'
import Navbar from './Components/Navbar/Navbar'
import BoxBg from './assets/vector.png'
import { ToastContainer, toast } from 'react-toastify';


// fetch json data
const fetchCustomers = async () => {
  const data = await fetch('./data.json')
  return data.json()
}
const CustomersPromise = fetchCustomers()

function App() {

  const [countProgress, setCountProgress] = useState([])

  const [resolved, setResolved] = useState([])


  const totalTicket = use(CustomersPromise)
  const [CustomerData, setCustomerData] = useState(totalTicket)



  const clickedTicket = (customer, setStatus) => {
    const updatedCountProgress = [...countProgress, customer];

    setCountProgress(updatedCountProgress)
    setStatus("In-Progress")
    toast.success('In Progress')
  }


  const handleCompleted = (count) => {
    const unCompleted = countProgress.filter(progressed => progressed.id !== count.id)
    setCountProgress(unCompleted)
    const completed = countProgress.filter(progressed => progressed.id === count.id)


    const updateResolved = [completed, ...resolved]
    setResolved(updateResolved)


    const updatedCustomerData = CustomerData.filter(data => data.id !== count.id)
    setCustomerData(updatedCustomerData)
    toast.success("Task Completed")
  }


  return (
    <>
      <Navbar></Navbar>


      {/* Count box section */}

      <div className='md:max-w-11/12 p-1 md:p-0 mx-auto grid grid-cols-1 md:grid-cols-2 space-y-2  md:space-y-0  md:gap-4 my-15'>
        <div className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] rounded-sm flex  justify-between items-center   '>
          <img className='-rotate-y-180 w-[140px]  md:w-[200px]' src={BoxBg} alt="" />
          <div className='text-center  text-white text-xl md:text-2xl font-bold'>
            <h2>In-Progress</h2>
            <p>{countProgress.length}</p>
          </div>
          <img className='w-[140px]  md:w-[200px]' src={BoxBg} alt="" />
        </div>
        <div className='bg-linear-to-r from-[#54CF68]  to-[#00827A] flex justify-between items-center rounded-sm  '>
          <img className='-rotate-y-180 w-[140px]  md:w-[200px]' src={BoxBg} alt="" />
          <div className='text-center text-white text-xl md:text-2xl font-bold'>
            <h2>Resolved</h2>
            <p>{resolved.length}</p>
          </div>
          <img className='w-[140px]  md:w-[200px]' src={BoxBg} alt="" />
        </div>
      </div>

      <Main
        handleCompleted={handleCompleted}
        resolved={resolved}
        setResolved={setResolved}
        clickedTicket={clickedTicket}
        CustomerData={CustomerData}
        countProgress={countProgress}
        setCountProgress={setCountProgress}

      ></Main>

      <Footer></Footer>

      <ToastContainer></ToastContainer>

    </>
  )
}

export default App
