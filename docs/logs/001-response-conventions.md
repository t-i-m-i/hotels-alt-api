# Controller response convention

- 200 responses: bare `return data` — let Fastify serialize it with the default status.
- Anything else (errors, non-default status codes): `reply.code(xxx).send(data)`.

`code()` and `status()` are aliases in Fastify — standardize on `code()`.

Applied in `src/modules/hotels/controllers/*` (see commit `0eae60c`).
