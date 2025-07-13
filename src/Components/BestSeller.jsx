import React, { useContext } from 'react';
import ProductCard from './ProductCard';
import { AuthContext } from '../Context/AuthConext';

const BestSeller = () => {
    const { products } = useContext(AuthContext);

    return (
        <div className='mt-16'>
            <p className='text-2xl md:text-3xl font-medium'>Best Seller</p>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-10 lg:grid-cols-6 mt-6'>
                {products.filter((product) => product.inStock).slice(0, 6).map((product, index) => (
                    <ProductCard key={index} product={product}></ProductCard>
                ))}
            </div>
        </div>
    );
};

export default BestSeller;