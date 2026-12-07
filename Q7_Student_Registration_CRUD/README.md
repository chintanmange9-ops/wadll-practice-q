# Q7 - Student Registration (Node.js + Express + MySQL)

CRUD web app: add, display, update and delete students. Email and name are
validated in the browser and again on the server.

## What you need

- Node.js installed
- MySQL running (XAMPP, WAMP, or MySQL Server)

## How to run

1. Start MySQL (in XAMPP, start both **Apache** and **MySQL**).
2. Create the database: open phpMyAdmin -> Import -> choose `db.sql` -> Go.
   (Command line alternative: `mysql -u root -p < db.sql`)
3. Open a terminal in this folder and install the packages:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open http://localhost:3000 in the browser.

## If your MySQL root user has a password

Set it before starting the server (PowerShell):

```
$env:DB_PASSWORD="yourpassword"; npm start
```

Other optional settings: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_NAME`, `PORT`.

## Files

- `db.sql` - creates `college_db` and the `students` table
- `server.js` - Express server + MySQL routes
- `public/` - the HTML page, CSS and JavaScript
