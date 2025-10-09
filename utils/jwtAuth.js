const jwt = require("jsonwebtoken");

exports.verifyJwt = async (req) => {
    if (!req.headers.authorization) {
        throw { message: 'Token not present!', code: 401 };
    }

    const token = req.headers.authorization.split(" ")[1];

    try {
        const userDetails = await jwt.verify(token, process.env.SECRET_KEY)
        return userDetails;
    } catch (error) {
        throw { message: 'Invalid Token!', code: 401 };
    }
};

// Function to check if a token has expired
exports.checkTokenExpired = (token) => {
  try {
    const decoded = jwt.decode(token, { complete: true });
    if (!decoded || !decoded.payload.exp) {
      throw new Error('Invalid token');
    }
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.payload.exp < currentTime;
  } catch (error) {
    console.error('Error decoding token:', error.message);
    return false; 
  }
};