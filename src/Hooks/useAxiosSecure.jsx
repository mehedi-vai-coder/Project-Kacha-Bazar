import axios from 'axios';
import { useEffect } from 'react';
import useAuth from './useAuth';

const axiosSecure = axios.create({
    baseURL: `http://localhost:3000`
});

const useAxiosSecure = () => {
    const { user } = useAuth();

    useEffect(() => {
        const interceptor = axiosSecure.interceptors.request.use(config => {
            if (user && user.accessToken) {
                config.headers.Authorization = `Bearer ${user.accessToken}`;
            }
            return config;
        }, error => {
            return Promise.reject(error);
        });

        // Cleanup on unmount to prevent duplicates
        return () => {
            axiosSecure.interceptors.request.eject(interceptor);
        };
    }, [user]); // re-run if user changes

    return axiosSecure;
};

export default useAxiosSecure;
