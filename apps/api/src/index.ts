import express from "express";
import { prisma } from "./lib/prisma";
import { createReportSchema } from "./schemas/report";
import cors from "cors";

const app = express();
const port = 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

function isForeignKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2003"
  );
}

app.get("/categories", async (_req, res) => {
  const categories = await prisma.category.findMany({
    orderBy: { nameEn: "asc" },
  });
  res.json(categories);
});

app.post("/reports", async (req, res) => {
  const result = createReportSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  try {
    const report = await prisma.report.create({ data: result.data });
    res.status(201).json(report);
  } catch (error) {
    if (isForeignKeyError(error)) {
      res.status(400).json({
        errors: [{ field: "categoryId", message: "Category does not exist" }],
      });
      return;
    }
    throw error;
  }
});

app.get("/reports", async (_req, res) => {
  const reports = await prisma.report.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(reports);
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});