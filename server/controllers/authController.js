const signUp = require('../models/SignUp');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;

        if (!name || !phone || !email || !password) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error: 'Password must be at least 6 characters long.'
            });
        }

        const emailExists = await signUp.findOne({ where: { email } });
        if (emailExists) {
            return res.status(400).json({ error: 'Email already in use.' });
        }

        const phoneExists = await signUp.findOne({ where: { phone } });
        if (phoneExists) {
            return res.status(400).json({ error: 'Phone number already in use.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await signUp.create({
            name,
            phone,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        const user = await signUp.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        // ✅ Correct password check
        const isPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};
