const handleAPIError = require("~root/utils/handleAPIError");
const removeCarts = require("~root/actions/carts/removeCarts");
const newDeleteCartsSchema = require("./schema/newDeleteCartsSchema");

const deleteCarts = async (req, res) => {
  const { id, userId } = req.params;

  try {
    await newDeleteCartsSchema.validate({ id, userId }, { abortEarly: false });

    await removeCarts({ id, userId });

    res.status(204).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = deleteCarts;
