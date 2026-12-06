const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    uri: {
        type: String,   // uploaded music file er URL
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('music', musicSchema);
