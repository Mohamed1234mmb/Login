require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
const validConnection = require('./connection/connect');
validConnection();

//middleware

const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true
}

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));



app.use(cors(corsOptions))
app.use('/', require('./routes/authRoutes'));
const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`Server is running on port ${port}`));