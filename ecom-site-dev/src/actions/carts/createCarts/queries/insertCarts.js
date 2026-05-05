const { submitQuery, getInsertId } = require("~root/lib/database");

const insertCarts = ({ userId }) => submitQuery`
  INSERT INTO
    carts (user_id)
  VALUES
    (${userId});
`;

module.exports = getInsertId(insertCarts);
