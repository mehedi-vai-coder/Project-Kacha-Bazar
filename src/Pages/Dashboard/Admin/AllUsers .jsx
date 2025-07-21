import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import Swal from "sweetalert2";


const AllUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const axiosSecure = useAxiosSecure();

    // Load all users
    useEffect(() => {
        axiosSecure.get("/users")
            .then((res) => setUsers(res.data))
            .catch(() => toast.error("Failed to load users"))
            .finally(() => setLoading(false));
    }, [axiosSecure]);

    // Update role function
    const handleRoleChange = async (userId, newRole) => {
        try {
            const res = await axiosSecure.patch(`/users/${userId}/role`, { role: newRole });
            if (res.data.modifiedCount > 0) {
                toast.success("Role updated successfully!");
                setUsers(users.map((u) => u._id === userId ? { ...u, role: newRole } : u));
            }
        } catch (error) {
            toast.error("Something went wrong while updating role.", error);
        }
    };

    const handleDeleteUser = async (userId) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!"
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/users/${userId}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire("Deleted!", "User has been deleted.", "success");
                    setUsers(users.filter((u) => u._id !== userId));
                } else {
                    Swal.fire("Failed!", "Could not delete the user.", "error");
                }
            } catch (error) {
                Swal.fire("Error!", "Something went wrong.", "error", error);
            }
        }
    };

    return (
        <div className="p-4 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">All Users</h2>

            {loading ? (
                <p className="text-center text-gray-500">Loading users...</p>
            ) : (
                <>
                    {/* Table view for md+ */}
                    <div className="hidden md:block overflow-x-auto rounded shadow">
                        <table className="min-w-full bg-white">
                            <thead className="bg-blue-50 text-blue-900">
                                <tr>
                                    <th className="py-3 px-4 text-left">#</th>
                                    <th className="py-3 px-4 text-left">Name</th>
                                    <th className="py-3 px-4 text-left">Email</th>
                                    <th className="py-3 px-4 text-left">Role</th>
                                    <th className="py-3 px-4 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, idx) => (
                                    <tr key={user._id} className="border-t hover:bg-blue-50">
                                        <td className="py-2 px-4">{idx + 1}</td>
                                        <td className="py-2 px-4">{user.name}</td>
                                        <td className="py-2 px-4">{user.email}</td>
                                        <td className={`py-2 px-4 capitalize ${user.role === 'admin' ? 'text-green-600' : user.role === 'vendor' ? 'text-yellow-600' : 'text-gray-700'}`}>
                                            {user.role}
                                        </td>
                                        <td className="py-2 px-4 flex gap-2 items-center">
                                            <select
                                                className="border rounded px-2 py-1 bg-white focus:outline-none focus:ring focus:border-blue-400"
                                                value={user.role}
                                                onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                            >
                                                <option value="user">User</option>
                                                <option value="vendor">Vendor</option>
                                                <option value="admin">Admin</option>
                                            </select>

                                            <button
                                                onClick={() => handleDeleteUser(user._id)}
                                                className="text-red-600 hover:underline text-sm"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-gray-500">No users found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Card view for mobile */}
                    <div className="md:hidden space-y-4">
                        {users.length === 0 && (
                            <p className="text-center text-gray-500">No users found.</p>
                        )}
                        {users.map((user, idx) => (
                            <div key={user._id} className="bg-white shadow rounded p-4 space-y-2">
                                <p className="text-sm text-gray-500">#{idx + 1}</p>
                                <p className="font-semibold">{user.name}</p>
                                <p className="text-sm text-gray-600">{user.email}</p>
                                <p className={`capitalize font-medium ${user.role === 'admin' ? 'text-green-600' : user.role === 'vendor' ? 'text-yellow-600' : 'text-gray-700'}`}>
                                    {user.role}
                                </p>
                                <select
                                    className="border rounded px-2 py-1 w-full bg-white focus:outline-none focus:ring focus:border-blue-400"
                                    value={user.role}
                                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                >
                                    <option value="user">User</option>
                                    <option value="vendor">Vendor</option>
                                    <option value="admin">Admin</option>
                                </select>
                                <button
                                    onClick={() => handleDeleteUser(user._id)}
                                    className="text-red-600 text-sm underline mt-2"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};


export default AllUsers;
