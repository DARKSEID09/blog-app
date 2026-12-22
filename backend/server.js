const express = require("express");
const cors = require("cors");
require("dotenv").config();

const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Blog App API!",
        status: "Server is running"
    });
});

// API routes
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

// Start server only when this file is run directly
const PORT = process.env.PORT || 5001;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Blog server running on port ${PORT}`);
    });
}

// Export Express app for testing
module.exports = app;