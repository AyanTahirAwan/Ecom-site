const { submitQuery } = require("~root/lib/database");

const deleteCarts = ({ id, userId }) => submitQuery`
  DELETE FROM
    carts
  WHERE
    id = ${id}
    AND user_id = ${userId} `;
module.exports = deleteCarts;
