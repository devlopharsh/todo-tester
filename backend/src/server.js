const http = require("http");
require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/db");

const PORT = process.env.PORT || 5000;

const pingHealthRoute = () => {
  const options = {
    hostname: "127.0.0.1",
    port: PORT,
    path: "/health",
    method: "GET",
  };

  const req = http.request(options, (res) => {
    res.resume();

    res.on("end", () => {
      console.log(
        `Health check pinged /health with status ${res.statusCode}`
      );
    });
  });

  req.on("error", (error) => {
    console.error("Health check failed:", error.message);
  });

  req.end();
};

const startServer = async () => {
  try {
    await connectDatabase();

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);

      pingHealthRoute();
      setInterval(pingHealthRoute, 20000);
    });

    process.on("SIGTERM", () => {
      server.close(() => process.exit(0));
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();