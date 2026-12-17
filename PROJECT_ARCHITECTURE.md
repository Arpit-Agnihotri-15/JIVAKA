# Owner vault
Next.js App Router proxies /api to FastAPI. The browser holds form state and an HttpOnly session cookie. One API process holds short-lived codes and sessions. Restart invalidates both. Session expiry does not clear a displayed page. The owner preview selects medical and contact fields locally. There is no public access.

SQLAlchemy creates the vault table on startup. Each row contains a hashed phone identifier (enumerable), revision, wrapped random key and encrypted JSON. AES-256-GCM binds both ciphertexts to the owner identifier. The local key resides alongside the database, so machine compromise exposes both. Updates compare revisions. No migration history yet.

Production requires verified identity, TLS, managed keys, PostgreSQL migrations and row policies, retention controls and independent review before personal data use.
