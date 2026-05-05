const handleAPIError = require("~root/utils/handleAPIError");
const createUsers = require("~root/actions/users/createUsers");
const newPostUsersSchema = require("./schema/newPostUsersSchema");

const postUsers = async (req, res) => {
  const {
    role,
    status,
    firstName,
    lastName,
    email,
    passwordHash,
    createdAt
  } = req.body;

  try {
    await newPostUsersSchema.validate(
      { role, status, firstName, lastName, email, passwordHash, createdAt },
      { abortEarly: false }
    );

    console.info("validated request")

    const { insertedUserId } = await createUsers({
      role,
      status,
      firstName,
      lastName,
      email,
      passwordHash,
      createdAt
    });

    console.info("user created")

    res.status(201).send({ insertedUserId });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = postUsers;
