import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../app.js';
import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../config/database.js';

let mongoServer;
let app;
let usesExternalMongo = false;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  const externalUri = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/researchhub_test';

  try {
    await connectDatabase(externalUri);
    usesExternalMongo = true;
  } catch {
    mongoServer = await MongoMemoryServer.create();
    await connectDatabase(mongoServer.getUri());
  }

  if (usesExternalMongo) {
    await mongoose.connection.db.dropDatabase();
  }

  app = createApp();
});

afterAll(async () => {
  if (usesExternalMongo && mongoose.connection?.db) {
    await mongoose.connection.db.dropDatabase();
  }
  await disconnectDatabase();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('ResearchHub API', () => {
  const userOne = {
    username: 'alice',
    email: 'alice@example.com',
    password: 'Password123!'
  };

  const userTwo = {
    username: 'bob',
    email: 'bob@example.com',
    password: 'Password123!'
  };

  it('registers a user successfully', async () => {
    const response = await request(app).post('/api/register').send(userOne);
    expect(response.statusCode).toBe(201);
    expect(response.body.user.email).toBe(userOne.email);
  });

  it('rejects duplicate registration', async () => {
    const response = await request(app).post('/api/register').send(userOne);
    expect(response.statusCode).toBe(409);
  });

  it('fails login with wrong password', async () => {
    const response = await request(app).post('/api/login').send({
      email: userOne.email,
      password: 'wrong-password'
    });
    expect(response.statusCode).toBe(401);
  });

  it('blocks protected route without login', async () => {
    const response = await request(app).get('/api/profile');
    expect(response.statusCode).toBe(401);
  });

  it('supports authenticated project and artifact flow with ownership checks', async () => {
    await request(app).post('/api/register').send(userTwo);

    const agentOne = request.agent(app);
    const agentTwo = request.agent(app);

    const loginOne = await agentOne.post('/api/login').send({
      email: userOne.email,
      password: userOne.password
    });
    expect(loginOne.statusCode).toBe(200);

    const profile = await agentOne.get('/api/profile');
    expect(profile.statusCode).toBe(200);

    const projectCreate = await agentOne.post('/api/projects').send({
      title: 'Genomics Study',
      description: 'DNA sequence research',
      researchField: 'Biotechnology'
    });
    expect(projectCreate.statusCode).toBe(201);
    const projectId = projectCreate.body.projectId;

    const projectList = await agentOne.get('/api/projects');
    expect(projectList.statusCode).toBe(200);
    expect(projectList.body).toHaveLength(1);

    const projectUpdate = await agentOne.put(`/api/projects/${projectId}`).send({
      title: 'Updated Genomics Study'
    });
    expect(projectUpdate.statusCode).toBe(200);

    const artifactCreate = await agentOne.post('/api/artifacts').send({
      title: 'Dataset A',
      description: 'Sequencing results',
      projectId
    });
    expect(artifactCreate.statusCode).toBe(201);
    const artifactId = artifactCreate.body.artifactId;

    const artifactList = await agentOne.get(`/api/artifacts/${projectId}`);
    expect(artifactList.statusCode).toBe(200);
    expect(artifactList.body).toHaveLength(1);

    const artifactUpdate = await agentOne.put(`/api/artifacts/${artifactId}`).send({
      description: 'Updated sequencing results'
    });
    expect(artifactUpdate.statusCode).toBe(200);

    const loginTwo = await agentTwo.post('/api/login').send({
      email: userTwo.email,
      password: userTwo.password
    });
    expect(loginTwo.statusCode).toBe(200);

    const forbiddenProjectUpdate = await agentTwo.put(`/api/projects/${projectId}`).send({
      title: 'Hijacked'
    });
    expect(forbiddenProjectUpdate.statusCode).toBe(403);

    const forbiddenArtifactDelete = await agentTwo.delete(`/api/artifacts/${artifactId}`);
    expect(forbiddenArtifactDelete.statusCode).toBe(403);

    const artifactDelete = await agentOne.delete(`/api/artifacts/${artifactId}`);
    expect(artifactDelete.statusCode).toBe(200);

    const projectDelete = await agentOne.delete(`/api/projects/${projectId}`);
    expect(projectDelete.statusCode).toBe(200);

    const logout = await agentOne.post('/api/logout');
    expect(logout.statusCode).toBe(200);

    const postLogoutProfile = await agentOne.get('/api/profile');
    expect(postLogoutProfile.statusCode).toBe(401);
  });
});
