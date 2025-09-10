import authModel from '../models/authmodel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
class AuthController {
    static userRegistration = async (req, res) => {
        const { username, email, password } = req.body;
        try {
            if (username && email && password) {
                const IsUser = await authModel.findOne({ email: email });
                if (!IsUser) {
                    //password hashing
                    const genSalt = await bcrypt.genSalt(10);
                    const hashedPassword = await bcrypt.hash(password, genSalt);
                    //save user
                    const newUser = new authModel({
                        username,
                        email,
                        password: hashedPassword,
                    });
                    const saveUser = await newUser.save();
                    if (saveUser) {
                        return res.status(200).json({ message: "User is succesfully register" });
                    }
                } else {
                    return res.status(400).json({ message: "Email is already exist" });
                }
            } else {
                return res.status(400).json({ message: "all fields are required" });
            }
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    };
    static uerLogin = async (req, res) => {
        const { email, password } = req.body;
        try {
            if (email && password) {
                const isEmail = await authModel.findOne({ email: email });
                if (isEmail) {
                    if (isEmail.email === email && await bcrypt.compare(password, isEmail.password)) {
                        //generate token
                        const token = jwt.sign({ userID: isEmail._id }, "please", {
                            expiresIn: "2d",
                        });
                        return res.status(200).json({
                            message: "Login Succesfully",
                            token,
                            name: isEmail.username,
                        });
                    }
                    else {
                        return res.status(400).json({ message: "Wrong credentials" });
                    }
                }
                else {
                    return res.status(400).json({ message: "Email does not exist" });
                }
            } else {
                return res.status(400).json({ message: "All fields are required" });
            }
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    };
}

export default AuthController;