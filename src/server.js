import cors from 'cors';
import express from 'express';
import studentRouters from './routers/studentRouters.js';
import { errorHandler } from './middleware/errorHandler.js';
import { errorNotFound } from './middleware/errorNotFound.js';
import { logger } from './middleware/logger.js';
import 'dotenv/config';
import { connectMongoDb } from './db/connectMongoDb.js';
import { errors } from 'celebrate';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(logger);
app.use(
  express.json({
    type: ['application/json', 'application/vnd.api+json'],
    limit: '100kb',
  }),
);
app.use(cors());

await connectMongoDb();

app.use(studentRouters);
app.use(errorNotFound);
app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
