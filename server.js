require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require('cookie-parser');
const cors = require('./config/cors');
const router = require("./src/routes/routes");

const app = express();
const PORT = process.env.PORT || 4000;


app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.urlencoded({ limit: '1024mb', extended: true }));
app.use(bodyParser.json({ limit: '1024mb' }));
app.use(cors);
router(app);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});