import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import * as authController from '../controllers/auth.controller.js';
import { validateRequest } from '../middlewares/validate-request.middleware.js';
import { loginSchema, signupSchema } from '../validators/auth.validator.js';
import { AppError } from '../utils/app-error.js';

const router = Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_request, _response, next) => {
    next(new AppError(429, 'RATE_LIMIT_EXCEEDED', 'Too many authentication requests'));
  },
});

router.post('/signup', authLimiter, validateRequest(signupSchema), authController.signup);
router.post('/login', authLimiter, validateRequest(loginSchema), authController.login);
router.post('/refresh', authLimiter, authController.refresh);
router.post('/logout', authController.logout);

export default router;
