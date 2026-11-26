import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import closeWithGrace from 'close-with-grace';
import envPlugin from './plugins/env.js';
import { pool } from './db/pool.js';

import { hotelsRoutes } from './modules/hotels/hotels.routes.js';

const environment = process.env.NODE_ENV || 'development';

const envToLogger = {
  development: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
        colorize: true,
      },
    },
  },
  production: true,
  test: false,
};
const app = Fastify({
  logger: envToLogger[environment as keyof typeof envToLogger] ?? true,
});

// register core plugins
app.register(envPlugin);
app.register(cors, {
  origin: process.env.CORS_ORIGINS?.split(',') || [],
  methods: ['GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
});
app.register(helmet);

// global error handler — catches thrown errors from route handlers
// NOTE: this turns every error into a 500, including Fastify validation failures, which carry
// statusCode 400. Bad input therefore shows up as a 500 with no message. To expose validation
// errors, check `error.validation` first and reply with the error's own status and message;
// keep the 500 for everything else.
app.setErrorHandler((error, request, reply) => {
  request.log.error(error);
  if (reply.sent) return;
  return reply.status(500).send({ error: 'Internal Server Error' });
});

// global no-cache hook
app.addHook('onSend', async (_request, reply, payload) => {
  reply.header('Cache-Control', 'no-store');
  return payload;
});

// register routes
app.register(hotelsRoutes, { prefix: '/v1' });

closeWithGrace(async ({ err, signal }) => {
  if (err) {
    app.log.error(err);
  }

  app.log.info(`Shutting down (${signal})`);

  await app.close();
  await pool.end();
});

async function start() {
  try {
    const port = Number(process.env.PORT) || 4000;
    await app.listen({ port, host: process.env.HOST || '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
