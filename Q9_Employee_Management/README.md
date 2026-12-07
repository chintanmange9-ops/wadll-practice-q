# Q9 - Employee Management (Node.js + Express + MySQL)

Employee registration with add, display, search by department, update salary / designation and delete by employee ID.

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

Changing `PORT` is useful if you want to run two of these apps at the same time
(all of them use port 3000 by default).

## Files

- `db.sql` - creates `employee_db` with the `employees` table and some sample rows
- `server.js` - Express server + MySQL routes
- `public/` - the HTML page, CSS and JavaScript