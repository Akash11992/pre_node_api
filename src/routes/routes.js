const express = require("express");
const Register = require("../routes/authModule/register");



module.exports = (app) => {
      app.use("/api", Register);
};