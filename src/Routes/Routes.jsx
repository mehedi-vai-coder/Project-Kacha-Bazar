import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Products from "../Pages/Products";
import Login from "../Pages/Login";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import MyProfile from "../Pages/MyProfile";
import MyShopping from "../Pages/MyShopping";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import DashboardLayout from "../Dashboard/DashboardLayout";
import PriceTrends from "../Dashboard/PriceTrends";
import Watchlist from "../Dashboard/Watchlist";
import MyOrders from "../Dashboard/MyOrders";
import AllProducts from "../Pages/AllProducts";
import ProductCategory from "../Pages/ProductCategory";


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
                element: <AllProducts></AllProducts>
            },
            {
                path: "/products/:category",
                element: <ProductCategory></ProductCategory>
            },
            {
                path: "/products/:details",
                element: <Products></Products>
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
        path: '/dashboard',
        element: <DashboardLayout></DashboardLayout>,
        children: [
            {
                path: 'price-trends',
                element: <PriceTrends></PriceTrends>
            },
            {
                path: 'watchlist',
                element: <Watchlist></Watchlist>
            },
            {
                path: 'orders',
                element: <MyOrders></MyOrders>
            }
        ]
    }
]);