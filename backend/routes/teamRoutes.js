
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTeam,
    getMyTeams,
    sendInvitation,
    getPendingInvitations,
    respondToInvitation
} = require("../controller/teamController");

// Create Team
router.post(
    "/create",
    authmiddleware,
    createTeam
);

// Get My Teams
router.get(
    "/myteams",
    authmiddleware,
    getMyTeams
);

// Send Team Invitation
router.post(
    "/invite",
    authmiddleware,
    sendInvitation
);

// Get Pending Invitations
router.get(
    "/pending-invitations",
    authmiddleware,
    getPendingInvitations
);

// Accept / Reject Invitation
router.post(
    "/respond-invitation",
    authmiddleware,
    respondToInvitation
);

module.exports = router;
