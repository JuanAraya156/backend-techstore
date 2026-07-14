const express = require("express");
const cors = require("cors");

const logger = require("./middlewares/logger");
const productosRoutes = require("./routes/productos.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(logger);

app.use("/productos", productosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});