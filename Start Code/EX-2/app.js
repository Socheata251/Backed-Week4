import express from 'express';
import articleRoutes from './routes/articleRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Articles API' });
});

app.use('/api/articles', articleRoutes);
app.use(errorHandler);

export default app;