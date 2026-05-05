const {
  submitQuery,
  sql,
  sqlReduce,
  sqlValueOrNull
} = require("~root/lib/database");

const NO_UPDATE = Symbol("NO_UPDATE");

const updateWarehouses = ({ id, name, location, createdAt }) => {
  const updates = [];

  if (updates.length !== 0) {
    return submitQuery`
        UPDATE 
          warehouses 
        SET 
          ${updates.reduce(sqlReduce)} 
        WHERE 
          id = ${id}  AND name = ${name}  AND location = ${location}  AND created_at = ${createdAt} `;
  }

  return Promise.resolve();
};

module.exports = updateWarehouses;
