const mongoose = require("mongoose");

// Define the structure of a contact message
const contactSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }

});

// Create the Contact model
const Contact = mongoose.model("Contact", contactSchema);

// Export the model
module.exports = Contact;