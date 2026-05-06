import express from "express";
import cors from "cors";
import { PRODUCTS, CATEGORIES } from "./products.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/products", (req, res) => {
  const { q, category } = req.query;
  let results = [...PRODUCTS];

  if (category && category !== "All") {
    results = results.filter(p => p.category === category);
  }

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  res.json({ products: results, total: results.length });
});

app.get("/api/products/:id", (req, res) => {
  const product = PRODUCTS.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.get("/api/categories", (_req, res) => {
  res.json({ categories: CATEGORIES });
});

app.get("/api/compare", (req, res) => {
  const { ids } = req.query;
  if (!ids) return res.status(400).json({ error: "ids param required" });

  const idList = ids.split(",");
  const products = idList.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  res.json({ products });
});

app.listen(PORT, () => {
  console.log(`Price Comparator API running on http://localhost:${PORT}`);
});
