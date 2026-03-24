import app from './app.js';
import { connectDatabase } from './config/database.js';

const {
  PORT = 3000,
  MONGODB_URI = 'mongodb://127.0.0.1:27017/researchhub'
} = process.env;

connectDatabase(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed', error);
    process.exit(1);
  });
