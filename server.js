// Load environment variables before importing application configuration.
require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

// Start listening only after MongoDB connects successfully.
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`To-Do API is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start the server:", error.message);
    process.exit(1);
  }
}

startServer();