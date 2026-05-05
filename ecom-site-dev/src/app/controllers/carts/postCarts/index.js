const handleAPIError = require("~root/utils/handleAPIError");
const createCarts = require("~root/actions/carts/createCarts");
const newPostCartsSchema = require("./schema/newPostCartsSchema");

const postCarts = async (req, res) => {
  const { userId } = req.body;

  try {
    await newPostCartsSchema.validate({ userId }, { abortEarly: false });

    const { insertedCartId } = await createCarts({ userId });

    res.status(201).send({ insertedCartId });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = postCarts;
