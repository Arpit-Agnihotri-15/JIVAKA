# Local API
See http://127.0.0.1:8000/docs for generated schemas. Writes require Origin http://127.0.0.1:3000.

- POST /api/code accepts phone (+91 and ten digits), local mode only, one request per minute per number.
- POST /api/login accepts phone and six-digit code within five minutes, up to five attempts. Sets sid for 30 minutes.
- GET /api/vault returns the session owner's record or null.
- PUT /api/vault requires version (zero for create), name, allergies, medications, conditions, contact, insurance and accounts. Returns updated record. Reload on 409 after preserving unsaved work.
- POST /api/logout invalidates sid.

401 requires authentication, 403 rejects origin, 422 indicates invalid fields, 429 limits requests and 503 indicates disabled local delivery.
