const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const { rateLimit } = require("express-rate-limit");

const Contact = require("./models/Contact");

const app = express();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });

// Middleware
app.use(cors({
    origin: "https://priyanshi114.github.io"
}));

app.use(express.json());

// Contact form rate limiter
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: "Too many messages submitted. Please try again after 15 minutes."
    }
});


// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Priyanshi's Portfolio Backend!");
});

// Contact Form API
app.post("/api/contact", contactLimiter, async (req, res) => {

    const { name, email, message } = req.body;

    // Validate input
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !message.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });
    }

    // Check message length
    if (message.trim().length > 1000) {
        return res.status(400).json({
            success: false,
            message: "Message cannot exceed 1000 characters."
        });
    }

    // Check name length
    if (name.trim().length > 50) {
        return res.status(400).json({
            success: false,
            message: "Name cannot exceed 50 characters."
        });
    }

    try {

        const newMessage = new Contact({
            name: name.trim(),
            email: email.trim(),
            message: message.trim()
        });

        // Save message in MongoDB
        await newMessage.save();

        console.log("New message saved in MongoDB!");

        res.status(201).json({
            success: true,
            message: "Your message has been received!"
        });

    } catch (error) {

        console.error("Error saving message:", error);

        res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });

    }

});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});