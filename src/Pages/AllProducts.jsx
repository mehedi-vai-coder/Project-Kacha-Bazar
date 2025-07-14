import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthConext';
import ProductCard from '../Components/ProductCard';

const AllProducts = () => {
    const { products, searchQuery, setSearchQuery } = useContext(AuthContext);
    const [filterProducts, setFilterProducts] = useState([]);

    useEffect(() => {
        if (searchQuery.length > 0) {
            setFilterProducts(products.filter(
                product => product.name.toLowerCase().includes(searchQuery.toLowerCase())
            ))
        } else {
            setFilterProducts(products)
        }
    }, [products, searchQuery])

    return (
        <div className='mt-16 flex flex-col'>
            <div className='flex flex-col items-end w-max'>
                <p className='text-2xl font-medium uppercase'>All Products</p>
                <div className='w-15 h-0.5 rounded-full bg-primary'></div>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-6 mt-6'>
                {filterProducts.filter((product) => product.inStock).map((product, index) => (
                    <ProductCard key={index} product={product}></ProductCard>
                ))}
            </div>
        </div>
    );
};

export default AllProducts;