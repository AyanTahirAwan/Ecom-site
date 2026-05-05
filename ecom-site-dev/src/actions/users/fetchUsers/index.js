const selectUsers = require("./queries/selectUsers");

const fetchUsers = async ({ id }) => {
  const users = await selectUsers({ id });

  return { users };
};

module.exports = fetchUsers;
