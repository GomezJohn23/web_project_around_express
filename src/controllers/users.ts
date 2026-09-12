import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Request, Response } from "express";

interface User {
  name: string;
  about: string;
  avatar: string;
  _id: string;
}

const usersPath = path.join(import.meta.dirname, "../../data/users.json");

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const data = await readFile(usersPath, { encoding: "utf-8" });
    const users: User[] = JSON.parse(data);
    res.send(users);
  } catch {
    res.status(500).send({ message: "Error al leer los usuarios" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const data = await readFile(usersPath, { encoding: "utf-8" });
    const users: User[] = JSON.parse(data);
    const user = users.find((item) => item._id === req.params.userId);

    if (!user) {
      res.status(404).send({ message: "ID de usuario no encontrado" });
      return;
    }

    res.send(user);
  } catch {
    res.status(500).send({ message: "Error al leer los usuarios" });
  }
};
