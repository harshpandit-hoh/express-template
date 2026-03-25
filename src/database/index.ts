import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${"mongodb+srv://hash:vQiOJKbmMis3ByT8@default-cluster.jgmr15j.mongodb.net"}/${"hipmis-audit-bot"}`,
    );
    console.info(
      `Database successfully connected!\nDB Host: ${connectionInstance.connection.host}`,
    );
  } catch (error: unknown) {
    console.error(`Database connection failed with the error: `, error);
    process.exit(1);
  }
};

const disconnect = async () => {
  try {
    await mongoose.disconnect();
    console.info("Shutting down the server from ctrl + c");
    process.exit();
  } catch (error: unknown) {
    console.error(`Error shutting down the server: `, error);
    process.exit(1);
  }
};

export { connectDB, disconnect };
