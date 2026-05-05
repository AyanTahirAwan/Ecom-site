const {
  submitQuery,
  getInsertId,
  sqlValueOrNull
} = require("~root/lib/database");

const insertWarehouses = ({ name, location }) => submitQuery`
  INSERT INTO
    warehouses (name, location)
  VALUES
    (
      ${sqlValueOrNull(name)},
      ${sqlValueOrNull(location)}
    );
`;

module.exports = getInsertId(insertWarehouses);
