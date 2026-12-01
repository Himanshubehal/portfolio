import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import dns from "dns";
import adminRoutes from "./routes/admin.js";
import projectRoutes from "./routes/projects.js";
dns.setServers(["8.8.8.8"]);
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json("working");
});

app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);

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
