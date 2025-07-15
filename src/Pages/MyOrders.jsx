import React, { useEffect, useState } from 'react';
import { dummyOrders } from '../assets/assets';

const MyOrders = () => {
    const [myOrders, setMyOrders] = useState([]);

    const fetchMyOrders = async () => {
        setMyOrders(dummyOrders);
    };

    useEffect(() => {
        fetchMyOrders();
    }, []);

    return (
        <div className='mt-16 pb-16 px-4 md:px-10'>
            <div className='flex flex-col items-start w-full mb-8'>
                <p className='text-2xl font-semibold text-gray-800 uppercase'>My Orders</p>
                <div className='w-16 h-1 bg-[#4fbf8b] rounded-full mb-6'></div>

                {myOrders.map((order, index) => (
                    <div
                        key={index}
                        className='border border-gray-200 shadow-lg rounded-2xl mb-10 p-6 w-full bg-white transition duration-300 hover:shadow-2xl'
                    >
                        <div className='flex flex-wrap justify-between text-sm md:text-base text-gray-600 mb-4 font-medium'>
                            <span>🆔 Order ID: <span className='text-gray-800'>{order._id}</span></span>
                            <span>💳 Payment: <span className='text-gray-800'>{order.paymentType}</span></span>
                            <span>💰 Total: <span className='text-green-600 font-semibold'>৳{order.amount}</span></span>
                        </div>

                        <div className='flex flex-col gap-4'>
                            {order.items.map((item, idx) => (
                                <div
                                    key={idx}
                                    className='border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gray-50'
                                >
                                    <div className='flex items-center gap-4'>
                                        <img
                                            src={item.product.image[0]}
                                            alt="Product"
                                            className='w-16 h-16 object-cover rounded-lg border'
                                        />
                                        <div>
                                            <h2 className='text-lg font-semibold text-gray-800'>{item.product.name}</h2>
                                            <p className='text-sm text-gray-600'>Category: {item.product.category}</p>
                                        </div>
                                    </div>

                                    <div className='grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700 md:text-base'>
                                        <p><span className='font-medium'>Quantity:</span> {item.quantity || 1}</p>
                                        <p><span className='font-medium'>Amount:</span> ৳{item.product.offerPrice * item.quantity}</p>
                                        <p><span className='font-medium'>Status:</span> {order.status}</p>
                                        <p><span className='font-medium'>Date:</span> {new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyOrders;
