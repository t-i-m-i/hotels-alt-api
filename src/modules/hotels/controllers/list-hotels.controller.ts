import type { FastifyReply, FastifyRequest } from 'fastify';
import { pool } from '../../../db/pool.js';
import type { ListHotelsQueryType } from '../schemas/hotel.schema.js';

export async function listHotelsController(
  request: FastifyRequest<{ Querystring: ListHotelsQueryType }>,
  reply: FastifyReply
) {
  const search = request.query.search ?? null;

  const result = await pool.query(
    `SELECT id, name, description, location, latitude, longitude
     FROM hotels
     WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%' OR location ILIKE '%' || $1 || '%')
     ORDER BY name`,
    [search]
  );

  const hotels = result.rows.map(row => ({
    id: row.id,
    name: row.name,
    description: row.description,
    location: row.location,
    geo: { latitude: row.latitude, longitude: row.longitude },
  }));

  return reply.status(200).send(hotels);
}
