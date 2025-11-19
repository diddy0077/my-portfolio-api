import express from 'express'
import { getProjectsData, getCodeLabData, feedbacksData } from '../utils/getData.js'
import { sendError } from '../utils/sendError.js'
import fs from 'node:fs/promises'
import path from 'node:path'
import dotenv from 'dotenv';
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { addPost,deleteProject,updateProject,addCodLab,deleteCodeLab,updateCodeLab } from '../controllers.js'

import jwt from 'jsonwebtoken';

dotenv.config();

const router = express.Router()

const sanitizeInput = (input) => {
  if (!input) return '';
  return input
    .toString()          // convert to string
    .trim()              // remove extra spaces
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}


router.get('/projects', async (req, res) => {
  try {
  const data = await getProjectsData()
  res.status(200).json(data)
  } catch (error) {
    sendError(res, 404, error.message)
  }
})

router.get('/codelabs', async (req, res) => {
  try {
  const data = await getCodeLabData()
  res.status(200).json(data)
  } catch (error) {
    sendError(res, 404, error.message)
  }
})

router.post('/contact', async (req, res) => {
  try {
    let { name, email, message } = req.body
    if (!name || !email || !message) {
      sendError(res, 400, 'All fields are required')
      return
    }
    name = sanitizeInput(name);
    email = sanitizeInput(email);
    message = sanitizeInput(message);
    // Optional: basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return sendError(res, 400, 'Invalid email format');
    }

    let feedbacks = await feedbacksData()
    const newFeedback = {
      name,
      email,
      message
    }
    feedbacks.push(newFeedback)
    const pathToRoot = process.cwd()
    const pathToResource = path.join(pathToRoot, 'data', 'feedbacks.json')
    await fs.writeFile(pathToResource, JSON.stringify(feedbacks, null, 2), 'utf8')
    res.status(201).json({message: 'Message sent successfully!'})
  } catch (error) {
    sendError(res, 404, error.message)
  }
})

router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const pathToRoot = process.cwd();
    const pathToResource = path.join(pathToRoot, 'data', 'adminData.json');

    const data = await fs.readFile(pathToResource, 'utf-8');
    const admins = JSON.parse(data);
    const admin = admins.find((a) => a.username.toLowerCase() === username.toLowerCase());
    if (!admin) {
      return res.status(400).json({ success: false, message: 'Incorrect credentials' });
    }

    if (!admin) {
      return res.status(400).json({ success: false, message: 'Incorrect credentials' });
    }
    if (admin) {
      console.log(admin)
    }

   if (password !== admin.password) {
  return res.status(400).json({ success: false, message: 'Incorrect credentials' });
}


    const payload = {
      username: admin.username,
      role: 'admin',
      name: 'Daniel Udeh'
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token
    });

  } catch (error) {
    console.log(error);
    return sendError(res, 500, error.message);
  }
});

router.post('/add-project', authMiddleware, addPost)
router.delete('/delete-project/:id', authMiddleware, deleteProject)
router.put('/update-project/:id',authMiddleware, updateProject)
router.post('/add-codlab', authMiddleware, addCodLab)
router.delete('/delete-codeLab/:id', authMiddleware, deleteCodeLab)
router.put('/update-codeLab/:id', updateCodeLab)


export default router