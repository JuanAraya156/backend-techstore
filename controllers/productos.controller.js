const productos = require("../data/productos");

// Obtener todos los productos
const obtenerProductos = (req, res) => {
    res.status(200).json(productos);
};

// Obtener producto por ID
const obtenerProductoPorId = (req, res) => {

    const id = parseInt(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.status(200).json(producto);
};

// Crear producto
const crearProducto = (req, res) => {

    const { nombre, categoria, precio, stock } = req.body;

    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            mensaje: "El nombre es obligatorio"
        });
    }

    if (!categoria || categoria.trim() === "") {
        return res.status(400).json({
            mensaje: "La categoría es obligatoria"
        });
    }

    if (precio <= 0) {
        return res.status(400).json({
            mensaje: "Precio inválido"
        });
    }

    if (stock < 0) {
        return res.status(400).json({
            mensaje: "Stock inválido"
        });
    }

    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        categoria,
        precio,
        stock
    };

    productos.push(nuevoProducto);

    res.status(201).json(nuevoProducto);

};

// Actualizar producto
const actualizarProducto = (req, res) => {

    const id = parseInt(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    const { nombre, categoria, precio, stock } = req.body;

    producto.nombre = nombre;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.stock = stock;

    res.status(200).json(producto);

};

// Eliminar producto
const eliminarProducto = (req, res) => {

    const id = parseInt(req.params.id);

    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    productos.splice(indice, 1);

    res.status(200).json({
        mensaje: "Producto eliminado correctamente"
    });

};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};