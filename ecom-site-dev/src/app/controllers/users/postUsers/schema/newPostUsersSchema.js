const yup = require("yup");

const newPostUsersSchema = yup.object().shape({
  role: yup
    .string()
    .oneOf(
      ["ADMIN", "BUYER", "SELLER"],
      "The role field must be one of: 'ADMIN','BUYER','SELLER'"
    )
    .required("The role field is required")
    .label("role")
    .typeError("The role field must be one of: 'ADMIN','BUYER','SELLER'"),

  status: yup
    .string()
    .oneOf(
      ["ACTIVE", "DEACTIVATED"],
      "The status field must be one of: 'ACTIVE','DEACTIVATED'"
    )
    .required("The status field is required")
    .label("status")
    .typeError("The status field must be one of: 'ACTIVE','DEACTIVATED'"),

  firstName: yup
    .string()
    .max(50)
    .required()
    .label("firstName")
    .typeError("The firstName field must be a string"),

  lastName: yup
    .string()
    .max(50)
    .required()
    .label("lastName")
    .typeError("The lastName field must be a string"),

  email: yup
    .string()
    .max(50)
    .required()
    .label("email")
    .typeError("The email field must be a string"),

  passwordHash: yup
    .string()
    .max(255)
    .required()
    .label("passwordHash")
    .typeError("The passwordHash field must be a string"),

  createdAt: yup
    .date()
    .nullable()
    .label("createdAt")
    .typeError("The createdAt field must be a date")
});

module.exports = newPostUsersSchema;
