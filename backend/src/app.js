const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const { errorHandler } = require('./middlewares/error.middleware');
require('dotenv').config();



const authRoutes = require('./routes/v1/auth.routes');
const tasksRoutes = require('./routes/v1/tasks.routes');


const app = express();
app.use(helmet());
app.use(morgan('dev'));
app.use(bodyParser.json());


app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', tasksRoutes);


// health
app.get('/health', (req, res) => res.json({ ok: true }));


app.use(errorHandler);
module.exports = app;