import express from "express";
import mongoose from "mongoose";
import router from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";

const PORT = 3000;
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/aroundb");

app.use((req, _res, next) => {
  req.user = {
    _id: "6ab9748adc9da1373480d1a9",
  };

  next();
});

app.use(router);

app.use((_req, res) => {
  res.status(404).send({ message: "Recurso solicitado no encontrado" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
