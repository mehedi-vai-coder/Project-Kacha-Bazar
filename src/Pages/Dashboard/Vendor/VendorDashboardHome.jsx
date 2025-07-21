// import React, { useEffect, useState } from "react";
// import useAuth from "../../../Hooks/useAuth";
// import { Card, CardContent } from "@/components/ui/card";
// import { Loader2 } from "lucide-react";
// import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

// const VendorDashboardHome = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const [stats, setStats] = useState({
//         totalProducts: 0,
//         approvedProducts: 0,
//         totalAds: 0,
//         totalOrders: 0,
//     });
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         if (user?.email) {
//             const fetchData = async () => {
//                 try {
//                     const [productsRes, adsRes, ordersRes] = await Promise.all([
//                         axiosSecure.get(`/products?vendorEmail=${user.email}`),
//                         axiosSecure.get(`/advertisements?vendorEmail=${user.email}`),
//                         axiosSecure.get(`/vendor-orders?vendorEmail=${user.email}`), // you’ll need this route
//                     ]);

//                     const products = productsRes.data || [];
//                     const ads = adsRes.data || [];
//                     const orders = ordersRes.data || [];

//                     setStats({
//                         totalProducts: products.length,
//                         approvedProducts: products.filter(p => p.status === "approved").length,
//                         totalAds: ads.length,
//                         totalOrders: orders.length,
//                     });
//                 } catch (err) {
//                     console.error("Failed to fetch vendor stats:", err);
//                 } finally {
//                     setLoading(false);
//                 }
//             };

//             fetchData();
//         }
//     }, [user, axiosSecure]);

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center h-60">
//                 <Loader2 className="animate-spin w-8 h-8 text-green-500" />
//             </div>
//         );
//     }

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
//             <Card className="bg-blue-100 shadow-lg rounded-2xl">
//                 <CardContent className="py-6 text-center">
//                     <h2 className="text-xl font-bold text-blue-800">Total Products</h2>
//                     <p className="text-3xl font-semibold text-blue-900 mt-2">{stats.totalProducts}</p>
//                 </CardContent>
//             </Card>

//             <Card className="bg-green-100 shadow-lg rounded-2xl">
//                 <CardContent className="py-6 text-center">
//                     <h2 className="text-xl font-bold text-green-800">Approved Products</h2>
//                     <p className="text-3xl font-semibold text-green-900 mt-2">{stats.approvedProducts}</p>
//                 </CardContent>
//             </Card>

//             <Card className="bg-yellow-100 shadow-lg rounded-2xl">
//                 <CardContent className="py-6 text-center">
//                     <h2 className="text-xl font-bold text-yellow-800">Advertisements</h2>
//                     <p className="text-3xl font-semibold text-yellow-900 mt-2">{stats.totalAds}</p>
//                 </CardContent>
//             </Card>

//             <Card className="bg-purple-100 shadow-lg rounded-2xl">
//                 <CardContent className="py-6 text-center">
//                     <h2 className="text-xl font-bold text-purple-800">Total Orders</h2>
//                     <p className="text-3xl font-semibold text-purple-900 mt-2">{stats.totalOrders}</p>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// };

// export default VendorDashboardHome;
