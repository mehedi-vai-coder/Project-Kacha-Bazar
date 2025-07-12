import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    return (
        <div className="w-64 bg-white shadow-md p-4">
            <h2 onClick={() => navigate('/')} className="text-xl font-bold mb-6">User Dashboard</h2>
            <ul className="space-y-3">
                <li>
                    <NavLink to="/dashboard/price-trends" className="text-blue-600 hover:underline">📊 Price Trends</NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard/watchlist" className="text-blue-600 hover:underline">🛠️ Watchlist</NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard/orders" className="text-blue-600 hover:underline">🛒 My Orders</NavLink>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
