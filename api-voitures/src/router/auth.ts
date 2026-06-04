import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import "dotenv/config";
import { Router } from "express";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { motdpasse, pseudo } = req.body;
  const userWithpseudo = await prisma.user.findFirst({ where: { pseudo } });
  if (userWithpseudo) {
    res.status(400).json("pseudo already exists");
    // Techniquement on peut ne pas dire que pseudo existe pour éviter le brut-force, et envoyer un mail à la personne qui à ce pseudo, mais on enregistre pas les mails
  } else {
    const hashedmotdpasse = await bcrypt.hash(
      motdpasse,
      parseInt(process.env.SALT_ROUNDS!),
    );
    const newUser = await prisma.user.create({
      data: {
        motdpasse: hashedmotdpasse,
        pseudo,
      },
    });
    res.status(201).json(newUser.pseudo + "a été créé");
  }
});

authRouter.post("/login", async (req, res) => {
  const { pseudo, motdpasse } = req.body;
  const userWithpseudo = await prisma.user.findFirst({ where: { pseudo } });
  if (!userWithpseudo) {
    res.status(400).json("pseudo ou motdpasse is incorrect");
  } else {
    const ismotdpasseCorrect = await bcrypt.compare(
      motdpasse,
      userWithpseudo.motdpasse,
    );
    if (ismotdpasseCorrect) {
      const token = jwt.sign(userWithpseudo, process.env.JWT_SECRET!);
      res.status(200).json({
        token,
      });
    } else {
      res.status(400).json("pseudo ou motdpasse is incorrect");
    }
  }
});
