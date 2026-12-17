const mongoose = require("mongoose");

const dailyActivitySchema = new mongoose.Schema(
    {
        // 👤 Kis user ka activity record hai
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // 📅 Activity ki date
        date: {
            type: String,
            required: true
        },

        // 🧘 Total Yoga Practice Minutes
        yogaMinutes: {
            type: Number,
            default: 0,
            min: 0
        },

        // ⏱️ Total Active App Usage Minutes
        appUsageMinutes: {
            type: Number,
            default: 0,
            min: 0
        },

        // 🎯 Daily Yoga Goal
        dailyGoal: {
            type: Number,
            default: 25
        }
    },
    {
        timestamps: true
    }
);

// Ek user ke ek din ka sirf ek record
dailyActivitySchema.index(
    { user: 1, date: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    "DailyActivity",
    dailyActivitySchema
);