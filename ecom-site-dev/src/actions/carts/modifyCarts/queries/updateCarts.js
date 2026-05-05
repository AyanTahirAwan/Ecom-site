const { submitQuery, sql, sqlReduce } = require("~root/lib/database");

const NO_UPDATE = Symbol("NO_UPDATE");

const updateCarts = ({ id, userId }) => {
  const updates = [];

  if (updates.length !== 0) {
    return submitQuery`
        UPDATE 
          carts 
        SET 
          ${updates.reduce(sqlReduce)} 
        WHERE 
          id = ${id}  AND user_id = ${userId} `;
  }

  return Promise.resolve();
};

module.exports = updateCarts;
