const {
  submitQuery,
  sql,
  sqlReduce,
  sqlValueOrNull
} = require("~root/lib/database");

const NO_UPDATE = Symbol("NO_UPDATE");

const updateUsers = ({
  id,
  role = NO_UPDATE,
  status = NO_UPDATE,
  firstName = NO_UPDATE,
  lastName = NO_UPDATE,
  email = NO_UPDATE,
  passwordHash = NO_UPDATE,
  createdAt = NO_UPDATE
}) => {
  const updates = [];
  if (role !== NO_UPDATE) {
    updates.push(sql`role = ${role} `);
  }

  if (status !== NO_UPDATE) {
    updates.push(sql`status = ${status} `);
  }

  if (firstName !== NO_UPDATE) {
    updates.push(sql`first_name = ${firstName} `);
  }

  if (lastName !== NO_UPDATE) {
    updates.push(sql`last_name = ${lastName} `);
  }

  if (email !== NO_UPDATE) {
    updates.push(sql`email = ${email} `);
  }

  if (passwordHash !== NO_UPDATE) {
    updates.push(sql`password_hash = ${passwordHash} `);
  }

  if (createdAt !== NO_UPDATE) {
    updates.push(sql`created_at = ${sqlValueOrNull(createdAt)} `);
  }

  if (updates.length !== 0) {
    return submitQuery`
        UPDATE 
          users 
        SET 
          ${updates.reduce(sqlReduce)} 
        WHERE 
          id = ${id} `;
  }

  return Promise.resolve();
};

module.exports = updateUsers;
