import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';

const router = express.Router();

// Make dashboard stats public by removing auth middleware
router.get('/stats', getDashboardStats);

export default router;
