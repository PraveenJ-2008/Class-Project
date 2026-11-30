const express = require("express")
const router = express.Router();

const { registerUser, loginuser } = require("../controller/userController")

console.log("Register:", typeof registerUser);
console.log("Login:", typeof loginuser);

router.post("/register", registerUser);
router.post("/login", loginuser);

module.exports = router;