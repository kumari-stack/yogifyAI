const mongoose = require("mongoose");
const Progress = require("../models/Progress");
const Yoga = require("../models/Yoga");

// Save completed yoga session
const addProgress = async (req, res) => {
    try {
        const { yogaPose, duration } = req.body;

        if (!yogaPose || !duration) {
            return res.status(400).json({
                message: "Yoga pose and duration are required."
            });
        }

        if (!mongoose.Types.ObjectId.isValid(yogaPose)) {
            return res.status(400).json({
                message: "Invalid yoga pose ID."
            });
        }

        if (!Number.isFinite(Number(duration)) || Number(duration) < 1) {
            return res.status(400).json({
                message: "Duration must be at least 1 minute."
            });
        }

        const poseExists = await Yoga.findById(yogaPose);

        if (!poseExists) {
            return res.status(404).json({
                message: "Yoga pose not found."
            });
        }

        const progress = await Progress.create({
            user: req.user.id,
            yogaPose,
            duration: Number(duration)
        });

        res.status(201).json({
            message: "Yoga progress saved successfully.",
            progress
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to save progress.",
            error: error.message
        });
    }
};

// Get logged-in user's progress
const getMyProgress = async (req, res) => {
    try {
        const progress = await Progress.find({
            user: req.user.id
        })
            .populate("yogaPose", "poseName difficulty imageUrl")
            .sort({ completedAt: -1 });

        res.status(200).json({
            count: progress.length,
            progress
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch progress.",
            error: error.message
        });
    }
};

// Get logged-in user's progress summary
const getProgressSummary = async (req, res) => {
    try {
        const summary = await Progress.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id: null,
                    totalSessions: { $sum: 1 },
                    totalMinutes: { $sum: "$duration" }
                }
            }
        ]);

        res.status(200).json({
            totalSessions: summary[0]?.totalSessions || 0,
            totalMinutes: summary[0]?.totalMinutes || 0
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch progress summary.",
            error: error.message
        });
    }
};

// Get logged-in user's current week's calendar progress
const getWeeklyProgress = async (req, res) => {
    try {
        const today = new Date();

        // Monday ko week ka first day maana hai
        const day = today.getDay();
        const diffToMonday = day === 0 ? 6 : day - 1;

        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - diffToMonday);
        weekStart.setHours(0, 0, 0, 0);

        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);

        const weeklyProgress = await Progress.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id),
                    completedAt: {
                        $gte: weekStart,
                        $lt: weekEnd
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$completedAt"
                        }
                    },
                    sessions: { $sum: 1 },
                    totalMinutes: { $sum: "$duration" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.status(200).json({
            weekStart,
            weekEnd,
            weeklyProgress
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch weekly progress.",
            error: error.message
        });
    }
};


module.exports = {
    addProgress,
    getMyProgress,
    getProgressSummary,
    getWeeklyProgress
};