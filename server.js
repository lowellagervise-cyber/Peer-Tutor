
server.js
100%
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { connectDB, pool } = require("./config/db");

// =====================================
// ROUTE IMPORTS
// =====================================

const authRoutes = require("./routes/authRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const userRoutes = require("./routes/userRoutes");
const tutorRoutes = require("./routes/tutorRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const sessionNoteRoutes = require("./routes/sessionNoteRoutes");

const app = express();

// =====================================
// MIDDLEWARE CONFIGURATION
// =====================================

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================
// API ROUTES
// =====================================

app.use("/api/auth", authRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tutors", tutorRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/session-notes", sessionNoteRoutes);

// =====================================
// API HEALTH CHECK
// =====================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "InnovIT API is running!",
        database: "innovit_db"
    });
});

app.get("/api/health", async (req, res, next) => {
    try {
        const [rows] = await pool.query("SELECT 1 AS database_status");

        res.status(200).json({
            success: true,
            message: "InnovIT API and database are working!",
            database: "connected",
            database_status: rows[0].database_status
        });
    } catch (error) {
        next(error);
    }
});

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });
});

// =====================================
// CENTRALIZED ERROR HANDLER
// =====================================

app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.status
            ? err.message
            : "Internal Server Error"
    });
});

// =====================================
// START SERVER
// =====================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`InnovIT API running at http://localhost:${PORT}`);
            console.log("Environment:", process.env.NODE_ENV || "development");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

Displaying package.json.
