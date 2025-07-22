import React from 'react';
import useAuth from '../Hooks/useAuth';
import useUserRole from '../Hooks/useRole';
import Forbidden from '../Pages/Forbidden ';

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const { role, authLoading } = useUserRole();

    if (loading || authLoading) {
        return <span className="loading loading-dots loading-xl"></span>;
    }

    if (!user || role !== "vendor") {
        return <Forbidden></Forbidden>
    }

    return children
};

export default AdminRoute;

