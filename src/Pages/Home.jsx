import React from 'react';
import MainBanner from '../Components/MainBanner';
import Categories from '../Components/Categories';
import BestSeller from '../Components/BestSeller';
import BotttomBanner from '../Components/BotttomBanne';
import NewsLetter from '../Components/NewsLetter';

const Home = () => {
    return (
        <div className='mt-10'>
            <MainBanner></MainBanner>
            <Categories></Categories>
            <BestSeller></BestSeller>
            <BotttomBanner></BotttomBanner>
            <NewsLetter></NewsLetter>
        </div>
    );
};

export default Home;