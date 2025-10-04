const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');


exports.register = async (req, res, next) => {
try {
const { name, email, password, role } = req.body;
const existing = await User.findByEmail(email);
if (existing) return res.status(409).json({ message: 'Email taken' });
const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10');
const hash = await bcrypt.hash(password, saltRounds);
const user = await User.create({ name, email, password: hash, role: role || 'user' });
res.status(201).json({ id: user.id, email: user.email });
} catch (err) { next(err); }
};


exports.login = async (req, res, next) => {
try {
const { email, password } = req.body;
const user = await User.findByEmail(email);
if (!user) return res.status(401).json({ message: 'Invalid credentials' });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
const payload = { sub: user.id, role: user.role };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
} catch (err) { next(err); }
};