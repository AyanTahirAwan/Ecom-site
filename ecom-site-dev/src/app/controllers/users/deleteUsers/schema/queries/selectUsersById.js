const { submitQuery, getFirst } = require("~root/lib/database");

const selectUsersById = ({ id }) => submitQuery`
  SELECT
    COUNT(*) AS count
  FROM
    users
  WHERE
    id = ${id}
`;

module.exports = getFirst(selectUsersById, "count");
