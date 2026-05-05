const yup = require("yup");

const newPutWarehousesSchema = yup.object().shape({
  id: yup
    .number()
    .integer()
    .required()
    .label("id")
    .typeError("The id field must be a number")
    .test("doesExist", "The id field must be a valid id", async function test(
      id
    ) {
      if (!id) {
        return false;
      }

      const idCount = await selectWarehousesById({
        id
      });
      if (idCount === 0) {
        return false;
      }
      return true;
    })
});

module.exports = newPutWarehousesSchema;
