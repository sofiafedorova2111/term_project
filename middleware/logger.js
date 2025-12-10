
const fs = require("fs");
const path = require("path");

const logFilePath = path.resolve("requests.log");

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const urlPath = req.originalUrl;

  const opString = `REQ: ${timestamp} || ${method} || ${urlPath}\n`;

  fs.appendFile(logFilePath, opString, (error) => {
    if (error) {
      console.error("Error writing to requests.log:", error);
    }
  });

  next();
};

   




module.exports = logger;
