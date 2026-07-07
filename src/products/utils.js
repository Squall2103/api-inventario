const excelGenerator = (products, name, res) => {
  const xl = require("excel4node");

  products = products.map((product) => {
    let id = product._id.toString();
    delete product._id;
    return {
      id,
      ...product,
    };
  });

  let wb = new xl.Workbook();
  let ws = wb.addWorksheet("inventario");

  let headers = Object.keys(products[0] || {});
  for (let j = 1; j <= headers.length; j++) {
    ws.cell(1, j).string(headers[j - 1]);
  }

  for (let i = 1; i <= products.length; i++) {
    for (let j = 1; j <= Object.values(products[i - 1]).length; j++) {
      let data = Object.values(products[i - 1])[j - 1];
      if (typeof data === "string") {
        ws.cell(i + 1, j).string(data);
      } else {
        ws.cell(i + 1, j).number(data);
      }
    }
  }

  wb.write(`${name}.xlsx`, res);
};

module.exports.ProductsUtils = {
  excelGenerator,
};
