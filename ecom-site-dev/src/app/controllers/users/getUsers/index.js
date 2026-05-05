const handleAPIError = require("~root/utils/handleAPIError");
const fetchUsers = require("~root/actions/users/fetchUsers");
const newGetUsersSchema = require("./schema/newGetUsersSchema");

const getUsers = async (req, res) => {
  const { id } = req.params;

  try {
    await newGetUsersSchema.validate({ id }, { abortEarly: false });

    const { users } = await fetchUsers({ id });

    res.status(200).send({ users });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = getUsers;
