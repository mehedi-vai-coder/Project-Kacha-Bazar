import React from 'react';
import MainBanner from '../Components/MainBanner';
import BotttomBanner from '../Components/BotttomBanne';
import NewsLetter from '../Components/NewsLetter';
import ProductSection from '../Pages/ProductSection'

const Home = () => {
    return (
        <div className='mt-10'>
            <MainBanner></MainBanner>
            <ProductSection></ProductSection>
            <BotttomBanner></BotttomBanner>
            <NewsLetter></NewsLetter>
        </div>
    );
};

export default Home;