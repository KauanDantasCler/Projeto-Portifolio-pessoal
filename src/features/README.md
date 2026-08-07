# Front-end features

- `portfolio/`: public portfolio UI, split into server and client components as needed.
- `admin/`: authenticated administration UI and forms.
- `shared/`: UI providers shared by route groups.

Components in this directory may import from `shared`, but never from `server/database` or a repository directly. Server Components receive data through a service.
