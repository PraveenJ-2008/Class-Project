
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getMyTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");

// Create Task
router.post(
    "/create",
    authmiddleware,
    createTask
);

// Get logged-in user's tasks
router.get(
    "/mytasks",
    authmiddleware,
    getMyTasks
);

// Update Task
router.patch("/update/:id", authmiddleware, updateTask);

// Delete Task
router.delete("/delete/:id", authmiddleware, deleteTask);


module.exports = router;
