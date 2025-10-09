const BaseException = require("./baseException");
class NotFoundException extends BaseException {
  constructor(message = "Resource Not Found") {
    super(message, 404);
  }
}

 
module.exports = NotFoundException;