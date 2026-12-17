const Yoga = require("../models/Yoga");

// Get All Yoga Poses
const getAllYoga = async (req, res) => {
    try {
        const yogaPoses = await Yoga.find();

        res.status(200).json({
            message: "Yoga poses fetched successfully",
            count: yogaPoses.length,
            yogaPoses
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Search and filter yoga poses
const searchYoga = async (req, res) => {
    try {
        const { search, difficulty } = req.query;
        const filter = {};

        if (search) {
            filter.poseName = { $regex: search, $options: "i" };
        }

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        const yogaPoses = await Yoga.find(filter);

        res.status(200).json({
            message: "Yoga poses searched successfully",
            count: yogaPoses.length,
            yogaPoses
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get beginner-friendly yoga routine for a selected goal
const getYogaRoutine = async (req, res) => {
    try {
        const { goal } = req.query;

        const allowedGoals = [
            "flexibility",
            "relaxation",
            "balance",
            "generalFitness"
        ];

        if (!goal || !allowedGoals.includes(goal)) {
            return res.status(400).json({
                message: "Please provide a valid goal: flexibility, relaxation, balance, or generalFitness."
            });
        }

        const yogaPoses = await Yoga.find({
            difficulty: "Beginner",
            goals: goal
        }).select("poseName description benefits imageUrl difficulty duration goals");

        res.status(200).json({
            goal,
            count: yogaPoses.length,
            yogaPoses
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch yoga routine.",
            error: error.message
        });
    }
};


// Add a Yoga Pose
const createYoga = async (req, res) => {
    try {
        const {
            poseName,
            description,
            benefits,
            imageUrl,
            difficulty,
            duration,
            goals,
            category
        } = req.body;

        // Check required fields
        if (
            typeof poseName !== "string" ||
            !poseName.trim() ||
            typeof description !== "string" ||
            !description.trim()
        ) {
            return res.status(400).json({
                message: "Pose name and description are required"
            });
        }

        // Validate difficulty
        const allowedDifficulties = [
            "Beginner",
            "Intermediate",
            "Advanced"
        ];

        if (
            difficulty !== undefined &&
            !allowedDifficulties.includes(difficulty)
        ) {
            return res.status(400).json({
                message: "Difficulty must be Beginner, Intermediate, or Advanced"
            });
        }

        // Validate duration
        if (
            duration !== undefined &&
            (!Number.isFinite(Number(duration)) || Number(duration) < 1)
        ) {
            return res.status(400).json({
                message: "Duration must be a number greater than 0"
            });
        }

        // Validate benefits
        if (
            benefits !== undefined &&
            (!Array.isArray(benefits) ||
                !benefits.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                message: "Benefits must be an array of text values"
            });
        }

        // Validate goals
        const allowedGoals = [
            "flexibility",
            "relaxation",
            "balance",
            "generalFitness"
        ];

        if (
            goals !== undefined &&
            (!Array.isArray(goals) ||
                !goals.every(goal => allowedGoals.includes(goal)))
        ) {
            return res.status(400).json({
                message: "Goals must be valid goal values"
            });
        }

        // Validate imageUrl
        if (imageUrl !== undefined && typeof imageUrl !== "string") {
            return res.status(400).json({
                message: "Image URL must be text"
            });
        }

        const yogaPose = await Yoga.create({
            poseName: poseName.trim(),
            description: description.trim(),
            benefits,
            imageUrl,
            difficulty,
            duration,
            goals,
             category
        });

        return res.status(201).json({
            message: "Yoga pose added successfully",
            yogaPose
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// Get One Yoga Pose by ID
const getYogaById = async (req, res) => {
    try {
        const yogaPose = await Yoga.findById(req.params.id);

        if (!yogaPose) {
            return res.status(404).json({
                message: "Yoga pose not found"
            });
        }

        res.status(200).json({
            message: "Yoga pose fetched successfully",
            yogaPose
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid yoga pose ID"
        });
    }
};


// Update a Yoga Pose
const updateYoga = async (req, res) => {
    try {
        const yogaPose = await Yoga.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!yogaPose) {
            return res.status(404).json({
                message: "Yoga pose not found"
            });
        }

        res.status(200).json({
            message: "Yoga pose updated successfully",
            yogaPose
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete a Yoga Pose
const deleteYoga = async (req, res) => {
    try {
        const yogaPose = await Yoga.findByIdAndDelete(req.params.id);

        if (!yogaPose) {
            return res.status(404).json({
                message: "Yoga pose not found"
            });
        }

        res.status(200).json({
            message: "Yoga pose deleted successfully",
            yogaPose
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid yoga pose ID"
        });
    }
};

module.exports = {
    getAllYoga,
    createYoga,
    getYogaById,
    updateYoga,
    deleteYoga,
    searchYoga,
    getYogaRoutine
};