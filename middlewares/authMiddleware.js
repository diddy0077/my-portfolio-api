
import jwt from 'jsonwebtoken';
export const authMiddleware = (req, res, next) => {
    console.log("AUTH HEADER:", req.headers.authorization);

  const token = req.headers.authorization?.split(' ')[1];
    console.log("EXTRACTED TOKEN:", token);

  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("DECODED:", decoded);

    req.admin = decoded;
    next();
  } catch (err) {
        console.log("JWT ERROR:", err.message);

    return res.status(403).json({ message: 'Invalid token' });
  }
};
