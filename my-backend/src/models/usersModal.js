import db from "../config/db.js";

export class UsersModel {

    async allUsers() {
        const result =  await db.query('SELECT * FROM users');
        return result.rows;
    }

    async userById(id) {
        const query = `SELECT * FROM users WHERE id = $1`;

        const result = await db.query(query, [id]);
        return result.rows;
    }

    async createUser(username, hashedPassword) {
        const query = 'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username';
        const result = await db.query(query, [username, hashedPassword]);
        return result.rows[0];
    }

    async findUserByUsername(username) {
        const query = 'SELECT * FROM users WHERE username = $1';
        const result = await db.query(query, [username]);
        return result.rows[0];
    }
}

const usersModel = new UsersModel();
export default usersModel;