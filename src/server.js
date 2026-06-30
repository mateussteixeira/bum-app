import express from "express";
import { pathToFileURL } from "node:url";
import { healthResponse, loginResponse } from "./handlers.js";

const app = express();
const port = process.env.PORT ?? 4000;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json(healthResponse());
});

app.post("/login", (req, res) => {
  const result = loginResponse(req.body.username);

  res.status(result.status).json(result.body);
});

app.get("/redirect", (req, res) => {
  res.redirect(String(req.query.next));
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  app.listen(port, () => {
    console.log(`bum-app listening on port ${port}`);
  });
}

export { app };
