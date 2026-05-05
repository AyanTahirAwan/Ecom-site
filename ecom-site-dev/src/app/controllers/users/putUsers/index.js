const handleAPIError = require("~root/utils/handleAPIError");
const modifyUsers = require("~root/actions/users/modifyUsers");
const newPutUsersSchema = require("./schema/newPutUsersSchema");

const putUsers = async (req, res) => {
  const { id } = req.params;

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
    await newPutUsersSchema.validate(
      { id, role, status, firstName, lastName, email, passwordHash, createdAt },
      { abortEarly: false }
    );

    await modifyUsers({
      id,
      role,
      status,
      firstName,
      lastName,
      email,
      passwordHash,
      createdAt
    });

    res.status(200).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = putUsers;
