const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require("../controller/projectController");

router.post("/create", authmiddleware, createProject);
router.get("/myprojects", authmiddleware, getProjects);
router.get("/:id", authmiddleware, getProjectById);
router.put("/:id", authmiddleware, updateProject);
router.delete("/:id", authmiddleware, deleteProject);

module.exports = router;