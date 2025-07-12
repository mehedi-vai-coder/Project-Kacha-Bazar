import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthConext';


const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);


    if (loading) return <div className="text-center p-10">Loading...</div>;
    return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
