const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors(
    {
        origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    }
));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);




// Test API
app.get("/", (req, res) => {
  res.send("Backend API is running!");
});

const PORT = process.env.PORT || 5000;

// Export the Express app so it can be used by Vercel serverless functions
module.exports = app;

// Start the server only when executed directly (local development)
if (require.main === module) {
    // Database connection
    connectDB()
        .then(() => {

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            
        });
    })
        .catch((error) => {
            console.error('Database Connection Failed:', error.message);
            process.exit(1);
        });
}
