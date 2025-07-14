import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthConext';
import { useParams } from 'react-router-dom';
import { categories } from '../assets/assets';
import ProductCard from '../Components/ProductCard';

const ProductCategory = () => {
    const { products } = useContext(AuthContext);
    const { category } = useParams()
    const searchCategory = categories.find((item) => item.path.toLowerCase() === category)
    const filteredProducts = products.filter((product) => product.category.toLowerCase() === category)
    return (
        <div className='mt-16'>
            {searchCategory && (
                <div className='flex flex-col items-end w-max'>
                    <p className='text-2xl font-medium'>{searchCategory.text.toUpperCase()}</p>
                    <div className='w-15 h-0.5 rounded-full bg-primary' ></div>
                </div>
            )}
            {filteredProducts.length > 0 ? (
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-6 mt-6'>
                    {
                        filteredProducts.map((product) => (
                            <ProductCard product={product} key={product._id}></ProductCard>
                        ))}
                </div>
            ) : (
                <div className='flex items-center justify-center h-[60vh]'>
                    <p className='text-2xl font-medium text-primary' >দুঃখিত! এই মুহূর্তে কোনও পণ্য পাওয়া যায়নি। দয়া করে পরে আবার চেষ্টা করুন</p>
                </div>
            )}
        </div>
    );
};

export default ProductCategory;