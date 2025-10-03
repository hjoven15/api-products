const express = require("express");
const app = express();
const port = 3000;
const { products } = require("./data/products");

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello",
    timestamp: new Date().toISOString(),
    status: "SUCCESS",
  });
});


app.get("/products", (req, res) => {
  res.json({
    message: "Productos",
    timestamp: new Date().toISOString(),
    status: "SUCCESS",
    products,
  });
});

app.get("/products/:id", (req, res) => {
    const { id } = req.params;
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({
            message: "Producto no encontrado",
            timestamp: new Date().toISOString(),
            status: "ERROR",
        });
    }
    res.json({
        message: "Producto encontrado",
        timestamp: new Date().toISOString(),
        status: "SUCCESS",
        product,
    });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});