import { Router } from 'express';
import { getMe, patchMe } from '../controllers/profile.controller.js';
import { authenticateAccessToken } from '../middlewares/auth.middleware.js';
import { validateRequest } from '../middlewares/validate-request.middleware.js';
import { updateProfileSchema } from '../validators/profile.validator.js';

const router = Router();
router.use(authenticateAccessToken);
router.get('/me', getMe);
router.patch('/me', validateRequest(updateProfileSchema), patchMe);

export default router;
