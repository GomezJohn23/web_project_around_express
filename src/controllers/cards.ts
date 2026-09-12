import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Request, Response } from "express";

const cardsPath = path.join(import.meta.dirname, "../../data/cards.json");

export const getCards = async (_req: Request, res: Response) => {
  try {
    const data = await readFile(cardsPath, { encoding: "utf-8" });
    const cards = JSON.parse(data);
    res.send(cards);
  } catch {
    res.status(500).send({ message: "Error al leer las tarjetas" });
  }
};
