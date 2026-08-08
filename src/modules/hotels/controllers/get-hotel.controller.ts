import type { FastifyReply, FastifyRequest } from 'fastify';
import { pool } from '../../../db/pool.js';
import type { HotelParamsType, HotelRow } from '../schemas/hotel.schema.js';

export async function getHotelController(
  request: FastifyRequest<{ Params: HotelParamsType }>,
  reply: FastifyReply
) {
  const result = await pool.query<HotelRow>(
    `SELECT id, name, description, location, latitude, longitude
     FROM hotels
     WHERE id = $1`,
    [request.params.id]
  );

  const row = result.rows[0];
  if (!row) {
    return reply.code(404).send({ error: `Hotel with id "${request.params.id}" not found` });
  }

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    location: row.location,
    geo: { latitude: row.latitude, longitude: row.longitude },
  };
}
