require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const logger = require('./utils/logger');
const { connectToRabbitMQ, consumeEvent } = require('./utils/rabbitmq');
const { handleConsumedUser, handleClassNameOfStudent, handleRemovedStudentFromClass } = require('./eventHandlers/UserManager');
const cookieParser = require('cookie-parser');
const { rateLimitOpt } = require('./utils/rate-limiter');
const errorHandler = require('./middleware/errorHandler');
const connectToDB = require('./database/connectDB');
const routes = require('./routes/userProfileRoutes');


const PORT = process.env.PORT;

const app = express();

//middleware
app.use(helmet());
app.use(cors());
app.use(rateLimitOpt);
app.use(errorHandler);
app.use(cookieParser());
app.use(express.json());


app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`);
    logger.info(`Request body, ${req.body}`);
    next();
});

//database
connectToDB();

//routes
app.use('/api/profile', routes);


//server start
async function startServer() {
    try {
        await connectToRabbitMQ();

        //consume all the events
        await consumeEvent('user.created', handleConsumedUser);
        await consumeEvent('student.added', handleClassNameOfStudent);
        await consumeEvent('student.removed', handleRemovedStudentFromClass);

        app.listen(PORT, () => {
            logger.info(`User Profile service running on port ${PORT}`);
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