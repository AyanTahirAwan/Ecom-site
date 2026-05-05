const handleAPIError = require("~root/utils/handleAPIError");
const createWarehouses = require("~root/actions/warehouses/createWarehouses");
const newPostWarehousesSchema = require("./schema/newPostWarehousesSchema");

const postWarehouses = async (req, res) => {
  const { name, location } = req.body;

  try {
    await newPostWarehousesSchema.validate(
      { name, location },
      { abortEarly: false }
    );

    const { insertedWarehouseId } = await createWarehouses({ name, location });

    res.status(201).send({ insertedWarehouseId });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = postWarehouses;
