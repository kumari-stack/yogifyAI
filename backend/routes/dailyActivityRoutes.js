const express = require("express");
const router = express.Router();

const {
    getTodayActivity,
    addYogaMinutes,
    addAppUsageMinutes
} = require("../controllers/dailyActivityController");

const authMiddleware = require("../middleware/authMiddleware");

// 📊 Get Today's Activity
router.get("/today", authMiddleware, getTodayActivity);

// 🧘 Save Yoga Minutes
router.post("/yoga", authMiddleware, addYogaMinutes);

// ⏱️ Save App Usage Minutes
router.post("/app-usage", authMiddleware, addAppUsageMinutes);

module.exports = router;