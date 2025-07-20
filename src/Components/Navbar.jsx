import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { assets } from '../assets/assets';
import useAuth from '../Hooks/useAuth';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const { user, logOut, setSearchQuery, getCartCount } = useAuth();
    const navigate = useNavigate();
    const profileRef = useRef(null);

    const logout = async () => {
        logOut();
        setProfileMenuOpen(false);
        navigate('/');
    };

    // Close profile menu on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            {/* Logo */}
            <NavLink to='/' onClick={() => setOpen(false)}>
                <img className='h-9' src={logo} alt="Logo" />
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/products'>All Products</NavLink>
                <NavLink to='/contact'>Contact</NavLink>
                <NavLink to='/about'>About</NavLink>
                {user && <NavLink to='/dashboard'>Dashboard</NavLink>}

                {/* Search */}
                <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                    <input
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
                        type="text"
                        placeholder="Search products"
                    />
                    <img src={assets.search_icon} alt="search" className='w-4 h-4' />
                </div>

                {/* Auth Buttons */}
                {!user ? (
                    <button onClick={() => navigate('/login')} className="px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full">
                        Login
                    </button>
                ) : (
                    <div className='relative' ref={profileRef}>
                        <button onClick={() => setProfileMenuOpen(prev => !prev)}>
                            <img
                                src={user?.photoURL || assets.profile_icon}
                                alt="profile"
                                className='w-10 h-10 rounded-full object-cover border cursor-pointer'
                            />
                        </button>
                        {profileMenuOpen && (
                            <ul className='absolute top-12 right-0 bg-white shadow border border-gray-200 py-2.5 w-36 rounded-md text-sm z-40'>
                                <li onClick={() => { navigate('/my-orders'); setProfileMenuOpen(false); }} className='p-2 px-4 hover:bg-primary/10 cursor-pointer'>My Orders</li>
                                <li onClick={logout} className='p-2 px-4 hover:bg-primary/10 cursor-pointer'>Logout</li>
                            </ul>
                        )}
                    </div>
                )}
            </div>

            {/* Mobile Nav Start */}
            <div className='flex items-center gap-6 sm:hidden'>
                <button onClick={() => setOpen(!open)} aria-label="Menu">
                    <img src={assets.menu_icon} alt="Menu" />
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-50">
                    <NavLink onClick={() => setOpen(false)} to='/'>Home</NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/products'>All Products</NavLink>
                    {user && <NavLink onClick={() => setOpen(false)} to='/my-orders'>My Orders</NavLink>}
                    <NavLink onClick={() => setOpen(false)} to='/contact'>Contact</NavLink>
                    {!user ? (
                        <button
                            onClick={() => { navigate('/login'); setOpen(false); }}
                            className="px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
                        >
                            Login
                        </button>
                    ) : (
                        <button
                            onClick={() => { logout(); setOpen(false); }}
                            className="px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
                        >
                            Logout
                        </button>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
