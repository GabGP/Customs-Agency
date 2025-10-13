const express = require('express');
const cors = require("cors");

const app = express();
app.use(express.json());

const port = 4200;
const allowedOrigins =
    [
        `https://localhost:${port}`,
        `http://192.168.0.6:${port}`,
        `http://26.94.87.242:${port}`
    ];

app.use((req, res, next) => {

    const origin = req.headers.origin;

    // To limit access to only allowed origins
    if (allowedOrigins.includes(origin)) {
        res.header('Access-Control-Allow-Origin', origin);
    }

    //res.header('Access-Control-Allow-Origin', origin); // Open access to all origins.
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();

});

app.use(cors());

module.exports = app;