import authService from "../services/authService";

export class AuthController {

    async register(req, res) {
        const { username, password } = req.body;
        try {
            await authService.registerUser(username, password);
            res.status(201).json({ message: 'User registered successfully' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async login(req, res) {
        const { username, password } = req.body;
        try {
            await authService.loginUser(username, password);
            res.status(200).json({ message: 'Login successful' });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
}

const authController = new AuthController();
export default authController;