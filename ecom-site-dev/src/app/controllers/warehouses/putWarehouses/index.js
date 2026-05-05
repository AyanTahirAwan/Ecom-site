const handleAPIError = require("~root/utils/handleAPIError");
const modifyWarehouses = require("~root/actions/warehouses/modifyWarehouses");
const newPutWarehousesSchema = require("./schema/newPutWarehousesSchema");

const putWarehouses = async (req, res) => {
  const { id, name, location, createdAt } = req.params;

  try {
    await newPutWarehousesSchema.validate(
      { id, name, location, createdAt },
      { abortEarly: false }
    );

    await modifyWarehouses({ id, name, location, createdAt });

    res.status(200).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = putWarehouses;
