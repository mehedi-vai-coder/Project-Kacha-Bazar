import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Home from "../Pages/Home";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import PrivateRoute from "./PrivateRoute";
import Products from "../Pages/Products"
import UserDashboard from "../Pages/Dashboard/User/UserDashboard";
import PriceTrends from "../Pages/Dashboard/User/PriceTrends";
import ManageWatchlist from "../Pages/Dashboard/User/ManageWatchlist";
import MyOrderList from "../Pages/Dashboard/User/MyOrderList";
import VendorDashboard from "../Pages/Dashboard/Vendor/VendorDashboard";
import MyProducts from "../Pages/Dashboard/Vendor/MyProducts";
import AddProduct from "../Pages/Dashboard/Vendor/AddProduct";
import AddAdvertisement from "../Pages/Dashboard/Vendor/AddAdvertisement";
import MyAdvertisements from "../Pages/Dashboard/Vendor/MyAdvertisements";
import AdminDashboard from "../Pages/Dashboard/Admin/AdminDashboard";
import AllUsers from "../Pages/Dashboard/Admin/AllUsers ";
import AllAdvertisements from "../Pages/Dashboard/Admin/AllAdvertisements";
import DashboardRouter from "../Pages/Dashboard/DashboardRouter";
import AdminAllProducts from "../Pages/Dashboard/Admin/AllProducts";
import ProductDetailsNew from "../Pages/ProductDetails";
import UpdateProduct from "../Pages/Dashboard/Vendor/UpdateProduct"
import StripePayment from "../Pages/Dashboard/User/StripePayment";
import PaymentHistory from "../Pages/Dashboard/User/PaymentHistory";
import AllOrders from "../Pages/Dashboard/Admin/AllOrders";
import UserDashboardHome from "../Pages/Dashboard/User/UserDashboardHome";
import AdminDashboardHome from "../Pages/Dashboard/Admin/AdminDashboardHome";
import VendorDashboardHome from "../Pages/Dashboard/Vendor/VendorDashboardHome";
import Forbidden from "../Pages/Forbidden ";
import AdminRoute from "./AdminRoute";
import VendorRoute from "./VendorRoute";



export const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                index: true,
                path: '/',
                element: <Home></Home>
            },
            {
                path: "/products",
                element: <Products></Products>
            },
            {
                path: "/details/:id",
                element: <PrivateRoute><ProductDetailsNew /></PrivateRoute>
            },
            {
                path: "/update-product/:id",
                element: <UpdateProduct></UpdateProduct>
            },
            {
                path: "/login",
                element: <Login></Login>
            },
            {
                path: "/register",
                element: <Register></Register>
            },
            {
                path: "/about",
                element: <About></About>
            },
            {
                path: "/contact",
                element: <Contact></Contact>
            },
            {
                path: "forbidden",
                element: <Forbidden></Forbidden>
            }

        ]
    },
    {
        path: "/dashboard",
        element: (
            <PrivateRoute>
                <DashboardRouter />
            </PrivateRoute>
        ),
    },
    {
        path: "/user",
        element: (
            <PrivateRoute >
                <UserDashboard />
            </PrivateRoute>
        ),
        children: [
            { path: "", element: <UserDashboardHome /> },
            { path: "trends", element: <PriceTrends /> },
            { path: "watchlist", element: <ManageWatchlist /> },
            { path: "orders", element: <MyOrderList /> },
            {
                path: "payment/:id",
                element: <StripePayment />,
            },
            {
                path: "payment-history",
                element: <PaymentHistory></PaymentHistory>
            }
        ],
    },

    // VENDOR DASHBOARD ROUTES
    {
        path: "/vendor",
        element: (
            <PrivateRoute>
                <VendorRoute>
                    <VendorDashboard />
                </VendorRoute>
            </PrivateRoute>
        ),
        children: [
            { path: "", element: <VendorDashboardHome /> },
            { path: "addproduct", element: <AddProduct /> },
            { path: "myproducts", element: <MyProducts /> },
            { path: "addadds", element: <AddAdvertisement /> },
            { path: "myads", element: <MyAdvertisements /> },
        ],
    },

    // ADMIN DASHBOARD ROUTES
    {
        path: "/admin",
        element: (
            <PrivateRoute>
                <AdminRoute>
                    <AdminDashboard />
                </AdminRoute>
            </PrivateRoute>
        ),
        children: [
            { path: "", element: <AdminDashboardHome></AdminDashboardHome> },
            { path: "allusers", element: <AllUsers /> },
            { path: "allproducts", element: <AdminAllProducts /> },
            { path: "alladvertisements", element: <AllAdvertisements /> },
            { path: "allorders", element: <AllOrders /> },
        ],
    },
]);



