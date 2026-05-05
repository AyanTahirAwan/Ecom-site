const handleAPIError = require("~root/utils/handleAPIError");
const removeUsers = require("~root/actions/users/removeUsers");
const newDeleteUsersSchema = require("./schema/newDeleteUsersSchema");

const deleteUsers = async (req, res) => {
  const { id } = req.params;

  try {
    await newDeleteUsersSchema.validate({ id }, { abortEarly: false });

    await removeUsers({ id });

    res.status(204).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = deleteUsers;
