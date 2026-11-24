import express from 'express'
import { createAnalysis, getAnalyses, getAnalysis } from '../controllers/analyzeController.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', protect, createAnalysis)
router.get('/', protect, getAnalyses)
router.get('/:id', protect, getAnalysis)

export default router
