
const insertUsers = require("./queries/insertUsers");



const createUsers = async ({
  // id auto-generated as UUID by database
  role,
  status,
  firstName,
  lastName,
  email,
  passwordHash,
  createdAt
}) => {
  console.info("inserting user")
  
  // id auto-generated as UUID by database
  
  const insertedUserId = await insertUsers({
    role,
    status,
    firstName,
    lastName,
    email,
    passwordHash,
    createdAt
  });

  return { insertedUserId };
};

module.exports = createUsers;
