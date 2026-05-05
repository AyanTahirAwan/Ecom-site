const {v4 : uuidv4} = require('uuid');
const db= require('');
export const createUser = async(email,password_hash) => {
    const id = uuidv4();

    await db.execute(
        `INSERT INTO users (id, email, password_hash) VALUES (UUID_TO_BIN(?),?,?)`,
        [id, email, password_hash]
        );
        return id;
};