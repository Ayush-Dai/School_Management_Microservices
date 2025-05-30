require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const logger = require('./utils/logger');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorHandler');
const connectToDB = require('./database/connectDB');
const routes = require('./routes/class-routes');


const PORT = process.env.PORT;

const app = express();


//middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use(cookieParser());


app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`);
    logger.info(`Request body, ${req.body}`);
    next();
});

//database
connectToDB();

//routes
app.use('/api/class', routes);


//server start
async function startServer() {
    try {
        app.listen(PORT, () => {
            logger.info(`class service running on port ${PORT}`);
        });
    } catch (error) {
        logger.error('Failed to connect to server');
        process.exit(1);
    }
}

startServer();


//unhandled promise rejection
process.on('unhandledRejection', (reason, promise) => {
    logger.error('unhandledRejection at', promise, "reason:", reason);
})



