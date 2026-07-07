const { ObjectId } = require("mongodb");
const createError = require("http-errors");
const { Database } = require("../database");

const COLLECTION = "sales";

const getAll = async () => {
  const collection = await Database(COLLECTION);
  return await collection.find({}).toArray();
};

const getById = async (id) => {
  const collection = await Database(COLLECTION);
  return collection.findOne({ _id: new ObjectId(id) });
};

const create = async (sale) => {
  const collection = await Database(COLLECTION);
  const productsCollection = await Database("products");

  let items = [];
  let total = 0;

  for (let item of sale.items) {
    let product = await productsCollection.findOne({ _id: new ObjectId(item.product) });
    if (!product) {
      throw new createError.NotFound(`Producto ${item.product} no encontrado`);
    }
    if (product.cantidad < item.quantity) {
      throw new createError.BadRequest(`Stock insuficiente para ${product.name}`);
    }
    let subtotal = item.quantity * product.precio;
    items.push({
      product: new ObjectId(item.product),
      name: product.name,
      quantity: item.quantity,
      unitPrice: product.precio,
      subtotal,
    });
    total += subtotal;

    await productsCollection.updateOne(
      { _id: new ObjectId(item.product) },
      { $inc: { cantidad: -item.quantity } }
    );
  }

  let doc = {
    user: new ObjectId(sale.user),
    items,
    total,
    date: new Date(),
  };

  let result = await collection.insertOne(doc);
  return result.insertedId;
};

module.exports.SalesService = {
  getAll,
  getById,
  create,
};