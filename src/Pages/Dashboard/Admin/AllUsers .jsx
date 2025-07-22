import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import Swal from "sweetalert2";

const AllUsers = () => {
    const [users, setUsers] = useState([]);
    const [displayedUsers, setDisplayedUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const axiosSecure = useAxiosSecure();

    // Load all users on mount
    useEffect(() => {
        axiosSecure
            .get("/users")
            .then((res) => {
                setUsers(res.data);
                setDisplayedUsers(res.data); // initially show all
            })
            .catch(() => toast.error("Failed to load users"))
            .finally(() => setLoading(false));
    }, [axiosSecure]);

    // Search/filter logic
    useEffect(() => {
        const term = searchTerm.toLowerCase();
        const filtered = users.filter(
            (u) =>
                u.name?.toLowerCase().includes(term) ||
                u.email?.toLowerCase().includes(term)
        );
        setDisplayedUsers(filtered);
    }, [searchTerm, users]);

    // Update role
    const handleRoleChange = async (userId, newRole) => {
        try {
            const res = await axiosSecure.patch(`/users/${userId}/role`, { role: newRole });
            if (res.data.modifiedCount > 0) {
                toast.success("Role updated successfully!");
                const updated = users.map((u) =>
                    u._id === userId ? { ...u, role: newRole } : u
                );
                setUsers(updated);
            }
        } catch (error) {
            toast.error("Something went wrong while updating role.", error);
        }
    };

    // Delete
    const handleDeleteUser = async (userId) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/users/${userId}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire("Deleted!", "User has been deleted.", "success");
                    const filtered = users.filter((u) => u._id !== userId);
                    setUsers(filtered);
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

            {/* 🔍 Search Input */}
            <div className="mb-4 max-w-md">
                <input
                    type="text"
                    placeholder="Search by name or email"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {loading ? (
                <p className="text-center text-gray-500">Loading users...</p>
            ) : (
                <>
                    {/* 🖥 Table View */}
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
                                {displayedUsers.length > 0 ? (
                                    displayedUsers.map((user, idx) => (
                                        <tr key={user._id} className="border-t hover:bg-blue-50">
                                            <td className="py-2 px-4">{idx + 1}</td>
                                            <td className="py-2 px-4">{user.name}</td>
                                            <td className="py-2 px-4">{user.email}</td>
                                            <td className={`py-2 px-4 capitalize ${user.role === 'admin' ? 'text-green-600' : user.role === 'vendor' ? 'text-yellow-600' : 'text-gray-700'}`}>
                                                {user.role}
                                            </td>
                                            <td className="py-2 px-4 flex gap-2 items-center">
                                                <select
                                                    className="border rounded px-2 py-1 bg-white focus:outline-none"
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
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-gray-500">No users found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* 📱 Card View for Mobile */}
                    <div className="md:hidden space-y-4">
                        {displayedUsers.length === 0 && (
                            <p className="text-center text-gray-500">No users found.</p>
                        )}
                        {displayedUsers.map((user, idx) => (
                            <div key={user._id} className="bg-white shadow rounded p-4 space-y-2">
                                <p className="text-sm text-gray-500">#{idx + 1}</p>
                                <p className="font-semibold">{user.name}</p>
                                <p className="text-sm text-gray-600">{user.email}</p>
                                <p className={`capitalize font-medium ${user.role === 'admin' ? 'text-green-600' : user.role === 'vendor' ? 'text-yellow-600' : 'text-gray-700'}`}>
                                    {user.role}
                                </p>
                                <select
                                    className="border rounded px-2 py-1 w-full bg-white focus:outline-none"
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
