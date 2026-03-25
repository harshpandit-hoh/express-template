import * as dotenv from "dotenv";
dotenv.config();
import { connectDB, disconnect } from "./database";
import app from "./app";
const PORT = process.env.PORT || 3004;

(async () => {
  try {
    try {
      await connectDB().then();
      app.listen(PORT, () => {
        console.log(`LLM Brain Server running on http://localhost:${PORT}`);
      });
      process.on("SIGINT", async () => {
        console.log("\nSIGINT signal received. Disconnecting...");
        await disconnect();
      });
    } catch (error: unknown) {
      console.error(`Server initialization failed with the error ${error}`);
      throw error;
    }
  } catch (error) {}
})();
