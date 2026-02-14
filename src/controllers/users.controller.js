const User = require('../models/users');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { name, email, password, role, age } = req.body;
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'user', 
            age
        });

        res.status(201).json({
            message: "Usuario creado",
            role: user.role
        });
    } catch (error) {
        res.status(400).json({ message: "Error al registrar", error: error.message });
    }
};

exports.getAll = async (req, res) => {
    const users = await User.find().select('-password'); 
    res.status(200).json(users);
};