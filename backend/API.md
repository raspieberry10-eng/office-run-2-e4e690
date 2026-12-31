# APIs of this project

Base address: https://zealous-scorpion-137.convex.site

- `GET /api/office-run-2-e4e690/doctors` list (public)
- `GET /api/office-run-2-e4e690/clinics` list (public)
- `POST /api/office-run-2-e4e690/appointments` send, fields: patient*, email*, doctor*, clinic*, date*, time*
- `POST /apimanage/office-run-2-e4e690` admin: list, add, edit, delete, status (needs the admin password)

The database and the code that serves these APIs are the office's API engine (Convex).
