const express = require("express");
const cors = require("cors");
const debug = require("debug")("app:main");

const { Config } = require("./src/config");
const { ProductsAPI } = require("./src/products");
const { UsersAPI } = require("./src/users");
const { SalesAPI } = require("./src/sales");
const { IndexAPI, NotFoundAPI } = require("./src/index");

const app = express();

app.use(cors());
app.use(express.json());

IndexAPI(app);
ProductsAPI(app);
UsersAPI(app);
SalesAPI(app);
NotFoundAPI(app);

app.listen(Config.port, () => {
  debug(`Servidor escuchando en el puerto ${Config.port}`);
});
