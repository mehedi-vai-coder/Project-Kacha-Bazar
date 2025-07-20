import { Navigate } from 'react-router-dom';
import useUserRole from "../../Hooks/useRole";
import Loader from '../../Components/Loader';

const DashboardRouter = () => {
    const { role, loading } = useUserRole();

    if (loading) return <Loader />;

    if (role === "admin") return <Navigate to="/admin" />;
    if (role === "vendor") return <Navigate to="/vendor" />;
    if (role === "user") return <Navigate to="/user" />;

    return <div>Unauthorized</div>;
};

export default DashboardRouter;
