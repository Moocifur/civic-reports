import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
const port = 3001;

app.get("/categories", async (_req, res) => {
  const categories = await prisma.category.findMany({
    orderBy: { nameEn: "asc" },
  });
  res.json(categories);
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});