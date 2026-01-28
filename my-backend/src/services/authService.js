import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findUserByUsername, createUser } from '../models/userModel.js';

export class AuthService {

    async hashPassword(password) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        return hashedPassword;
    }

    async verifyPassword(password, hashedPassword) {
        const match = await bcrypt.compare(password, hashedPassword);
        return match;
    }

    async registerUser(username, password) {
        const existingUser = await findUserByUsername(username);
        if (existingUser) {
            throw new Error('Username already exists');
        }
        const hashedPassword = await this.hashPassword(password);
        const user = await createUser(username, hashedPassword);
        return user;
    }

    async loginUser(username, password) {
        const user = await findUserByUsername(username);
        if (!user) {
            throw new Error('User or password not valid');
        }
        const validPassword = await this.verifyPassword(password, user.password);
        if (!validPassword) {
            throw new Error('User or password not valid');
        }
    }
}

const authService = new AuthService();
export default authService;