const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    msg: {
        type: String,
        maxLength: 50
    },
    createdAt: {
        type: Date,
        required: true
    }
});

module.exports = mongoose.model('Chat', chatSchema);