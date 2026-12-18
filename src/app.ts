import express, { Application } from 'express';
import routes from './routes/index';
import { errorHandler } from './middlewares/error-handler';

const app: Application = express();

app.use(express.json());

app.use('/api/v1', routes);
app.use(errorHandler);

export default app;
