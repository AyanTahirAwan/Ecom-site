const { submitQuery, getFirst } = require("~root/lib/database");

const selectOrdersById = ({ id }) => submitQuery`
  SELECT
    COUNT(*) AS count
  FROM
    orders
  WHERE
    id = ${id}
`;

module.exports = getFirst(selectOrdersById, "count");
