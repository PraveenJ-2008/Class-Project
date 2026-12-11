import { useEffect, useState } from 'react'
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const [userdata, setUserdata] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    useEffect(() => {

        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setError("Please login first");
                    return;
                }

                const response = await API.get(
                    "/api/users/getUserById",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUserdata(response.data.data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch user details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUser();

    }, []);

    if (loading) {
        return <h2>Loading Profile...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }


    return (
        <div className="min-h-screen bg-green-100 p-8">

            <h1 className="mb-6 text-3xl font-bold text-gray-800">
                Dashboard
            </h1>

            <div className="w-96 rounded-xl bg-white p-6 shadow-lg">

                <h2 className="mb-4 text-2xl font-bold text-gray-800">
                    User Profile
                </h2>

                <p className="mb-3">
                    <b>Name:</b> {userdata?.name}
                </p>

                <p className="mb-3">
                    <b>Email:</b> {userdata?.email}
                </p>

                <p className="mb-3">
                    <b>Age:</b> {userdata?.age}
                </p>

                <p>
                    <b>Role:</b> {userdata?.role}
                </p>

                {/* My Tasks Button */}
                <button
                    onClick={() => navigate("/tasks")}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                    📋 Manage My Tasks →
                </button>

                {/* My Team Button */}
                <button
                    onClick={() => navigate("/team")}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                    👥 Manage My Team →
                </button>

            </div>

        </div>
    );

}

export default Dashboard;
