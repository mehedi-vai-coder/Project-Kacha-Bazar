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
import UserDashboard from "../Dashboard/User/UserLayout";
import PriceTrends from "../Dashboard/User/priceTrends";
import MyOrderList from "../Dashboard/User/MyOrderList";
import ManageWatchlist from "../Dashboard/User/ManageWatchlist";
import VendorDashboard from "../Dashboard/Vendor/VendorLayout"
import AddProduct from "../Dashboard/Vendor/AddProduct";
import MyProducts from "../Dashboard/Vendor/MyProducts";
import AddAdvertisement from "../Dashboard/Vendor/AddAdvertisement";
import MyAdvertisements from "../Dashboard/Vendor/MyAdvertisements";
import Products from "../Pages/Products"
import UpdateProduct from "../Dashboard/Vendor/UpdateProduct";
import VendorDashboardHome from "../Dashboard/Vendor/VendorDashboardHome";
import AllUsers from "../Dashboard/Admin/AllUsers ";
import AllProducts from "../Dashboard/Admin/AllProducts";
import AllAdvertisements from "../Dashboard/Admin/AllAdvertisements";
import AllOrders from "../Dashboard/Admin/AllOrders";
import AdminDashboardLayout from "../Dashboard/Admin/AdminDashboardLayout";
import ProductDetailsNew from "../Pages/ProductDetailsNew"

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
        element: <PrivateRoute>
            <UserDashboard></UserDashboard>
        </PrivateRoute>,
        children: [
            {
                path: "pricetrends",
                element: <PriceTrends></PriceTrends>
            },
            {
                path: "orderlist",
                element: <MyOrderList></MyOrderList>
            },
            {
                path: "watchlist",
                element: <ManageWatchlist></ManageWatchlist>
            },
        ]
    },
    {
        path: "/vendor",
        element: <PrivateRoute>
            <VendorDashboard></VendorDashboard>
        </PrivateRoute>,
        children: [
            {
                index: true,
                element: <VendorDashboardHome />
            },
            {
                path: "addproduct",
                element: <AddProduct></AddProduct>
            },
            {
                path: "myproducts",
                element: <MyProducts></MyProducts>
            },
            {
                path: "addadvertisement",
                element: <AddAdvertisement></AddAdvertisement>
            },
            {
                path: "myadvertisement",
                element: <MyAdvertisements></MyAdvertisements>
            },
            {
                path: "update-product/:id",
                element: <UpdateProduct></UpdateProduct>
            }
        ]
    },
    {
        path: "/admin",
        element: (
            <PrivateRoute role="admin">
                <AdminDashboardLayout />
            </PrivateRoute>
        ),
        children: [
            { path: "all-users", element: <AllUsers /> },
            { path: "all-products", element: <AllProducts /> },
            { path: "all-ads", element: <AllAdvertisements /> },
            { path: "all-orders", element: <AllOrders /> },
        ]
    }


]);