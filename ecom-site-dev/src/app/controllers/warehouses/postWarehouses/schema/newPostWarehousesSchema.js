const yup = require("yup");

const newPostWarehousesSchema = yup.object().shape({
  name: yup
    .string()
    .max(256)
    .nullable()
    .label("name")
    .typeError("The name field must be a string"),

  location: yup
    .string()
    .max(256)
    .nullable()
    .label("location")
    .typeError("The location field must be a string")
});

module.exports = newPostWarehousesSchema;
