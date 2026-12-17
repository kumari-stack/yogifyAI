require("dotenv").config();
require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
const progressRoutes = require("./routes/progressRoutes");
const express = require("express");
const cors = require("cors");


const authRoutes = require("./routes/authRoutes");
const yogaRoutes = require("./routes/yogaRoutes");
const connectDB = require("./config/db");
const chatRoutes = require("./routes/chatRoutes");
const wellnessRoutes = require("./routes/wellnessRoutes");
const dailyActivityRoutes = require("./routes/dailyActivityRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/yoga", yogaRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/wellness", wellnessRoutes);
app.use("/api/daily-activity", dailyActivityRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to YogifyAI Backend!");
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`YogifyAI Server running on port ${PORT}`);
    });
};

startServer();