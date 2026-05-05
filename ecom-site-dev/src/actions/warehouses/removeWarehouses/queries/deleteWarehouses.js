const { submitQuery } = require("~root/lib/database");

const deleteWarehouses = ({ id, name, location, createdAt }) => submitQuery`
  DELETE FROM
    warehouses
  WHERE
    id = ${id}
    AND name = ${name}
    AND location = ${location}
    AND created_at = ${createdAt} `;
module.exports = deleteWarehouses;
