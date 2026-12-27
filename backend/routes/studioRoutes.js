import express from 'express';
const studioRouter = express.Router();
import { getStudios, setStudio } from '../controllers/studioController.js';
import { addStudioRateLimiter } from '../middleware/rateLimiter.js';

studioRouter.route('/').get(getStudios).post(addStudioRateLimiter, setStudio);

export {
    studioRouter
} 