const Team = require("../models/team");
const User = require("../models/user");
const TeamInvitation = require("../models/teamInvitation");

// Create Team
const createTeam = async (req, res, next) => {
    try {

        const { teamName, description } = req.body;

        if (!teamName) {
            return res.status(400).json({
                success: false,
                message: "Team name is required"
            });
        }

        const team = new Team({
            teamName,
            description,
            createdBy: req.user.id,

            members: [
                {
                    userId: req.user.id,
                    role: "Leader"
                }
            ]
        });

        await team.save();

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: team
        });

    } catch (error) {
        next(error);
    }
};


// Get My Teams
const getMyTeams = async (req, res, next) => {
    try {

        const teams = await Team.find({
            "members.userId": req.user.id
        }).populate("members.userId", "name email");

        res.status(200).json({
            success: true,
            message: "Teams fetched successfully",
            data: teams
        });

    } catch (error) {
        next(error);
    }
};

// Send Team Invitation
const sendInvitation = async (req, res, next) => {
    try {
        const { teamId, email } = req.body;

        if (!teamId || !email) {
            return res.status(400).json({
                success: false,
                message: "Team ID and email are required"
            });
        }

        // Check team exists
        const team = await Team.findById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        // Debug IDs
console.log("Team Created By:", team.createdBy.toString());
console.log("Logged In User:", req.user.id);

        // Only team leader can invite
        if (team.createdBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can send invitations"
            });
        }

        // Find registered user
        const invitedUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (!invitedUser) {
            return res.status(404).json({
                success: false,
                message: "User is not registered"
            });
        }

        // Prevent inviting yourself
        if (invitedUser._id.toString() === req.user.id) {
            return res.status(400).json({
                success: false,
                message: "You cannot invite yourself"
            });
        }

        // Check if already a member
        const alreadyMember = team.members.some(
            member => member.userId.toString() === invitedUser._id.toString()
        );

        if (alreadyMember) {
            return res.status(400).json({
                success: false,
                message: "User is already a team member"
            });
        }

        // Check pending invitation
        const existingInvitation = await TeamInvitation.findOne({
            teamId,
            invitedUser: invitedUser._id,
            status: "Pending"
        });

        if (existingInvitation) {
            return res.status(400).json({
                success: false,
                message: "Invitation already sent"
            });
        }

        const invitation = new TeamInvitation({
            teamId,
            invitedBy: req.user.id,
            invitedUser: invitedUser._id
        });

        await invitation.save();

        res.status(201).json({
            success: true,
            message: "Invitation sent successfully",
            data: invitation
        });

    } catch (error) {
        next(error);
    }
};

// Get Pending Invitations
const getPendingInvitations = async (req, res, next) => {
    try {

        const invitations = await TeamInvitation.find({
            invitedUser: req.user.id,
            status: "Pending"
        })
        .populate("teamId", "teamName description")
        .populate("invitedBy", "name email");

        res.status(200).json({
            success: true,
            message: "Pending invitations fetched successfully",
            data: invitations
        });

    } catch (error) {
        next(error);
    }
};

// Respond to Team Invitation
const respondToInvitation = async (req, res, next) => {
    try {
        const { invitationId, action } = req.body;

        if (!invitationId || !action) {
            return res.status(400).json({
                success: false,
                message: "Invitation ID and action are required"
            });
        }

        if (!["Accept", "Reject"].includes(action)) {
            return res.status(400).json({
                success: false,
                message: "Invalid action"
            });
        }

        // Find invitation
        const invitation = await TeamInvitation.findOne({
            _id: invitationId,
            invitedUser: req.user.id,
            status: "Pending"
        });

        if (!invitation) {
            return res.status(404).json({
                success: false,
                message: "Pending invitation not found"
            });
        }

        if (action === "Accept") {

            const team = await Team.findById(invitation.teamId);

            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: "Team not found"
                });
            }

            // Add invited user as team member
            team.members.push({
                userId: req.user.id,
                role: "Member"
            });

            await team.save();

            invitation.status = "Accepted";

        } else {
            invitation.status = "Rejected";
        }

        await invitation.save();

        res.status(200).json({
            success: true,
            message: `Invitation ${action.toLowerCase()}ed successfully`
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTeam,
    getMyTeams,
    sendInvitation,
    getPendingInvitations,
    respondToInvitation
};
