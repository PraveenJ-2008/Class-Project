
import { useEffect, useState } from "react";
import API from "../components/api";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);

    const [projectData, setProjectData] = useState({
        projectName: "",
        description: "",
        teamId: ""
    });

    // JWT Token
    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // Fetch Projects and Teams
    useEffect(() => {

        const fetchProjects = async () => {
            try {

                const response = await API.get(
                    "/api/projects/myprojects",
                    config
                );

                setProjects(response.data.data);

            } catch (error) {

                console.log("Projects API Error:", error.response?.data || error);

            }
        };

        const fetchTeams = async () => {
            try {

                const response = await API.get(
                    "/api/teams/myteams",
                    config
                );

                console.log("Teams API Response:", response.data);

                setTeams(response.data.data);

            } catch (error) {

                console.log("Teams API Error:", error.response?.data || error);

            }
        };

        fetchProjects();
        fetchTeams();

    }, []);

    // Create Project
    const handleCreateProject = async () => {
        try {

            if (
                !projectData.projectName.trim() ||
                !projectData.description.trim() ||
                !projectData.teamId
            ) {
                alert("Please fill all fields");
                return;
            }

            const response = await API.post(
                "/api/projects/create",
                projectData,
                config
            );

            alert(response.data.message);

            setProjectData({
                projectName: "",
                description: "",
                teamId: ""
            });

            // Refresh Projects
            const updatedProjects = await API.get(
                "/api/projects/myprojects",
                config
            );

            setProjects(updatedProjects.data.data);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Project creation failed"
            );

        }
    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* Page Heading */}
            <h1 className="mb-6 text-2xl font-bold text-gray-800">
                Project Management
            </h1>

            {/* Create Project Form */}
            <div className="mb-8 rounded-xl bg-white p-6 shadow-md">

                <h2 className="mb-5 text-xl font-bold text-gray-800">
                    Create New Project
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    {/* Project Name */}
                    <input
                        type="text"
                        placeholder="Project Name"
                        value={projectData.projectName}
                        onChange={(e) =>
                            setProjectData({
                                ...projectData,
                                projectName: e.target.value
                            })
                        }
                        className="rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                    />

                    {/* Team Selection */}
                    <select
                        value={projectData.teamId}
                        onChange={(e) =>
                            setProjectData({
                                ...projectData,
                                teamId: e.target.value
                            })
                        }
                        className="rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                    >

                        <option value="">
                            Select Team
                        </option>

                        {teams.map((team) => (

                            <option key={team._id} value={team._id}>
                                {team.teamName}
                            </option>

                        ))}

                    </select>

                </div>

                {/* Description */}
                <textarea
                    placeholder="Project Description"
                    value={projectData.description}
                    onChange={(e) =>
                        setProjectData({
                            ...projectData,
                            description: e.target.value
                        })
                    }
                    className="mt-4 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                    rows="3"
                />

                {/* Create Button */}
                <button
                    onClick={handleCreateProject}
                    className="mt-4 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    Create Project
                </button>

            </div>

            {/* Project List */}
            <h2 className="mb-5 text-xl font-bold text-gray-800">
                My Projects
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                {projects.map((project) => (

                    <div
                        key={project._id}
                        className="rounded-xl bg-white p-5 shadow-md transition hover:shadow-lg"
                    >

                        <h2 className="mb-2 text-xl font-semibold text-gray-800">
                            {project.projectName}
                        </h2>

                        <p className="mb-4 text-gray-600">
                            {project.description}
                        </p>

                        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                            {project.status}
                        </span>

                    </div>

                ))}

            </div>

            {/* Empty Message */}
            {projects.length === 0 && (

                <p className="mt-6 text-center text-gray-500">
                    No projects found
                </p>

            )}

        </div>

    );
}

export default Projects;
