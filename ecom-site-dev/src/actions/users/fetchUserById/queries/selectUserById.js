const { submitQuery, camelKeys, getFirst, sqlValueOrNull } = require("~root/lib/database");

const selectUserById = ({ userId }) => submitQuery`
    SELECT 
        id,
        first_name,
        last_name,
        role,
        status,
        email,
        created_at
    FROM users
    WHERE id = ${userId}
`;

module.exports = getFirst(camelKeys(selectUserById));
