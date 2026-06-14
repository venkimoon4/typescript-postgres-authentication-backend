import express from "express";
const app = express();
import "./config/db";
import cors from "cors";
import morgan from "morgan";
import { ENV } from "./config/env";
import { globalErrHandler } from "./utils/responses";
import routes from "./routes/index.router";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Hi server is working");
});

app.use("/api", routes);

app.use(globalErrHandler);

app.listen(ENV.PORT, () => {
  console.log(`Server is running on port ${ENV.PORT}`);
});
