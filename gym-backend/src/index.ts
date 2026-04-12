import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDatabase } from "./database";
import authRoutes from "./routes/auth.routes";
import clientRoutes from "./routes/client.routes";
import trainerRoutes from "./routes/trainer.routes";
import membershipRoutes from "./routes/membership.routes";
import inventoryRoutes from "./routes/inventory.routes";
import machineRoutes from "./routes/machine.routes";
import financeRoutes from "./routes/finance.routes";
import accessRoutes from "./routes/access.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/memberships", membershipRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/machines", machineRoutes);
app.use("/api/finances", financeRoutes);
app.use("/api/access", accessRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Swagger documentation
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Gym API is running" });
});

// Initialize database and start server
initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  });

export default app;
