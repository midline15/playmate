import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import profileRoutes from './routes/profile.routes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (_request, response) => {
  response.json({ data: { name: 'PlayMate API', status: 'ready' } });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', profileRoutes);

app.use((_request, _response, next) => {
  const error = new Error('Route not found');
  error.statusCode = 404;
  error.code = 'ROUTE_NOT_FOUND';
  next(error);
});

app.use(errorMiddleware);

export default app;
