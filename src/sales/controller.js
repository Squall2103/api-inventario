const createError = require("http-errors");
const debug = require("debug")("app:module-sales-controller");

const { SalesService } = require("./services");
const { Response } = require("../common/response");

module.exports.SalesController = {
  getSales: async (req, res) => {
    try {
      let sales = await SalesService.getAll();
      Response.success(res, 200, "Lista de ventas", sales);
    } catch (error) {
      debug(error);
      Response.error(res, error);
    }
  },
  getSale: async (req, res) => {
    try {
      const { params: { id } } = req;
      let sale = await SalesService.getById(id);
      if (!sale) {
        Response.error(res, new createError.NotFound());
      } else {
        Response.success(res, 200, `Venta ${id}`, sale);
      }
    } catch (error) {
      debug(error);
      Response.error(res, error);
    }
  },
  createSale: async (req, res) => {
    try {
      const { body } = req;
      if (!body || !body.items || body.items.length === 0) {
        Response.error(res, new createError.BadRequest());
      } else {
        const insertedId = await SalesService.create(body);
        Response.success(res, 201, "Venta creada", insertedId);
      }
    } catch (error) {
      debug(error);
      Response.error(res, error);
    }
  },
};