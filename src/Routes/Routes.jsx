import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import MyProfile from "../Pages/MyProfile";
import MyShopping from "../Pages/MyShopping";
import Home from "../Pages/Home";
import ProductCategory from "../Pages/ProductCategory";
import ProductDetails from "../Pages/ProductDetails";
import Cart from "../Pages/Cart";
import AddAddress from "../Pages/AddAddress";
import MyOrders from "../Pages/MyOrders";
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
import ProductDetailsNew from "../Pages/ProductDetailsNew";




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
                path: "/products/:category",
                element: <PrivateRoute>
                    <ProductCategory></ProductCategory>
                </PrivateRoute>
            },
            {
                path: "/details/:id",
                element: <PrivateRoute><ProductDetailsNew /></PrivateRoute>
            },
            {
                path: "/products/:category/:id",
                element: <PrivateRoute>
                    <ProductDetails></ProductDetails>
                </PrivateRoute>
            },
            {
                path: "/cart",
                element: <PrivateRoute>
                    <Cart></Cart>
                </PrivateRoute>
            },
            {
                path: "/add-address",
                element: <AddAddress></AddAddress>
            },
            {
                path: "/my-orders",
                element: <PrivateRoute>
                    <MyOrders></MyOrders>
                </PrivateRoute>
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
                path: "/my-profile",
                element: <MyProfile></MyProfile>
            },
            {
                path: "/my-shopping",
                element: <MyShopping></MyShopping>
            },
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
            { path: "trends", element: <PriceTrends /> },
            { path: "watchlist", element: <ManageWatchlist /> },
            { path: "orders", element: <MyOrderList /> },
        ],
    },

    // VENDOR DASHBOARD ROUTES
    {
        path: "/vendor",
        element: (
            <PrivateRoute>
                <VendorDashboard />
            </PrivateRoute>
        ),
        children: [
            { path: "", element: <MyProducts /> },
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
                <AdminDashboard />
            </PrivateRoute>
        ),
        children: [
            { path: "allusers", element: <AllUsers /> },
            { path: "allproducts", element: <AdminAllProducts /> },
            { path: "alladvertisements", element: <AllAdvertisements /> },
        ],
    },
]);



