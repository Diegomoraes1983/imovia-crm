// server.js — Imovia CRM Backend
require("dotenv").config();
const express = require("express");
const path    = require("path");
const fs      = require("fs");

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── CORS manual (sem dependência externa) ───────────────
app.use((req, res, next) => {
  const allowed = process.env.ALLOWED_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowed);
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// ─── Body parser ─────────────────────────────────────────
// Aumentar limite para suportar fotos em base64
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// ─── Arquivos estáticos (frontend) ───────────────────────
const publicDir = path.join(__dirname, "public");
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);
app.use(express.static(publicDir));

// ─── Rotas da API ────────────────────────────────────────
const authRouter = require("./routes/auth");
const apiRouter  = require("./routes/api");

app.use("/api/auth", authRouter);
app.use("/api",      apiRouter);

// ─── Health check ────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", version: "1.0.0", ts: Date.now() });
});

// ─── SPA fallback — qualquer rota não-API serve o index ──
app.get("*", (req, res) => {
  const indexPath = path.join(publicDir, "index.html");
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.send(`
      <html><body style="font-family:sans-serif;padding:40px;text-align:center;">
        <h2>🏠 Imovia CRM — Servidor rodando!</h2>
        <p>Coloque o arquivo <strong>index.html</strong> na pasta <code>public/</code></p>
        <p>API disponível em: <a href="/api/health">/api/health</a></p>
      </body></html>
    `);
  }
});

// ─── Iniciar ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Imovia CRM rodando na porta ${PORT}`);
  console.log(`   Local:   http://localhost:${PORT}`);
  console.log(`   API:     http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
