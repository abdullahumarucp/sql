import { registerService, loginService } from '../services/authService.js';
import generateToken from '../utils/generateToken.js';

const register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await registerService(email, password, name);

    const safeUser = { id: user.id, email: user.email };

    const token = generateToken(user.id);

    res.status(201).json({
      message: 'User registered successfully',
      user: safeUser,
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'User already exists' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

  
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await loginService(email, password);

    const safeUser = { id: user.id, email: user.email };
    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      user: safeUser,
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    if (error.message === 'Invalid credentials') {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
};

export { register, login };


