import express, { Router } from "express";
import {
  snapshotSchema,
  createSnapshot,
  DomainValidationError,
  DatabaseUnavailableError,
} from "../services/snapshots/snapshotService.js";
import {
  verifySnapshotOriginAndType,
  enforceSnapshotRateLimit,
} from "../middleware/snapshotSecurity.js";
import { configured } from "../models/index.js";

/** Creates the /snapshots router bound to the active server port for origin validation. */
export function createSnapshotsRouter(port) {
  const snapshotsRouter = Router();

  snapshotsRouter.post(
    "/snapshots",
    verifySnapshotOriginAndType(port),
    express.json({ limit: "5kb" }),
    (req, res, next) => {
      const parsed = snapshotSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid snapshot" });
      }
      req.validatedSnapshot = parsed.data;
      return next();
    },
    enforceSnapshotRateLimit,
    async (req, res) => {
      if (!configured()) {
        return res
          .status(503)
          .json({ error: "Database not configured. Nothing saved." });
      }

      try {
        const result = await createSnapshot(req.validatedSnapshot);
        return res.status(201).json(result);
      } catch (err) {
        if (err instanceof DomainValidationError) {
          return res.status(400).json({ error: err.message });
        }
        if (err instanceof DatabaseUnavailableError) {
          return res.status(503).json({ error: err.message });
        }
        return res.status(503).json({
          error:
            "Save unavailable. Check the database before retrying an uncertain acknowledgement.",
        });
      }
    },
  );

  return snapshotsRouter;
}
