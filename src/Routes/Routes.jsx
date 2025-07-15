import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Login from "../Pages/Login";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import MyProfile from "../Pages/MyProfile";
import MyShopping from "../Pages/MyShopping";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import AllProducts from "../Pages/AllProducts";
import ProductCategory from "../Pages/ProductCategory";
import ProductDetails from "../Pages/ProductDetails";
import Cart from "../Pages/Cart";
import AddAddress from "../Pages/AddAddress";
import MyOrders from "../Pages/MyOrders";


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
                path: "/products/:category/:id",
                element: <ProductDetails></ProductDetails>
            },
            {
                path: "/cart",
                element: <Cart></Cart>
            },
            {
                path: "/add-address",
                element: <AddAddress></AddAddress>
            },
            {
                path: "/my-orders",
                element: <MyOrders></MyOrders>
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

]);