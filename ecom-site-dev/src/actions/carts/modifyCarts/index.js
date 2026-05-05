const updateCarts = require("./queries/updateCarts");

const modifyCarts = async ({ id, userId }) => {
  await updateCarts({ id, userId });
};

module.exports = modifyCarts;
