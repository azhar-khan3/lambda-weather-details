import express, { Request, Response } from 'express';
import cors from 'cors';
import { weatherHandler } from './weatherHandler';
import { AuthInput } from './interfaces';
import { handler } from './authLambda';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express!');
});

app.post('/weather', async (req: Request, res: Response) => {
  const { city } = req.body;

  if (!city) {
    res.status(400).json({ error: 'City is required in request body.' });
    return;
  }

  const result = await weatherHandler({ city });
  res.json(result); 
});


app.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body as AuthInput;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const result = await handler({ email, password });
  res.json(result); 
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

setInterval(() => {
  console.log('Server is still running...');
}, 5000);
