const handleAPIError = require("~root/utils/handleAPIError");
const modifyCarts = require("~root/actions/carts/modifyCarts");
const newPutCartsSchema = require("./schema/newPutCartsSchema");

const putCarts = async (req, res) => {
  const { id, userId } = req.params;

  try {
    await newPutCartsSchema.validate({ id, userId }, { abortEarly: false });

    await modifyCarts({ id, userId });

    res.status(200).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = putCarts;
