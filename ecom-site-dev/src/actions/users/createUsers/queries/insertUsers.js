const {
  submitQuery,
  getInsertId,
  sqlValueOrNull
} = require("~root/lib/database");

const insertUsers = ({
  id,
  role,
  status,
  firstName,
  lastName,
  email,
  passwordHash,
  createdAt
}) => submitQuery`
  INSERT INTO
    users (
      id,
      role,
      status,
      first_name,
      last_name,
      email,
      password_hash,
      created_at
    )
  VALUES
    (
      UNHEX(REPLACE(UUID(), '-', '')),
      ${role},
      ${status},
      ${firstName},
      ${lastName},
      ${email},
      ${passwordHash},
      ${sqlValueOrNull(createdAt)}
    );

`;

module.exports = getInsertId(insertUsers);
