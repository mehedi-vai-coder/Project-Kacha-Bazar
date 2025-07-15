import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../Hooks/useAuth';


const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth()
    const location = useLocation();

    if (loading) {
        return <span className="loading loading-dots loading-xl"></span>;
    }

    if (!user) {
        return <Navigate location={{ from: location.pathname }} to="/login" ></Navigate>
    }
    return children;
};

export default PrivateRoute;
