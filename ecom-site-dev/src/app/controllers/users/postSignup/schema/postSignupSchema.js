const yup = require("yup");

const postSignupSchema = yup.object().shape({
  role: yup
    .string()
    .oneOf(
      ["ADMIN", "BUYER", "SELLER"],
      "The role field must be one of: 'ADMIN','BUYER','SELLER'"
    )
    .default("BUYER")
    .label("role")
    .typeError("The role field must be one of: 'ADMIN','BUYER','SELLER'"),

  status: yup
    .string()
    .oneOf(
      ["ACTIVE", "DEACTIVATED"],
      "The status field must be one of: 'ACTIVE','DEACTIVATED'"
    )
    .default("ACTIVE")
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
    .email()
    .max(50)
    .required()
    .label("email")
    .typeError("The email field must be a valid email"),

  password: yup
    .string()
    .min(8)
    .required()
    .label("password")
    .typeError("The password field must be a string min 8 chars")
});

module.exports = postSignupSchema;

