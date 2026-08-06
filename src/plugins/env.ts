import fp from 'fastify-plugin';
import env from '@fastify/env';

export default fp(async app => {
  await app.register(env, {
    schema: {
      type: 'object',
      required: ['DATABASE_URL'],
      properties: {
        DATABASE_URL: { type: 'string' },
        NODE_ENV: { type: 'string', default: 'development' },
        PORT: { type: 'string', default: '4000' },
        HOST: { type: 'string', default: '0.0.0.0' },
        CORS_ORIGINS: { type: 'string', default: 'http://localhost:4001' },
      },
    },
    dotenv: true,
  });
});
