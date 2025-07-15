import React from 'react';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../Components/Footer';
import { Toaster } from 'react-hot-toast';


const HomeLayout = () => {

    const isVendorPath = useLocation().pathname.includes("vendor");



    return (
        <div className='text-default min-h-screen text-gray-700 bg-white'>

            {isVendorPath ? null : <Navbar></Navbar>}


            <Toaster></Toaster>
            <div className={`${isVendorPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
                <Outlet></Outlet>
            </div>
            {!isVendorPath && < Footer />}
        </div >
    );
};

export default HomeLayout;