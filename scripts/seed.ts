import { pool } from '../src/db/pool.js';

const HOTELS = [
  {
    id: '1',
    name: 'Hotel Barcino Central',
    description:
      'A boutique hotel steps away from Las Ramblas, blending Gothic Quarter charm with modern comfort.',
    location: 'Barcelona, Spain',
    latitude: 41.3851,
    longitude: 2.1734,
  },
  {
    id: '2',
    name: 'Costa del Sol Suites',
    description:
      "Bright, breezy rooms near Málaga's old town, a short walk from the beach and cathedral.",
    location: 'Málaga, Spain',
    latitude: 36.7213,
    longitude: -4.4214,
  },
  {
    id: '3',
    name: 'Palazzo Roma',
    description: 'Classic Roman elegance minutes from the Trevi Fountain and the Pantheon.',
    location: 'Rome, Italy',
    latitude: 41.9028,
    longitude: 12.4964,
  },
  {
    id: '4',
    name: 'Verona Arena View',
    description:
      "Cozy rooms overlooking Verona's Roman arena, in the heart of Romeo and Juliet's city.",
    location: 'Verona, Italy',
    latitude: 45.4384,
    longitude: 10.9916,
  },
  {
    id: '5',
    name: 'Alpenblick Salzburg',
    description: 'A charming stay by the Salzach river with views of the Hohensalzburg Fortress.',
    location: 'Salzburg, Austria',
    latitude: 47.8095,
    longitude: 13.055,
  },
];

async function seed() {
  for (const hotel of HOTELS) {
    await pool.query(
      `INSERT INTO hotels (id, name, description, location, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         description = EXCLUDED.description,
         location = EXCLUDED.location,
         latitude = EXCLUDED.latitude,
         longitude = EXCLUDED.longitude`,
      [hotel.id, hotel.name, hotel.description, hotel.location, hotel.latitude, hotel.longitude]
    );
  }

  console.log(`Seeded ${HOTELS.length} hotels.`);
  await pool.end();
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
