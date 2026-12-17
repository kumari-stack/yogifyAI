const express = require("express");
const router = express.Router();

const { getWellnessGuide } = require("../controllers/wellnessController");

router.get("/", getWellnessGuide);

module.exports = router;