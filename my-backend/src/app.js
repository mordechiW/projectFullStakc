import express from 'express';
import cors from 'cors';
import productsRouter from './routes/productsRouter.js';
import usersRouter from './routes/usersRouter.js';
import 'dotenv/config';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());


app.use('/api', productsRouter);

app.use('/api/users', usersRouter);


app.listen(port, () => {
  console.log(`Server is flying at http://localhost:${port}`);
});