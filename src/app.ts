import cors from "cors";
import express from "express";
import morgan from "morgan";
import { formatInTimeZone } from "date-fns-tz";
import { healthCheckRouter } from "./routes";

morgan.token("iso-date-ist", () => {
  return formatInTimeZone(
    new Date(),
    "Asia/Kolkata",
    "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
  );
});
const morganFormatString =
  "[:iso-date-ist] :method :url :status :response-time ms - :res[content-length]";

const app = express();

app.use(morgan(morganFormatString));
app.use(cors());
app.use(express.json());

app.use("/api/healthcheck", healthCheckRouter);

export default app;
