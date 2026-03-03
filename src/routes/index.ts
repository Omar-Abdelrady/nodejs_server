
import { Request, Response, Router } from 'express';
import userRouter from './user';

const router = Router();

router.get('/health', (_request: Request, response: Response) => {
  response.status(200).json({ status: 'ok' });
});

router.use('/users', userRouter);

export default router;
