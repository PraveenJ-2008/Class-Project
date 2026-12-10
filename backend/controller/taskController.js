
const Task = require("../models/task");

// Create Task
const createTask = async (req, res, next) => {
    try {

        const { title, description, startDate, endDate } = req.body;

        // Check required fields
        if (!title || !description || !startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Convert dates
        const start = new Date(startDate);
        const end = new Date(endDate);

        // Check valid dates
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid date"
            });
        }

        // Check start and end date
        if (end < start) {
            return res.status(400).json({
                success: false,
                message: "End date must be after start date"
            });
        }

        // Create new task
        const task = new Task({
            title,
            description,
            userId: req.user.id,
            startDate: start,
            endDate: end
        });

        // Save task in database
        await task.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// Get logged-in user's tasks
const getMyTasks = async (req, res, next) => {
    try {

        const tasks = await Task.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// Update Task
const updateTask = async (req, res, next) => {
    try {
        const { title, description, startDate, endDate, status } = req.body;

        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (status !== undefined) task.status = status;

        if (startDate !== undefined) {
            const start = new Date(startDate);

            if (isNaN(start.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid start date"
                });
            }

            task.startDate = start;
        }

        if (endDate !== undefined) {
            const end = new Date(endDate);

            if (isNaN(end.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid end date"
                });
            }

            task.endDate = end;
        }

        if (task.endDate < task.startDate) {
            return res.status(400).json({
                success: false,
                message: "End date must be after start date"
            });
        }

        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// Delete Task
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getMyTasks,
    updateTask,
    deleteTask
};
