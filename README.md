# CloudiSchool — School Management System (front-end demo)

Open `index.html` for the public site or `dashboard.html` for the app. All data is stored in your browser's localStorage through `js/data.js`; to move to a real backend, replace that file's functions with API calls.

## Structure
- `js/data.js` — storage layer (list/get/create/update/remove) + sample data + computed fee/attendance/marks figures
- `js/modules.js` — configuration for all 33 modules (fields, columns, groups)
- `js/app.js` — generic CRUD engine: list, search, sort, pagination, detail, forms, validation, delete confirmation, cancel/reverse for immutable modules
- `js/dashboard.js` — KPIs computed from live data

## Notes
- Immutable modules (fee challans, payments, expenses, payroll, audit log, subscriptions, subscription payments) offer Cancel/Reverse with a required reason; records are never deleted.
- Audit log is read-only and written automatically by `logAudit()`.
- Export/Import JSON from the dashboard header.