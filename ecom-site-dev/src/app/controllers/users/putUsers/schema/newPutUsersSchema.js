const yup = require("yup");

const newPutUsersSchema = yup.object().shape({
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

      const idCount = await selectUsersById({
        id
      });
      if (idCount === 0) {
        return false;
      }
      return true;
    }),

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
    .label("firstName")
    .typeError("The firstName field must be a string"),

  lastName: yup
    .string()
    .max(50)
    .label("lastName")
    .typeError("The lastName field must be a string"),

  email: yup
    .string()
    .max(50)
    .label("email")
    .typeError("The email field must be a string"),

  passwordHash: yup
    .string()
    .max(255)
    .label("passwordHash")
    .typeError("The passwordHash field must be a string"),

  createdAt: yup
    .date()
    .nullable()
    .label("createdAt")
    .typeError("The createdAt field must be a date")
});

module.exports = newPutUsersSchema;
