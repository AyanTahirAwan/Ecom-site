const { submitQuery, camelKeys } = require("~root/lib/database");

const selectUsers = ({ id }) => submitQuery`
  SELECT
    role,
    status,
    first_name,
    last_name,
    email,
    password_hash,
    created_at
  FROM
    users
  WHERE
    id = ${id}
`;

module.exports = camelKeys(selectUsers);
