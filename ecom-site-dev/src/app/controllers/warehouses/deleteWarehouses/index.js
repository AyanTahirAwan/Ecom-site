const handleAPIError = require("~root/utils/handleAPIError");
const removeWarehouses = require("~root/actions/warehouses/removeWarehouses");
const newDeleteWarehousesSchema = require("./schema/newDeleteWarehousesSchema");

const deleteWarehouses = async (req, res) => {
  const { id, name, location, createdAt } = req.params;

  try {
    await newDeleteWarehousesSchema.validate(
      { id, name, location, createdAt },
      { abortEarly: false }
    );

    await removeWarehouses({ id, name, location, createdAt });

    res.status(204).send({ success: true });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = deleteWarehouses;
