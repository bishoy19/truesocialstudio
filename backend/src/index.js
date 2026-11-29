import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { apiNoStoreHeaders } from "./middleware/apiHeaders.js";
import {
  apiNotFoundHandler,
  jsonErrorHandler,
} from "./middleware/errorHandler.js";
import catalogRouter from "./routes/catalog.js";
import { createSnapshotsRouter } from "./routes/snapshots.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDistDir = path.resolve(__dirname, "../../frontend/dist");
const port = Number(process.env.PORT || 3031);

const app = express();
app.disable("x-powered-by");

app.use("/api", apiNoStoreHeaders);
app.use("/api", catalogRouter);
app.use("/api", createSnapshotsRouter(port));
app.use("/api", apiNotFoundHandler);

app.use(express.static(frontendDistDir));
app.get("/{*path}", (req, res) =>
  res.sendFile(path.join(frontendDistDir, "index.html")),
);

app.use(jsonErrorHandler);

app.listen(port, "0.0.0.0", () => {
  console.log("TrueSocial Studio listening on " + port);
});
