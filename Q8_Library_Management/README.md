# Q8 - Library Management (Node.js + Express + MySQL)

Minimal CRUD app for books, members and book loans.

## How to run

1. Start MySQL.
2. Import `db.sql` (phpMyAdmin -> Import, or `mysql -u root < db.sql`).
3. `npm install`
4. `npm start`
5. Open http://localhost:3000

The MySQL settings (localhost, root, empty password, `library_db`) are at the
top of `server.js`. Change the password there if your MySQL has one.

## Files

- `db.sql` - tables and sample rows
- `server.js` - Express routes
- `public/` - HTML, CSS and JavaScript
