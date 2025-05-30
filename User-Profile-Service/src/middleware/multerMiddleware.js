const multer = require('multer');
const logger = require('../utils/logger');

// Configure multer for image upload
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
}).single('image');

function multerMiddleware(req, res, next) {
    upload(req, res, function (err) {
        if (err instanceof multer.MulterError) {
            logger.error('Multer error while uploading',);
            return res.status(400).json({
                message: "Multer error while uploading",
                error: err.message,
                stack: err.stack
            });
        } else if (err) {
            logger.error('Unknown error occurred while uploading', err);
            return res.status(500).json({
                message: "Unknown error occurred while uploading",
                error: err.message,
                stack: err.stack
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "No file found"
            });
        }

        next();
    });
}

module.exports = { multerMiddleware };
