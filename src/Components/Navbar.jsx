import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { assets } from '../assets/assets';
import useAuth from '../Hooks/useAuth';
import useAxiosSecure from '../Hooks/UseAxiosSecure';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const { user, logOut } = useAuth();
    const navigate = useNavigate();
    const profileRef = useRef(null);
    const axiosSecure = useAxiosSecure();
    const [allProducts, setAllProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        axiosSecure.get("/products")
            .then((res) => {
                const approved = res.data.filter(p => p.status === "approved");
                setAllProducts(approved);
            });
    }, [axiosSecure]);

    useEffect(() => {
        if (searchTerm.trim() === "") {
            setSuggestions([]);
            return;
        }
        const filtered = allProducts.filter(p =>
            p.itemName.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSuggestions(filtered.slice(0, 5));
    }, [searchTerm, allProducts]);

    const logout = () => {
        logOut();
        setProfileMenuOpen(false);
        navigate('/');
    };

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
        <nav className="bg-white border-b shadow-sm fixed w-full top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-5 py-3 flex justify-between items-center ">
                {/* Logo */}
                <button>
                    <div className='flex items-center gap-2'>
                        <img src={logo} alt="Logo" className="h-9" />
                        <p className='text-xl lg:text-2xl font-bold'>Local Market</p>
                    </div>
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <NavLink to="/" className="hover:text-primary transition">Home</NavLink>
                    <NavLink to="/products" className="hover:text-primary transition">All Products</NavLink>
                    <NavLink to="/contact" className="hover:text-primary transition">Contact</NavLink>
                    <NavLink to="/about" className="hover:text-primary transition">About</NavLink>
                    {user && <NavLink to="/dashboard" className="hover:text-primary transition">Dashboard</NavLink>}

                    {/* Search */}
                    <div className="relative w-64">
                        <input
                            type="text"
                            placeholder="Search products"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full py-2 px-4 rounded-full border outline-none text-sm"
                        />
                        {suggestions.length > 0 && (
                            <ul className="absolute top-full left-0 w-full bg-white shadow rounded mt-1 z-50 text-sm">
                                {suggestions.map(product => (
                                    <li
                                        key={product._id}
                                        className="p-2 hover:bg-gray-100 cursor-pointer"
                                        onClick={() => {
                                            navigate(`/details/${product._id}`);
                                            setSuggestions([]);
                                            setSearchTerm("");
                                        }}
                                    >
                                        {product.itemName}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {!user ? (
                        <button
                            onClick={() => navigate('/login')}
                            className="bg-primary hover:bg-primary/90 text-white rounded-full px-5 py-2 text-sm transition"
                        >
                            Login
                        </button>
                    ) : (
                        <div className="relative" ref={profileRef}>
                            <button onClick={() => setProfileMenuOpen(prev => !prev)}>
                                <img
                                    src={user?.photoURL || assets.profile_icon}
                                    alt="profile"
                                    className="w-10 h-10 rounded-full object-cover border cursor-pointer"
                                />
                            </button>
                            {profileMenuOpen && (
                                <ul className="absolute top-12 right-0 bg-white border shadow rounded-md w-40 py-2 text-sm z-40 animate-fadeIn">
                                    <li
                                        onClick={logout}
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        Logout
                                    </li>
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button onClick={() => setOpen(!open)} className="md:hidden">
                    <img src={assets.menu_icon} alt="Menu" className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white border-t shadow-sm px-5 py-4 space-y-2 text-sm animate-slideDown">
                    <NavLink onClick={() => setOpen(false)} to="/" className="block">Home</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/products" className="block">All Products</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/contact" className="block">Contact</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/about" className="block">About</NavLink>
                    {user && (
                        <NavLink onClick={() => setOpen(false)} to="/dashboard" className="block">
                            Dashboard
                        </NavLink>
                    )}
                    {!user ? (
                        <button
                            onClick={() => { navigate('/login'); setOpen(false); }}
                            className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-2 mt-2"
                        >
                            Login
                        </button>
                    ) : (
                        <button
                            onClick={() => { logout(); setOpen(false); }}
                            className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-2 mt-2"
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
