const deleteCarts = require("./queries/deleteCarts");

const removeCarts = async ({ id, userId }) => {
  await deleteCarts({ id, userId });
};

module.exports = removeCarts;
