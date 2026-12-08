
const express = require("express");
const router = express.Router();

const {
    getusers,
    getuserbyid,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const uploadimage = require("../middleware/uploadmiddleware");

// Get all users
router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// Get logged-in user
router.get(
    "/getuserbyid",
    authmiddleware,
    getuserbyid
);

// Update user profile
router.patch(
    "/updateuserprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

// Upload profile photo
router.post(
    "/uploadprofilephoto",
    authmiddleware,
    uploadimage.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports = router;
