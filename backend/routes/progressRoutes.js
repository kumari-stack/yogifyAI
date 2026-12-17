const express = require("express");
const router = express.Router();

const {
    addProgress,
    getMyProgress,
    getProgressSummary,
    getWeeklyProgress
} = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, addProgress);
router.get("/my", authMiddleware, getMyProgress);
router.get("/summary", authMiddleware, getProgressSummary);
router.get("/weekly", authMiddleware, getWeeklyProgress);

module.exports = router;