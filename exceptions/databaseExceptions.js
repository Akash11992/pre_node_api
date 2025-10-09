const BaseException = require("./baseException");
class DatabaseException extends BaseException {
    constructor(message = "A database error occurred", statusCode = 500) {
      console.log(message)
      super(message, statusCode);
    }
  }
  
  module.exports = DatabaseException;