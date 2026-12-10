
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, "Task title is required"]
    },

    description: {
        type: String,
        required: [true, "Task description is required"]
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    startDate: {
        type: Date,
        required: [true, "Start date is required"]
    },

    endDate: {
        type: Date,
        required: [true, "End date is required"]
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
