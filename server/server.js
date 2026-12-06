import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import mongoose from "mongoose";
import dns from "dns";
import adminRoutes from "./routes/admin.js";
import projectRoutes from "./routes/projects.js";

dns.setServers(["8.8.8.8"]);

const required = ["MONGO_URI", "JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD", "CLIENT_URL"];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing env values: ${missing.join(", ")}`);
  process.exit(1);
}
if (process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET is too short (min 32 characters)");
  process.exit(1);
}

const PORT = process.env.PORT || 5000;
const allowedOrigins = process.env.CLIENT_URL.split(",").map((url) => url.trim());

mongoose.set("sanitizeFilter", true);

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.status(200).json("working");
});

app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);


app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});


app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request too large" });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

startServer();