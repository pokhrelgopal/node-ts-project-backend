import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";

import routes from "./routes";
import { frontendUrl } from "./config";
import { notFound } from "./middleware/not-found";
import { errorHandler } from "./middleware/errorHandler";
import { loggerMiddleware, limiter } from "./middleware";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: frontendUrl,
    credentials: true,
  })
);

app.use("/api", limiter);
app.use(loggerMiddleware);

// API Endpoints
app.use("/api/v1/users", routes.userRoutes);
app.use("/api/v1/athlete", routes.athleteRoutes);
app.use("/api/v1/sport", routes.sportRoutes);
app.use("/api/v1/coach-athlete", routes.coachAthleteRoutes);
app.use("/api/v1/daily-logs", routes.dailyLogRoutes);

//For Unmatched Routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;
