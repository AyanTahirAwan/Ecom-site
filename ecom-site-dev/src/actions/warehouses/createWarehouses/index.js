const insertWarehouses = require("./queries/insertWarehouses");

const createWarehouses = async ({ name, location }) => {
  const insertedWarehouseId = await insertWarehouses({ name, location });

  return { insertedWarehouseId };
};

module.exports = createWarehouses;
