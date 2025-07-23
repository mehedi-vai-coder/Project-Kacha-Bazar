import React from 'react';
import MainBanner from '../Components/MainBanner';
import BotttomBanner from '../Components/BotttomBanne';
import NewsLetter from '../Components/NewsLetter';
import ProductSection from '../Pages/ProductSection'
import { ToastContainer } from 'react-toastify';
import AdsFeature from '../Components/AdsFeatutre';
import AdsCarousel from '../Components/AdsCarousel';

const Home = () => {
    return (
        <div className='mt-10 max-w-8xl mx-auto'>
            <ToastContainer position="top-center" autoClose={3000} />
            <MainBanner></MainBanner>
            <ProductSection></ProductSection>
            <AdsFeature></AdsFeature>
            <BotttomBanner></BotttomBanner>
            <AdsCarousel></AdsCarousel>
            <NewsLetter></NewsLetter>
        </div>
    );
};

export default Home;