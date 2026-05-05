const handleAPIError = require("~root/utils/handleAPIError");
const fetchOrders = require("~root/actions/orders/fetchOrders");
const newGetOrdersSchema = require("./schema/newGetOrdersSchema");

const getOrders = async (req, res) => {
  const { id } = req.params;

  try {
    await newGetOrdersSchema.validate({ id }, { abortEarly: false });

    const { orders } = await fetchOrders({ id });

    res.status(200).send({ orders });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = getOrders;
