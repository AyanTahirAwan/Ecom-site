const { submitQuery, getFirst } = require("~root/lib/database");

const selectWarehousesById = ({ id }) => submitQuery`
  SELECT
    COUNT(*) AS count
  FROM
    warehouses
  WHERE
    id = ${id}
`;

module.exports = getFirst(selectWarehousesById, "count");
