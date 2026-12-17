const express = require("express");
const router = express.Router();

const {
    getAllYoga,
    createYoga,
    getYogaById,
    updateYoga,
    deleteYoga,
    searchYoga,
    getYogaRoutine
} = require("../controllers/yogaController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Search and filter yoga poses
router.get("/search", searchYoga);

// Get all yoga poses
router.get("/", getAllYoga);

router.get("/routine", getYogaRoutine);

// Get one yoga pose by ID
router.get("/:id", getYogaById);

// Admin only: Add a yoga pose
router.post("/", authMiddleware, adminMiddleware, createYoga);

// Admin only: Update a yoga pose
router.put("/:id", authMiddleware, adminMiddleware, updateYoga);

// Admin only: Delete a yoga pose
router.delete("/:id", authMiddleware, adminMiddleware, deleteYoga);

module.exports = router;