const DatabaseException = require('../../exceptions/databaseExceptions');
const {mysqlPool} = require("../../config/db");

class BaseModel {
  constructor(pool) {
    this.pool = pool;
  }

  async query(sql, params = []) {
     try {
      const [rows] = await this.pool.query(sql, params);
      return rows;
     } catch (err) {
      console.log(err)
       throw new DatabaseException(err.message);
     }
  }

  async queryOne(sql, params = []) {
    const rows = await this.query(sql, params);
    return rows[0] || null;
  }
}

module.exports = new BaseModel(mysqlPool);