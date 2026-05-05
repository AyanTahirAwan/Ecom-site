const updateUsers = require("./queries/updateUsers");

const modifyUsers = async ({
  id,
  role,
  status,
  firstName,
  lastName,
  email,
  passwordHash,
  createdAt
}) => {
  await updateUsers({
    id,
    role,
    status,
    firstName,
    lastName,
    email,
    passwordHash,
    createdAt
  });
};

module.exports = modifyUsers;
