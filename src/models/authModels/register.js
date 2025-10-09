require("dotenv").config();
const database = require("../baseModels");

const register = async (req, res, next) => {
  const email = req.body.Email;

//  
console.log('model check....');


  return {
    message: "User has been Created",
    Data: ['data'],
    success: true,
    error: false,
  };
};


module.exports = {
  register
};
