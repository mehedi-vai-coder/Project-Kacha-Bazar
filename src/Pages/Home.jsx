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
            {/* <section className="my-10">
                <h2 className="text-2xl font-bold text-center mb-4 text-primary">🛒 Promotional Ads</h2>
                <AdsCarousel />
                </section> */}
            <ProductSection></ProductSection>
            <AdsFeature></AdsFeature>
            <BotttomBanner></BotttomBanner>
            <AdsCarousel></AdsCarousel>
            <NewsLetter></NewsLetter>
        </div>
    );
};

export default Home;