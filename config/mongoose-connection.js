const mongoose = require("mongoose");
const config = require("config");

const dbgr = require("debug")("development:mongoose");
// export DEBUG=development:* to print in console.

mongoose
  .connect(`${config.get("MONGODB_URI")}/BagApp`)
  .then(function () {
    dbgr("Connected");
  })
  .catch(function (err) {
    dbgr(err);
  });

module.exports = mongoose.connection;
