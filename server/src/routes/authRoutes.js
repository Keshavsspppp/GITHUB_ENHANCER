import { Router } from 'express';
import { authStatus, githubCallback, githubLogin, logout } from '../controllers/authController.js';

const router = Router();

router.get('/github', githubLogin);
router.get('/github/callback', githubCallback);
router.get('/status', authStatus);
router.post('/logout', logout);

export default router;
