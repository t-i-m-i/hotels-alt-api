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
