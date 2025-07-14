import React, { useContext } from 'react';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../Components/Footer';
import { Toaster } from 'react-hot-toast';
import { AuthContext } from '../Context/AuthConext';
import Login from '../Components/Login';

const HomeLayout = () => {

    const isVendorPath = useLocation().pathname.includes("vendor");
    const { showUserLogin } = useContext(AuthContext);

    return (
        <div className=''>
            {isVendorPath ? null : <Navbar></Navbar>}
            {showUserLogin ? <Login /> : null}

            <Toaster></Toaster>
            <div className={`${isVendorPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
                <Outlet></Outlet>
            </div>
            {!isVendorPath && < Footer />}
        </div >
    );
};

export default HomeLayout;