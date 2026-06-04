import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();
const PORT = 3000;

const voituresProxy = createProxyMiddleware({
  target: "http://localhost:1992/voitures",
  changeOrigin: true,
});

const authProxy = createProxyMiddleware({
  target: "http://localhost:1992/auth/local",
  changeOrigin: true,
});

app.use(express.json());
app.use("/voitures", voituresProxy);
app.use("/auth/local", authProxy);

app.get("/", (_req, res) => {
  res.json({ message: "API Gateway dsj" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
