import express from "express";
import usersRouter from "./routes/users.js";
import cardsRouter from "./routes/cards.js";

const PORT = 3000;
const app = express();

app.use("/users", usersRouter);
app.use("/cards", cardsRouter);

app.use((_req, res) => {
  res.status(404).send({ message: "Recurso solicitado no encontrado" });
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
