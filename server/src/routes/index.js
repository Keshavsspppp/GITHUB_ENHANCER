import { Router } from 'express';
import authRoutes from './authRoutes.js';
import apiRoutes from './apiRoutes.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'DevInsight API',
    routes: {
      auth: ['/auth/github', '/auth/github/callback', '/auth/logout'],
      api: ['/api/profile', '/api/repos', '/api/analyze', '/api/readme', '/api/career'],
    },
  });
});

router.use('/auth', authRoutes);
router.use('/api', apiRoutes);

export default router;
