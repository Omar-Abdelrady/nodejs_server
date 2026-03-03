import "./container";
import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import compression from "compression";
import { container } from "tsyringe";
import routes from "./routes";
import DB from "./DB";
import { applyErrorMiddleware, applySecurityMiddleware } from "@/middlewares";
import { Environment } from "@/config/environment";

class App {
  public app: Application;
  private readonly environment = container.resolve(Environment);

  constructor() {
    this.app = express();
    this.config();
    DB.connect();
  }

  private config(): void {
    const allowedOrigins = this.environment.getList("CORS_ORIGINS");
    const bodyLimit = this.environment.get("BODY_LIMIT", "1mb");

    this.app.use(helmet());
    this.app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : true }));
    this.app.use(morgan("dev"));
    this.app.use(compression());
    this.app.use(express.json({ limit: bodyLimit }));
    this.app.use(express.urlencoded({ extended: true, limit: bodyLimit }));
    applySecurityMiddleware(this.app);

    this.app.use("/api", routes);
    applyErrorMiddleware(this.app);
  }
}

export default new App().app;
