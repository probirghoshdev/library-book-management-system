import cors from 'cors';
import express, { Request, Response } from 'express';
import authRouter from './modules/auth/auth.route';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRouter);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Library Book Management Server!');
});

export default app;
