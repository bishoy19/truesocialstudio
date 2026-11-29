import { Router } from "express";
import { getCatalog } from "../services/catalog/catalogService.js";

const catalogRouter = Router();

catalogRouter.get("/catalog", async (req, res) => {
  try {
    const payload = await getCatalog();
    return res.json(payload);
  } catch {
    return res.status(503).json({ error: "Database unavailable" });
  }
});

export default catalogRouter;
