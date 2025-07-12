import React from 'react';
import { specialityMenuData } from '../assets/assets2'
import { Link } from 'react-router-dom';

const SpecialityMenu = () => {
    return (
        <div className='flex flex-col items-center gap-4 text-gray-800' id='speciality'>
            <h1 className='text-3xl font-medium'>Shop by Category</h1>
            <p className='sm:w-1/3 text-center text-sm'>Browse daily essentials by category. Stay updated with the latest market prices and shop smart from your local bazar.</p>
            <div className='flex sm:justify-center gap-5 pt-5 w-full overflow-scroll'>
                {specialityMenuData.map((item) => (
                    <div key={item.id} className="flex flex-col items-center">
                        <Link onClick={() => scrollTo(0, 0)} to={`/products/${item.name}`} className=" w-30 h-30 rounded-full bg-gray-100 flex flex-col text-4xl  items-center justify-center cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500">
                            {item.icon}
                        </Link>
                        <p className="mt-2 text-sm font-medium">{item.name}</p>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default SpecialityMenu;