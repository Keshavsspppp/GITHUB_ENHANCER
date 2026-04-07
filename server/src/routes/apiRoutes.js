import { Router } from 'express';
import { analyzeProfile, generateReadme, getCareerInsights } from '../controllers/analysisController.js';
import { getProfile, getRepos } from '../controllers/profileController.js';
import { optionalGithubAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(optionalGithubAuth);
router.get('/profile', getProfile);
router.get('/repos', getRepos);
router.post('/analyze', analyzeProfile);
router.post('/readme', generateReadme);
router.post('/career', getCareerInsights);

export default router;
