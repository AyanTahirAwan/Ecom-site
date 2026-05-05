const { submitQuery } = require("~root/lib/database");

const deleteUsers = ({ id }) => submitQuery`
  DELETE FROM
    users
  WHERE
    id = ${id} `;
module.exports = deleteUsers;
