import React from 'react';
import headerImage from '../assets/S-Market-Suonenjoki_7700a31cf0b937036235109690a596e4.jpg'
const Hero = () => {
    return (
        <div className='flex items-center mt-10 mx-auto gap-5  p-10 rounded-3xl'>
            <div className='space-y-4'>
                <p className='text-xl md:text-2xl lg:text-3xl '>দাম জানুন, বাজার বাঁচান <br /> — এক ক্লিকে কাঁচাবাজার লাইভ!</p>

                <button className='btn btn-neutral rounded-2xl p-5'>Shop Now!!</button>
            </div>
            <div>
                <img className='rounded-4xl w-200' src={headerImage} alt="" />
            </div>
        </div>
    );
};

export default Hero;