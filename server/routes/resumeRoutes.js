import express from 'express'
import { uploadResume, getResumes, getResume, deleteResume } from '../controllers/resumeController.js'
import protect from '../middleware/authMiddleware.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.post('/', protect, upload.single('resume'), uploadResume)
router.get('/', protect, getResumes)
router.get('/:id', protect, getResume)
router.delete('/:id', protect, deleteResume)

export default router
