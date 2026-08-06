import type { FastifyInstance, RouteHandlerMethod } from 'fastify';
import { HotelParams, ListHotelsQuery } from './schemas/hotel.schema.js';
import { listHotelsController } from './controllers/list-hotels.controller.js';
import { getHotelController } from './controllers/get-hotel.controller.js';

export async function hotelsRoutes(app: FastifyInstance) {
  app.get(
    '/hotels',
    { schema: { querystring: ListHotelsQuery } },
    listHotelsController as RouteHandlerMethod
  );

  app.get(
    '/hotels/:id',
    { schema: { params: HotelParams } },
    getHotelController as RouteHandlerMethod
  );
}
