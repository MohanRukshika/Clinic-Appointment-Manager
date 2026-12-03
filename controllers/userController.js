import User from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function createUser(req, res) {
    try {
        const passwordHash = await bcrypt.hash(req.body.password, 10);
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            role: req.body.role,
            password: passwordHash
        });

        newUser.save()
            .then(user => {
                res.status(201).json({ message: "User created successfully", user });
            })
            .catch(err => {
                return res.status(500).json({ message: "Could not create user" });
            });
    } catch (error) {
        return res.status(500).json({ message: "Could not create user" });
    }
}

export async function loginUser(req, res) {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: "Login successful", token, user });
    } catch (error) {
        return res.status(500).json({ message: "Could not login user" });
    }
}
