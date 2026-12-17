const DailyActivity = require("../models/DailyActivity");

// 📅 Get Today's Date (India)
const getTodayDate = () => {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
};


// 📊 Get Logged-in User's Daily Activity
const getTodayActivity = async (req, res) => {
    try {
        const today = getTodayDate();

        let activity = await DailyActivity.findOne({
            user: req.user.id,
            date: today
        });

        if (!activity) {
            activity = await DailyActivity.create({
                user: req.user.id,
                date: today
            });
        }

        res.status(200).json({
            message: "Daily activity fetched successfully.",
            activity
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch daily activity.",
            error: error.message
        });
    }
};


// 🧘 Save Yoga Practice Minutes
const addYogaMinutes = async (req, res) => {
    try {
        const { minutes } = req.body;

        if (
            !Number.isFinite(Number(minutes)) ||
            Number(minutes) <= 0 ||
            Number(minutes) > 180
        ) {
            return res.status(400).json({
                message: "Yoga minutes must be between 0 and 180."
            });
        }

        const today = getTodayDate();

        const activity = await DailyActivity.findOneAndUpdate(
            {
                user: req.user.id,
                date: today
            },
            {
                $inc: {
                    yogaMinutes: Number(minutes)
                },
                $setOnInsert: {
                    dailyGoal: 25
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Yoga minutes saved successfully.",
            activity
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to save yoga minutes.",
            error: error.message
        });
    }
};


// ⏱️ Save Active App Usage Minutes
const addAppUsageMinutes = async (req, res) => {
    try {
        const { minutes } = req.body;

        if (
            !Number.isFinite(Number(minutes)) ||
            Number(minutes) <= 0 ||
            Number(minutes) > 720
        ) {
            return res.status(400).json({
                message: "App usage minutes must be between 0 and 720."
            });
        }

        const today = getTodayDate();

        const activity = await DailyActivity.findOneAndUpdate(
            {
                user: req.user.id,
                date: today
            },
            {
                $inc: {
                    appUsageMinutes: Number(minutes)
                },
                $setOnInsert: {
                    dailyGoal: 25
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "App usage saved successfully.",
            activity
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to save app usage.",
            error: error.message
        });
    }
};


module.exports = {
    getTodayActivity,
    addYogaMinutes,
    addAppUsageMinutes
};