// src/Hooks/useUserRole.js

import { useEffect, useState } from "react";
import useAuth from "./useAuth"; // Ensure this hook provides currentUser
import useAxiosSecure from "./UseAxiosSecure";

const useUserRole = () => {
    const { user, loading: authLoading } = useAuth();
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);
    const axiosSecure = useAxiosSecure();
    useEffect(() => {
        if (authLoading || !user?.email) return;

        const fetchUserRole = async () => {
            setLoading(true);
            try {
                const res = await axiosSecure.get(`/users/${user.email}`);
                setRole(res.data?.role || 'user');
            } catch (err) {
                console.error("Error fetching user role:", err);
                setRole('user');
            } finally {
                setLoading(false);
            }
        };

        fetchUserRole();
    }, [user?.email, authLoading]);


    return { role, loading };
};

export default useUserRole;
