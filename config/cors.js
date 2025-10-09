const cors = require('cors');

const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:4200"
  ],
  credentials: true,
};

module.exports = cors(corsOptions);

