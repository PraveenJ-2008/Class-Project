
import { useEffect, useState } from "react";
import API from "../components/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);

    const [taskdata, setTaskdata] = useState({
        title: "",
        description: "",
        startDate: "",
        endDate: ""
    });

    const today = new Date();

    const todayDate =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch Tasks
    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/tasks/mytasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(response.data.data);

        } catch (error) {
            console.log(error);
            setMessage("Unable to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setTaskdata({
            ...taskdata,
            [e.target.name]: e.target.value
        });
    };

    // Edit Task
    const handleEdit = (task) => {
        setEditId(task._id);

        setTaskdata({
            title: task.title,
            description: task.description,
            startDate: task.startDate.slice(0, 10),
            endDate: task.endDate.slice(0, 10)
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete Task
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await API.delete(`/api/tasks/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setMessage("Task deleted successfully!");
            await fetchTasks();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Delete failed"
            );
        }
    };

    // Create / Update Task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const token = localStorage.getItem("token");

            if (editId) {

                await API.patch(`/api/tasks/update/${editId}`, taskdata, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setMessage("Task updated successfully!");
                setEditId(null);

            } else {

                await API.post("/api/tasks/create", taskdata, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setMessage("Task created successfully!");
            }

            setTaskdata({
                title: "",
                description: "",
                startDate: "",
                endDate: ""
            });

            await fetchTasks();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Task operation failed"
            );
        } finally {
            setLoading(false);
        }
    };

    // Cancel Edit
    const handleCancel = () => {
        setEditId(null);

        setTaskdata({
            title: "",
            description: "",
            startDate: "",
            endDate: ""
        });

        setMessage("");
    };

    // Status Colors
    const getStatusStyle = (status) => {
        if (status === "Completed") {
            return "bg-green-100 text-green-700";
        }

        if (status === "In Progress") {
            return "bg-amber-100 text-amber-700";
        }

        return "bg-blue-100 text-blue-700";
    };

    const inputStyle =
        "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

    return (

        <div className="min-h-screen bg-green-100 p-4 sm:p-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 p-8 text-white shadow-xl">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div>
                            <p className="mb-2 text-sm font-medium text-blue-300">
                                TASK MANAGEMENT
                            </p>

                            <h1 className="text-3xl font-bold sm:text-4xl">
                                My Tasks
                            </h1>

                            <p className="mt-3 text-slate-300">
                                Organize your work. Stay focused. Get things done.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">

                            <p className="text-sm text-blue-200">
                                Total Tasks
                            </p>

                            <h2 className="mt-1 text-4xl font-bold">
                                {tasks.length}
                            </h2>

                        </div>

                    </div>

                </div>

                {/* Create / Edit Task Form */}
                <div className="mb-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-7 flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                            {editId ? "✏️" : "+"}
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                {editId ? "Edit Task" : "Create New Task"}
                            </h2>

                            <p className="text-sm text-slate-500">
                                {editId
                                    ? "Update your task details."
                                    : "Add a new task to your workspace."}
                            </p>
                        </div>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* Title */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={taskdata.title}
                                    onChange={handleChange}
                                    placeholder="Enter task title"
                                    required
                                    className={inputStyle}
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    name="description"
                                    value={taskdata.description}
                                    onChange={handleChange}
                                    placeholder="What is this task about?"
                                    required
                                    className={inputStyle}
                                />
                            </div>

                            {/* Start Date */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Start Date
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={taskdata.startDate}
                                    min={editId ? undefined : todayDate}
                                    onChange={handleChange}
                                    required
                                    className={inputStyle}
                                />
                            </div>

                            {/* End Date */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    End Date
                                </label>

                                <input
                                    type="date"
                                    name="endDate"
                                    value={taskdata.endDate}
                                    min={taskdata.startDate || todayDate}
                                    onChange={handleChange}
                                    required
                                    className={inputStyle}
                                />
                            </div>

                        </div>

                        {/* Message */}
                        {message && (
                            <p className="mt-5 rounded-lg bg-blue-50 p-3 text-sm font-medium text-blue-700">
                                {message}
                            </p>
                        )}

                        {/* Submit Button */}
                        <div className="mt-7 flex flex-wrap gap-3">

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading
                                    ? "Please wait..."
                                    : editId
                                        ? "Update Task"
                                        : "+ Create Task"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="rounded-xl bg-slate-200 px-7 py-3 font-semibold text-slate-700 hover:bg-slate-300"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                </div>

                {/* Task List */}
                <div>

                    <div className="mb-6 flex items-center justify-between">

                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                My Task List
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                All your tasks in one place.
                            </p>
                        </div>

                        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                            {tasks.length} Tasks
                        </span>

                    </div>

                    {/* Empty State */}
                    {tasks.length === 0 ? (

                        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">

                            <div className="mb-4 text-5xl">
                                📋
                            </div>

                            <h3 className="text-lg font-bold text-slate-700">
                                No Tasks Yet
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Create your first task and start organizing your work!
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                            {tasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                                >

                                    {/* Card Header */}
                                    <div className="mb-4 flex items-start justify-between gap-3">

                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-xl">
                                            📝
                                        </div>

                                        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(task.status)}`}>
                                            {task.status}
                                        </span>

                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-2 text-lg font-bold text-slate-800 transition group-hover:text-blue-600">
                                        {task.title}
                                    </h3>

                                    <p className="mb-6 min-h-10 text-sm leading-6 text-slate-500">
                                        {task.description}
                                    </p>

                                    {/* Dates */}
                                    <div className="space-y-3 rounded-xl bg-slate-50 p-4">

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-500">
                                                📅 Start Date
                                            </span>

                                            <span className="font-semibold text-slate-700">
                                                {task.startDate.slice(0, 10)}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-500">
                                                🏁 End Date
                                            </span>

                                            <span className="font-semibold text-slate-700">
                                                {task.endDate.slice(0, 10)}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Edit and Delete Buttons */}
                                    <div className="mt-5 flex gap-3">

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(task)}
                                            className="flex-1 rounded-lg bg-blue-100 px-4 py-2 font-semibold text-blue-700 transition hover:bg-blue-200"
                                        >
                                            ✏️ Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(task._id)}
                                            className="flex-1 rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-200"
                                        >
                                            🗑️ Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Tasks;
