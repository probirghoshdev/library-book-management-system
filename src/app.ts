import cors from 'cors';
import express, { Request, Response } from 'express';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Library Book Management Server!');
});

export default app;
