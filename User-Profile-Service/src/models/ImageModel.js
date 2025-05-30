const mongoose = require('mongoose');

const ImageSchema = new mongoose.Schema({
    publicId: {
        type: String,
        required: true
    },
    originalName: {
        type: String,
        required: true
    },
    mimeType: {
        type: String,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    userId: {
        type:String,
        required: true
    }
}, { timestamps: true });

const ImageMedia = mongoose.model('ImageMedia', ImageSchema);
module.exports = ImageMedia;