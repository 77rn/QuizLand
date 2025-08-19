import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

function setCookie(res, token){
  res.cookie(process.env.COOKIE_NAME || 'lm_jwt', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: String(process.env.COOKIE_SECURE).toLowerCase() === 'true',
    maxAge: 7*24*60*60*1000
  });
}

router.post('/register', async (req,res)=>{
  const { name, email, password } = req.body || {};
  if(!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const exists = await User.findOne({ email });
  if(exists) return res.status(409).json({ message: 'Email already in use' });
  const passwordHash = await User.hashPassword(password);
  const user = await User.create({ name, email, passwordHash });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  setCookie(res, token);
  res.json({ id: user._id, name: user.name, email: user.email });
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body || {};
  const user = await User.findOne({ email });
  if(!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await user.comparePassword(password);
  if(!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  setCookie(res, token);
  res.json({ id: user._id, name: user.name, email: user.email });
});

router.post('/logout', (req,res)=>{
  res.clearCookie(process.env.COOKIE_NAME || 'lm_jwt', { httpOnly: true, sameSite: 'lax' });
  res.json({ ok: true });
});

export default router;
