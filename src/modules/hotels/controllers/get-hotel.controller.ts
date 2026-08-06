import type { FastifyReply, FastifyRequest } from 'fastify';
import { pool } from '../../../db/pool.js';
import type { HotelParamsType } from '../schemas/hotel.schema.js';

export async function getHotelController(
  request: FastifyRequest<{ Params: HotelParamsType }>,
  reply: FastifyReply
) {
  const result = await pool.query(
    `SELECT id, name, description, location, latitude, longitude
     FROM hotels
     WHERE id = $1`,
    [request.params.id]
  );

  const row = result.rows[0];
  if (!row) {
    return reply.status(404).send({ error: `Hotel with id "${request.params.id}" not found` });
  }

  return reply.status(200).send({
    id: row.id,
    name: row.name,
    description: row.description,
    location: row.location,
    geo: { latitude: row.latitude, longitude: row.longitude },
  });
}
