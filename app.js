import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();

const morganFormat = app.get("env") === "development" ? "dev" : "short";

app.use(morgan(morganFormat));

app.use(cors());

app.use(express.json());

app.get("/api/crash", () => {
  throw new Error("Щось зламалось");
});

app.get("/api/health", (req, res, next) => {
  res.json({ status: "ok" });
});

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const { message = "Server error", status = 500 } = err;
  res.status(status).json({ message });
});

export default app;
