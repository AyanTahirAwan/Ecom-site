const updateWarehouses = require("./queries/updateWarehouses");

const modifyWarehouses = async ({ id, name, location, createdAt }) => {
  await updateWarehouses({ id, name, location, createdAt });
};

module.exports = modifyWarehouses;
