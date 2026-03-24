import bcrypt from 'bcrypt';
import { User } from '../models/userModel.js';

function sanitizeUser(user) {
  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email
  };
}

export async function register(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const existingUser = await User.findOne({
    $or: [{ username }, { email: email.toLowerCase() }]
  });

  if (existingUser) {
    return res.status(409).json({ message: 'Username or email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    username,
    email: email.toLowerCase(),
    password: hashedPassword
  });

  return res.status(201).json({
    message: 'Registration successful',
    user: sanitizeUser(user)
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  req.session.userId = user._id.toString();
  req.session.createdAt = new Date().toISOString();

  return res.json({
    message: 'Login successful',
    user: sanitizeUser(user)
  });
}

export async function logout(req, res) {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({ message: 'Unable to logout' });
    }

    res.clearCookie('connect.sid', {
      httpOnly: true,
      path: '/'
    });

    return res.json({ message: 'Logout successful' });
  });
}

export async function profile(req, res) {
  const user = await User.findById(req.session.userId).select('-password');

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json({
    user: sanitizeUser(user),
    session: {
      userId: req.session.userId,
      createdAt: req.session.createdAt
    }
  });
}
