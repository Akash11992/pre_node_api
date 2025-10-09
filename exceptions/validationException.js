const BaseException = require("./baseException");
class ValidationException extends BaseException {
  constructor(message = "Validation Failed") {
    super(message, 400);
  }
}
  
module.exports = ValidationException