function logger(req, res, next) {

    const fecha = new Date().toLocaleString();

    console.log("==================================");
    console.log("Método :", req.method);
    console.log("Ruta   :", req.originalUrl);
    console.log("Fecha  :", fecha);
    console.log("==================================");

    next();

}

module.exports = logger;