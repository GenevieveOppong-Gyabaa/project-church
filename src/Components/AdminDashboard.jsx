import React, {useState} from 'react'
import { BsColumnsGap } from "react-icons/bs";
import { GoPeople } from "react-icons/go";
import { MdOutlineEventAvailable } from "react-icons/md";
import { BsCurrencyDollar } from "react-icons/bs";
import { IoCalendarClearOutline } from "react-icons/io5";
import { PiSuitcaseLight } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import { MdLogout } from "react-icons/md";
import { SlClose } from "react-icons/sl";
import { FaGripVertical } from "react-icons/fa6";
import { GoPersonAdd } from "react-icons/go";
import { IoMdCheckboxOutline } from "react-icons/io";
import { GoGraph } from "react-icons/go";
import { TbCalendarPlus } from "react-icons/tb";

const AdminDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className='flex min-h-screen bg-white'>
        {/* Sidebar */}
        <div className={`flex flex-col bg-white w-64 shadow border border-gray-200 ${ sidebarOpen ? 'translate-x-0' : '-translate-x-64' } lg:translate-x-0 lg:static`}>
            <div className='p-4 flex justify-between border-b border-gray-200'>
                <div>Logo</div>
                <button><SlClose size={24} onClick={() => setSidebarOpen(false)} className='lg:hidden text-blue-500'/></button>
            </div>
            {/* Sidebar Menu */}
             <nav>
            <ul>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <BsColumnsGap size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Dashboard</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <GoPeople size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Membership</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <MdOutlineEventAvailable size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Attendance</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <BsCurrencyDollar size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Finances</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <IoCalendarClearOutline size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Programs & Events</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <PiSuitcaseLight size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Staff & Payroll</span>
                </li>
            </ul>
        </nav>
        <div className='h-px bg-gray-300 mx-6 my-6'>
            {/*Divider*/}
        </div>
        {/*Lower Section*/}
        <nav className='mt-auto'>
            <ul>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                    <IoSettingsOutline size={24} className="mr-2 mt-2"/>
                    <span className='hidden md:inline-block text-lg mt-2'>Settings</span>
                </li>
                <li className='flex items-center p-4 hover:bg-blue-500 cursor-pointer'>
                        <MdLogout size={24} className="mr-2 mt-2 text-red-500 hover:text-white" />
                        <span className='hidden md:inline-block text-lg mt-2 text-red-500'>Log Out</span>
                </li>
            </ul>
        </nav>
 
        </div>
        {/* Main Content */}
        <div className="flex-1">
            <div className="flex bg-white justify-between p-2 shadow-lg mr-8">
                <button className='p-2 text-xl font-bold lg:hidden' onClick={() => setSidebarOpen(true)}>
                    <FaGripVertical size={24} onClick={() => setSidebarOpen(true)}/>
                </button>
                <h1 className="text-2xl font-bold mb-4 text-blue-500">ChurchSuite</h1>
                <div className='bg-gray-300 w-10 h-10 rounded-full'></div>
            </div>
            {/* Placeholder for main dashboard content */}
            <h1 className='text-3xl font-bold p-4 ml-2'>Admin Dashboard</h1>
            <h2 className='text-2xl font-medium p-4 ml-2'>Overview</h2>
            <div className='inline-flex grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4 gap-4'>
                <div className='border border-gray-100 p-2 w-170 h-70 m-2 text-black rounded-lg shadow'>
                    <h3 className='text-xl font-bold m-4'>Quick Actions</h3>
                    <div className='flex '>
                        <button className='bg-blue-500 p-2 pr-10 pl-10 m-2 rounded shadow text-white inline-flex items-center'><GoPersonAdd size={24} className="mr-2"/>Register new member</button>
                        <button className='bg-blue-500 p-2 pr-10 pl-10 m-2 rounded shadow text-white inline-flex items-center'><IoMdCheckboxOutline size={24} className="mr-2"/>Check-in attendance</button>
                    </div>
                    <div className='flex text-black'>
                        <button className='bg-white border border-gray-200 p-2 pr-8 pl-8 m-2 rounded shadow inline-flex items-center'><GoGraph size={24} className="mr-2"/>View Financial Overview</button>
                        <button className='bg-white border border-gray-200 p-2 pr-19 pl-10 m-2 rounded shadow inline-flex items-center'><TbCalendarPlus size={24} className="mr-2"/>Manage Events</button>
                    </div>
                </div>
                <div className='border border-gray-100 p-2 w-70 h-70 m-2 text-black rounded-lg shadow'>
                    <h3 className='text-xl font-bold m-2'>Recent Activity</h3>
                </div>
            </div>
            <div className='inline-flex grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4 gap-4'>
                <h2 className='font-medium text-2xl'>Key Metrics</h2>
                <div>
                    <div className='border border-gray-100 p-2 w-70 h-70 m-2 text-black rounded-lg shadow'></div>
                </div>
            </div>
            

        </div>
    </div>
  )
}

export default AdminDashboard
