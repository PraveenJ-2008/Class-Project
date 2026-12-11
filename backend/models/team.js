
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    teamName: {
        type: String,
        required: [true, "Team name is required"],
        trim: true
    },

    description: {
        type: String,
        trim: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    members: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },

            role: {
                type: String,
                enum: ["Leader", "Member"],
                default: "Member"
            }
        }
    ]

}, { timestamps: true });

module.exports = mongoose.model("Team", teamSchema);
