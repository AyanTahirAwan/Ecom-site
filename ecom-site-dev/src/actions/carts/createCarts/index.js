const insertCarts = require("./queries/insertCarts");

const createCarts = async ({ userId }) => {
  const insertedCartId = await insertCarts({ userId });

  return { insertedCartId };
};

module.exports = createCarts;
