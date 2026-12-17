const express = require("express");
const router = express.Router();

const { chatWithYogify } = require("../controllers/chatController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, chatWithYogify);

module.exports = router;