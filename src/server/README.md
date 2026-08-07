# Server layer

- `database/`: database clients and external infrastructure configuration.
- `repositories/`: persistence queries only.
- `services/`: business-facing server operations composed from repositories.
- `validation/`: server-side input schemas.

Route pages and Server Actions may use this layer. Client Components must never import it.
