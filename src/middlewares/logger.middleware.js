import fs from "fs/promises";
import path from "path";

const logDirectory = path.join(process.cwd(), "logs");
const logFile = path.join(logDirectory, "sample_logs.log");

const logger = async (req, res, next) => {
  const startTime = Date.now();

  res.on("finish", async () => {
    try {
      await fs.mkdir(logDirectory, { recursive: true });

      const date = new Date().toISOString();
      const httpMethod = req.method;
      const url = req.originalUrl;
      const statusCode = res.statusCode;
      const responseTime = Date.now() - startTime;

      const logData = `[${date}] ${httpMethod} ${url} ${statusCode} - ${responseTime}ms\n`;

      await fs.appendFile(logFile, logData);
    } catch (error) {
      console.error("Logger Error:", error.message);
    }
  });

  next();
};

export default logger;
