import React from 'react';
import FbIcon from '../../assets/fb.png'
import LinkdinImg from '../../assets/linkdin.png'
import TwitIcon from '../../assets/twiter.png'
import MailIcon from '../../assets/mail.png'

const Footer = () => {
    return (
        <footer className='bg-[#000000] '>
            <div className='footer-content max-w-11/12 mx-auto  flex flex-col md:flex-row  justify-between space-x-5 space-y-6 py-[80px]'>
                <div className='text-white flex-1 flex flex-col gap-2 items-start'>
                    <h2>CS — Ticket System</h2>
                    <p className='text-sm text-gray-400 text-justify'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className='text-white flex flex-col gap-2 flex-1 items-start'>
                    <h2>Company</h2>
                    <a className='text-sm text-gray-400' href="">About Us</a>
                    <a className='text-sm text-gray-400' href="">Our Mission</a>
                    <a className='text-sm text-gray-400' href="">Contact Saled</a>
                </div>
                <div className='text-white flex flex-col gap-2 items-start flex-1 '>
                    <h2>Services</h2>
                    <a className='text-sm text-gray-400' href="">Products & Services</a>
                    <a className='text-sm text-gray-400' href="">Customer Stories</a>
                    <a className='text-sm text-gray-400' href="">Download Apps</a>
                </div>
                <div className='text-white flex flex-col gap-2 items-start flex-1 '>
                    <h2>Information</h2>
                    <a className='text-sm text-gray-400' href="">Privacy Policy</a>
                    <a className='text-sm text-gray-400' href="">Customer Stories</a>
                    <a className='text-sm text-gray-400' href="">Join Us</a>
                </div>
                <div className='text-white flex flex-col gap-2 items-start flex-1 '>
                    <h2>Social Links</h2>
                    <div className='flex gap-2'>
                        <div className='bg-white w-[20px] h-[20px] flex items-center justify-center rounded-full'>
                            <img className=' ' src={FbIcon} alt="" />
                        </div>
                        <h3>@CS — Ticket System</h3>
                    </div>
                    <div className='flex gap-2'>
                        <div className='bg-white w-[20px] h-[20px] flex items-center justify-center rounded-full'>
                            <img className=' ' src={LinkdinImg} alt="" />
                        </div>
                        <h3>@CS — Ticket System</h3>
                    </div>
                    <div className='flex gap-2'>
                        <div className='bg-white w-[20px] h-[20px] flex items-center justify-center rounded-full'>
                            <img className=' ' src={TwitIcon} alt="" />
                        </div>
                        <h3>@CS — Ticket System</h3>
                    </div>
                    <div className='flex gap-2'>
                        <div className='  w-[20px] h-[20px] flex items-center justify-center rounded-full'>
                            <img className=' ' src={MailIcon} alt="" />
                        </div>
                        <h3>support@cst.com</h3>
                    </div>
                </div>
            </div>
            <div className='max-w-11/12 mx-auto py-8 text-center border-t-1 border-gray-200'>
                <p className='text-white'>© 2025 CS — Ticket System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;