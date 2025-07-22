import { Link } from "react-router-dom";

const Forbidden = () => {
    return (
        <div className="h-[80vh] flex flex-col justify-center items-center text-center p-5">
            <h1 className="text-4xl font-bold text-red-500">403 Forbidden</h1>
            <p className="text-gray-600 mt-3">
                You do not have permission to access this page.
            </p>
            <Link to="/" className="mt-5 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
                Go to Homepage
            </Link>
        </div>
    );
};

export default Forbidden;
