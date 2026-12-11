
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    projectName: {
        type: String,
        required: [true, "Project name is required"],
        trim: true
    },

    description: {
        type: String,
        required: [true, "Project description is required"]
    },

    teamId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
