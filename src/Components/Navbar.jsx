import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import profile from '../assets/profile_pic.png'
import dropdown from '../assets/dropdown_icon.svg'
import logo from '../assets/logo.png'
import { AuthContext } from '../Context/AuthConext';

const Navbar = () => {

    const { user, logOut } = useContext(AuthContext)

    const handleLogout = async () => {
        try {
            await logOut();
            alert('You logged out successfully');
        } catch (error) {
            console.error('Logout Error:', error);
        }
    };

    const navigate = useNavigate();
    // const [showMenu, setMenu] = useState(false);
    // const [token, setToken] = useState(true);

    const Links =
        <>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/products'>All Products</NavLink></li>
            <li><NavLink to='/about'>About</NavLink></li>
            <li><NavLink to='/contact'>Contact</NavLink></li>
            <li><NavLink to='/dashboard'>Dashboard</NavLink></li>
        </>

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {Links}
                        <p onClick={() => navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                        <p onClick={() => navigate('my-shopping')} className='hover:text-black cursor-pointer'>My Shopping</p>
                        <button onClick={handleLogout} className='btn btn-neutral hover:text-white cursor-pointer'>Logout</button>
                    </ul>
                </div>
                <div className='flex items-center gap-2'>
                    <img className='w-8' src={logo} alt="" />
                    <a className="text-xl font-bold">Local Market</a>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {Links}

                </ul>
            </div>
            <div className="navbar-end">
                {
                    user ?
                        <div className='flex items-center gap-2 cursor-pointer group relative'>
                            <img className='w-8 rounded-full' src={profile} alt="" />
                            <img className='w-2.5' src={dropdown} alt="" />
                            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                                    <p onClick={() => navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                                    <p onClick={() => navigate('my-shopping')} className='hover:text-black cursor-pointer'>My Shopping</p>
                                    <button onClick={handleLogout} className='btn btn-neutral hover:text-white cursor-pointer'>Logout</button>
                                </div>
                            </div>
                        </div>
                        : <button onClick={() => navigate('/register')} className="btn btn-primary rounded-full lg:rounded-full ">Create Account</button>

                }

            </div>
        </div>
    );
};

export default Navbar;