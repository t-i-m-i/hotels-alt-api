import type { FastifyInstance } from 'fastify';
import { listHotelsSchema, getHotelSchema } from './schemas/hotel.schema.js';
import { listHotelsController } from './controllers/list-hotels.controller.js';
import { getHotelController } from './controllers/get-hotel.controller.js';

export async function hotelsRoutes(app: FastifyInstance) {
  app.get('/hotels', { schema: listHotelsSchema }, listHotelsController);
  app.get('/hotels/:id', { schema: getHotelSchema }, getHotelController);
}
