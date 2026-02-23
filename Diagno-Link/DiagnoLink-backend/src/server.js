const http = require("http");
const dotenv = require("dotenv");
const app = require("./app");
const { connectToDatabase } = require("./config/db");

dotenv.config();

const PORT = process.env.PORT || 8080;

async function startServer() {
  await connectToDatabase();

  const server = http.createServer(app);

  server.listen(PORT, () => {
    console.log(`DiagnoLink backend running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});

