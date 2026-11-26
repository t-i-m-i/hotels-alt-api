// How Fastify uses these schemas
//
// Input (querystring, params, body, headers) is validated with Ajv:
// - Each schema is compiled once at startup into a generated JS function, so a request only runs
//   that function. This is a big reason Fastify defaults to Ajv.
// - Default Ajv settings: coerceTypes ("5" becomes 5), removeAdditional (extra fields are
//   stripped) and useDefaults.
// - A failure throws an error with `error.validation` set and statusCode 400.
//
// Output (the `response` schema) is serialized with fast-json-stringify, not validated by Ajv:
// - Only properties listed in the schema are written, so extra DB columns don't leak.
// - It is not a validator: values that can be coerced (e.g. "41.38" -> 41.38, 42 -> "42") are sent
//   silently; only unconvertible values or a missing required property throw.
// - It is also a performance tool. JSON.stringify inspects every value at runtime to find its type
//   and keys. fast-json-stringify does that work once at startup and generates a function that
//   already knows the shape, so each response just concatenates strings for known fields.
//   Express and Nest use plain JSON.stringify by default and pay that cost on every response.

import { Type } from '@sinclair/typebox';
import type { Static } from '@sinclair/typebox';

export const GeoSchema = Type.Object({
  latitude: Type.Number(),
  longitude: Type.Number(),
});

export const HotelSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  description: Type.String(),
  location: Type.String(),
  geo: GeoSchema,
});

export const HotelListSchema = Type.Array(HotelSchema);

export const ListHotelsQuery = Type.Object({
  search: Type.Optional(Type.String()),
  // To try input validation, swap in the line below: ?search=a should then be rejected.
  // search: Type.Optional(Type.String({ minLength: 2, maxLength: 50 })),
});

export const HotelParams = Type.Object({
  id: Type.String(),
});

export const listHotelsSchema = {
  querystring: ListHotelsQuery,
  response: { 200: HotelListSchema },
};

export const getHotelSchema = {
  params: HotelParams,
  response: {
    200: HotelSchema,
    404: Type.Object({ error: Type.String() }),
  },
};

export type HotelType = Static<typeof HotelSchema>;
export type ListHotelsQueryType = Static<typeof ListHotelsQuery>;
export type HotelParamsType = Static<typeof HotelParams>;

export type HotelRow = {
  id: string;
  name: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
};
