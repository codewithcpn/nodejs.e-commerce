const express = require("express");

const app = express();
const mongoose = require("mongoose");

const dotenv = require("dotenv").config();

const i18next = require("i18next");
const backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");

i18next
    .use(backend)       
    .use(middleware.LanguageDetector)
    .init({
        fallbackLng: "en",
        backend: {
            loadPath: "./locales/{{lng}}/translation.json",
        },
    });


const port = process.env.PORT;
const api = process.env.API;

app.use(middleware.handle(i18next));

app.get(`/${api}/health`, (req, res) => {
    res.send("API is working ok");
});

mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => {
        console.log("Database connection successful");  
    })
    .catch((err) => {
        console.log("Database connection error: ", err);
    });

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});