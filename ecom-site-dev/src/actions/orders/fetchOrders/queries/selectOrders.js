const { submitQuery, camelKeys } = require("~root/lib/database");

const selectOrders = ({ id }) => submitQuery`
  SELECT
    status,
    total,
    user_id,
    cart_id
  FROM
    orders
  WHERE
    id = ${id}
`;

module.exports = camelKeys(selectOrders);
