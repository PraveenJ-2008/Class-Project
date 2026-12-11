
const Project = require("../models/project");
const Team = require("../models/team");

// Create Project
const createProject = async (req, res, next) => {
    try {

        const { projectName, description, teamId } = req.body;

        // Check required fields
        if (!projectName || !description || !teamId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Find team
        const team = await Team.findById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        // Check team leader
        if (team.createdBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can create projects"
            });
        }

        // Create project
        const project = new Project({
            projectName,
            description,
            teamId,
            createdBy: req.user.id
        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};

// Get Projects
const getProjects = async (req, res, next) => {
    try {

        let projects;

        if (req.user.role === "admin") {

            projects = await Project.find();

        } else {

            const teamIds = await Team.find({
                "members.userId": req.user.id
            }).distinct("_id");

            projects = await Project.find({
                teamId: { $in: teamIds }
            });
        }

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    } catch (error) {
        next(error);
    }
};

// Get Project By ID
const getProjectById = async (req, res, next) => {
    try {

        const { id } = req.params;

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Admin access
        if (req.user.role === "admin") {
            return res.status(200).json({
                success: true,
                message: "Project fetched successfully",
                data: project
            });
        }

        // Check team membership
        const team = await Team.findOne({
            _id: project.teamId,
            "members.userId": req.user.id
        });

        if (!team) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project fetched successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};

// Update Project
const updateProject = async (req, res, next) => {
    try {

        const { id } = req.params;
        const { projectName, description, status } = req.body;

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Admin access
        if (req.user.role !== "admin") {

            const team = await Team.findOne({
                _id: project.teamId,
                createdBy: req.user.id
            });

            if (!team) {
                return res.status(403).json({
                    success: false,
                    message: "Only admin or team leader can update project"
                });
            }
        }

        project.projectName = projectName ?? project.projectName;
        project.description = description ?? project.description;
        project.status = status ?? project.status;

        await project.save();

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};

// Delete Project
const deleteProject = async (req, res, next) => {
    try {

        const { id } = req.params;

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Admin access
        if (req.user.role !== "admin") {

            const team = await Team.findOne({
                _id: project.teamId,
                createdBy: req.user.id
            });

            if (!team) {
                return res.status(403).json({
                    success: false,
                    message: "Only admin or team leader can delete project"
                });
            }
        }

        await Project.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
