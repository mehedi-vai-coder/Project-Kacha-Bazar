import axios from 'axios';
import React from 'react';

const axiosInstance = axios.create({
    baseURL: `https://backend-indol-seven-28.vercel.app`
})
const useAxios = () => {
    return axiosInstance;
};

export default useAxios;