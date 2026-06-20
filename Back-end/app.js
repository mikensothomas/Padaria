import express from "express";
import routes from "./routes.js";
import path from "path";

class App {
  constructor() {
    this.app = express();

    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(express.json());
    this.app.use("/uploads", express.static(path.resolve("uploads")));
  }

  routes() {
    this.app.use(routes);
  }
}

export default new App().app;
