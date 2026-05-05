const crypto = require('crypto');
const handleAPIError = require("~root/utils/handleAPIError");
const createUsers = require("~root/actions/users/createUsers");
const postSignupSchema = require("./schema/postSignupSchema");

const postSignup = async (req, res) => {
  let {
    role,
    status,
    firstName,
    lastName,
    email,
    password,
    createdAt
  } = req.body;

  try {
    const validated = await postSignupSchema.validate(
      { role, status, firstName, lastName, email, password, createdAt },
      { abortEarly: false }
    );

    // Server-side hash password to match db SHA2(CONCAT(pw, salt), 224)
    const salt = process.env.PASSWORD_SALT || '';
    const passwordHash = crypto
      .createHash('sha224')
      .update(password + salt)
      .digest('hex');

    const { insertedUserId } = await createUsers({
      role: validated.role,
      status: validated.status,
      firstName,
      lastName,
      email,
      passwordHash,
      createdAt: validated.createdAt
    });

    res.status(201).send({ insertedUserId });
  } catch (err) {
    handleAPIError(res, err);
  }
};

module.exports = postSignup;

