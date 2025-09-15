import "./container";
import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import compression from "compression";
import bodyParser from "body-parser";
import routes from "./routes";
import DB from "./DB";

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.config();
    DB.connect();
  }

  private config(): void {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(morgan("dev"));
    this.app.use(compression());
    this.app.use(bodyParser.json());
    this.app.use(bodyParser.urlencoded({ extended: true }));

    this.app.use("/api", routes);
  }
}

export default new App().app;
