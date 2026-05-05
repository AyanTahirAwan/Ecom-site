const deleteUsers = require("./queries/deleteUsers");

const removeUsers = async ({ id }) => {
  await deleteUsers({ id });
};

module.exports = removeUsers;
