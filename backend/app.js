import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import artifactRoutes from './routes/artifactRoutes.js';

function getConfig() {
  const {
    PORT = 3000,
    MONGODB_URI = 'mongodb://127.0.0.1:27017/researchhub',
    SESSION_SECRET = 'development-secret',
    CLIENT_URL = 'http://localhost:4200',
    NODE_ENV = 'development'
  } = process.env;

  return {
    PORT,
    MONGODB_URI,
    SESSION_SECRET,
    CLIENT_URL,
    NODE_ENV
  };
}

export function createApp() {
  const config = getConfig();
  const app = express();

  app.use(
    cors({
      origin: config.CLIENT_URL,
      credentials: true
    })
  );
  app.use(express.json());
  app.use(
    session({
      name: 'connect.sid',
      secret: config.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      store: config.NODE_ENV === 'test' ? undefined : MongoStore.create({ mongoUrl: config.MONGODB_URI }),
      cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24,
        sameSite: 'lax',
        secure: config.NODE_ENV === 'production',
        path: '/'
      }
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({ message: 'ResearchHub API is running' });
  });

  app.use('/api', authRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/artifacts', artifactRoutes);

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  });

  return app;
}

export default createApp();
