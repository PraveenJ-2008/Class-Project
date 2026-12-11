
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Team() {

    const [teamData, setTeamData] = useState({
        teamName: "",
        description: ""
    });

    const [inviteEmails, setInviteEmails] = useState({});
    const [teams, setTeams] = useState([]);
    const [invitations, setInvitations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentUserId, setCurrentUserId] = useState("");

    const navigate = useNavigate();

    // Fetch Current User
    const fetchCurrentUser = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/users/getUserById",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCurrentUserId(response.data.data._id);

        } catch (error) {
            console.log(error.response?.data || error);
        }
    };

    // Fetch My Teams
    const fetchMyTeams = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/teams/myteams",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTeams(response.data.data);

        } catch (error) {
            console.log(error.response?.data || error);
        }
    };

    // Fetch Pending Invitations
    const fetchInvitations = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/teams/pending-invitations",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setInvitations(response.data.data);

        } catch (error) {
            console.log(error.response?.data || error);
        }
    };

    // Load Teams, Invitations and Current User
    useEffect(() => {
        fetchMyTeams();
        fetchInvitations();
        fetchCurrentUser();
    }, []);

    // Create Team
    const handleCreateTeam = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/teams/create",
                teamData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setTeamData({
                teamName: "",
                description: ""
            });

            fetchMyTeams();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Team creation failed"
            );
        } finally {
            setLoading(false);
        }
    };

    // Input Change
    const handleChange = (e) => {
        setTeamData({
            ...teamData,
            [e.target.name]: e.target.value
        });
    };

    // Send Invitation
    const handleInvite = async (teamId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/teams/invite",
                {
                    teamId: teamId,
                    email: inviteEmails[teamId]
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setInviteEmails({
                ...inviteEmails,
                [teamId]: ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invitation failed"
            );
        }
    };

    // Accept or Reject Invitation
    const handleInvitationResponse = async (invitationId, action) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/teams/respond-invitation",
                {
                    invitationId: invitationId,
                    action: action
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            fetchInvitations();
            fetchMyTeams();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    return (

        <div className="min-h-screen bg-green-100 p-6">

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Team Management
            </h1>

            {/* Create Team */}

            <div className="bg-white rounded-xl shadow-md p-6 max-w-xl mb-8">

                <h2 className="text-xl font-semibold mb-5">
                    Create New Team
                </h2>

                <form
                    onSubmit={handleCreateTeam}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        name="teamName"
                        value={teamData.teamName}
                        onChange={handleChange}
                        placeholder="Enter team name"
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    <textarea
                        name="description"
                        value={teamData.description}
                        onChange={handleChange}
                        placeholder="Enter team description"
                        rows="3"
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Creating..." : "Create Team"}
                    </button>

                </form>

            </div>

            {/* Pending Invitations */}

            <div className="mb-8">

                <h2 className="text-2xl font-bold mb-5">
                    Pending Invitations
                </h2>

                {invitations.length === 0 ? (

                    <p className="text-gray-500">
                        No pending invitations.
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {invitations.map((invitation) => (

                            <div
                                key={invitation._id}
                                className="bg-white p-6 rounded-xl shadow-md"
                            >

                                <h3 className="text-xl font-bold text-gray-800">
                                    {invitation.teamId.teamName}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {invitation.teamId.description}
                                </p>

                                <p className="text-sm mt-3">
                                    Invited by: {invitation.invitedBy.name}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {invitation.invitedBy.email}
                                </p>

                                <div className="flex gap-3 mt-5">

                                    <button
                                        onClick={() =>
                                            handleInvitationResponse(
                                                invitation._id,
                                                "Accept"
                                            )
                                        }
                                        className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        Accept
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleInvitationResponse(
                                                invitation._id,
                                                "Reject"
                                            )
                                        }
                                        className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                                    >
                                        Reject
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {/* My Teams */}

            <div>

                <h2 className="text-2xl font-bold mb-5">
                    My Teams
                </h2>

                {teams.length === 0 ? (

                    <p className="text-gray-500">
                        You haven't joined any teams yet.
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {teams.map((team) => (

                            <div
                                key={team._id}
                                className="bg-white p-6 rounded-xl shadow-md"
                            >

                                <h3 className="text-xl font-bold text-gray-800">
                                    {team.teamName}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {team.description}
                                </p>

                                {/* Team Members */}

                                <h4 className="font-semibold mt-5 mb-3">
                                    Team Members
                                </h4>

                                {team.members.map((member) => (

                                    <div
                                        key={member.userId?._id}
                                        className="border-b py-2"
                                    >

                                        <p className="font-medium">
                                            {member.userId?.name}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {member.userId?.email}
                                        </p>

                                        <span className="text-xs text-blue-600">
                                            {member.role}
                                        </span>

                                    </div>

                                ))}

                                {/* Leader Only Manage Projects Button */}

                                {team.members.some(
                                    (member) =>
                                        member.userId?._id === currentUserId &&
                                        member.role === "Leader"
                                ) && (

                                    <button
                                        onClick={() =>
                                            navigate(`/projects?teamId=${team._id}`)
                                        }
                                        className="mt-5 w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700"
                                    >
                                        Manage Projects →
                                    </button>

                                )}

                                {/* Invite Member */}

                                <div className="mt-5 border-t pt-4">

                                    <h4 className="font-semibold mb-3">
                                        Invite Member
                                    </h4>

                                    <div className="flex gap-2">

                                        <input
                                            type="email"
                                            value={inviteEmails[team._id] || ""}
                                            onChange={(e) =>
                                                setInviteEmails({
                                                    ...inviteEmails,
                                                    [team._id]: e.target.value
                                                })
                                            }
                                            placeholder="Enter registered email"
                                            className="flex-1 border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
                                        />

                                        <button
                                            onClick={() => handleInvite(team._id)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                        >
                                            Invite
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );
}

export default Team;
