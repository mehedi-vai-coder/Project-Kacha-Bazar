import { useContext, useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../Context/AuthConext";

const Login = () => {
    const { signIn, user } = useContext(AuthContext);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        try {
            await signIn(email, password);

            const { data } = await axios.post("http://localhost:5000/api/auth/jwt", {
                email
            });

            localStorage.setItem("access-token", data.token);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={handleLogin} className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md space-y-4">
                <h2 className="text-3xl font-bold text-center text-orange-600">Welcome Back</h2>
                <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required />
                <input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required />
                {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                <button className="btn bg-orange-500 hover:bg-orange-600 text-white w-full">Login</button>
                <p className="text-center text-sm">
                    Don’t have an account? <Link to="/register" className="text-blue-600 font-semibold">Register here</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
