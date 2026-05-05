const deleteWarehouses = require("./queries/deleteWarehouses");

const removeWarehouses = async ({ id, name, location, createdAt }) => {
  await deleteWarehouses({ id, name, location, createdAt });
};

module.exports = removeWarehouses;
