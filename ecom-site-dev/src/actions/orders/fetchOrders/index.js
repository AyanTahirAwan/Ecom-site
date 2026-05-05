const selectOrders = require("./queries/selectOrders");

const fetchOrders = async ({ id }) => {
  const orders = await selectOrders({ id });

  return { orders };
};

module.exports = fetchOrders;
