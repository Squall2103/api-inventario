const express = require("express");
const createError = require("http-errors");

const { Response } = require("../common/response");

module.exports.IndexAPI = (app) => {
  const router = express.Router();

  router.get("/", (req, res) => {
    const baseUrl = `${req.protocol}://${req.headers.host}`;
    const menu = {
      products: `${baseUrl}/api/products`,
      users: `${baseUrl}/api/users`,
      sales: `${baseUrl}/api/sales`,
    };

    Response.success(res, 200, "API Inventario", menu);
  });
  app.use("/", router);
};

module.exports.NotFoundAPI = (app) => {
  app.use((req, res) => {
    Response.error(res, new createError.NotFound());
  });
};
