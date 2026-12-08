# WADL Practical Questions - How to Run

Each question has its own folder.

| Folder | What it is |
| --- | --- |
| `Q1_Online_Shopping_Cart` | HTML/CSS/JS shopping cart |
| `Q2_Student_Result_Calculator` | HTML/CSS/JS result calculator |
| `Q3_Digital_Clock` | HTML/CSS/JS digital clock |
| `Q4_Student_Registration_Form` | HTML/CSS/JS form + events |
| `Q5_Interactive_Calculator` | HTML/CSS/JS calculator + events |
| `Q6_Online_Feedback_Form` | HTML/CSS/JS feedback form + events |
| `Q7_Student_Registration_CRUD` | Node + Express + MySQL (`college_db`) |
| `Q8_Library_Management` | Node + Express + MySQL (`library_db`) |
| `Q9_Employee_Management` | Node + Express + MySQL (`employee_db`) |
| `Q10_Student_Records_CRUD` | Node + Express + MySQL (`student_db`) |
| `Q11_Hospital_Management` | Node + Express + MySQL (`hospital_db`) |
| `Q12_Course_Management` | Node + Express + MySQL (`course_db`) |
| `Q13_Event_Management` | Node + Express + MySQL (`event_db`) |
| `Q14_Food_Ordering` | Node + Express + MySQL (`food_db`) |

## Q1 to Q6 (no database needed)

Just double-click `index.html` in the folder. It opens in the browser.

## Q7 to Q14 (Node.js + MySQL)

These apps need MySQL running and the Node packages installed.

### 1. Install and start MySQL

Install MySQL Community Server (any version) from https://dev.mysql.com/downloads/mysql/ or use XAMPP/WAMP if you already have it.

**Make sure MySQL is running on port `3306`.** How to start it depends on your installation:

| Installation | How to start MySQL |
| --- | --- |
| **Official MySQL Installer** (Windows) | MySQL usually runs as a Windows service automatically. Check Services (`services.msc`) for "MySQL80" or similar, or run `net start mysql` in Command Prompt. |
| **XAMPP** | Open XAMPP Control Panel -> click **Start** next to MySQL. |
| **WAMP** | Open WAMP -> click **Start Services** -> MySQL. |
| **Docker** | `docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=yourpassword --name mysql mysql:8.0` |
| **macOS (Homebrew)** | `brew services start mysql` |
| **Linux** | `sudo systemctl start mysql` or `sudo systemctl start mysqld` |

Verify MySQL is running by opening http://localhost:3306 in a browser (you may get a protocol error — that's fine, it means the port is open) or by running `mysql -u root -p` and connecting successfully.


### 2. Create the database (first time only)

Every app has its own `db.sql`. Import it into MySQL:

**Using mysql client:**
```
mysql -u root -p < db.sql
```
(Enter your root password when prompted.)

**Using phpMyAdmin:** Import -> choose the folder's `db.sql` -> Go.

### 3. Configure environment variables

Each app folder has a `.env.example` file. Copy it to `.env` and set your MySQL root password:

```
cp .env.example .env
```

Then edit `.env` and set `DB_PASSWORD` to your MySQL root password. Leave other values as-is unless your MySQL uses a different host/port/user/database name.

### 4. Install packages (first time only)

Inside the app folder:

```
npm install
```

### 5. Start the app

Inside the app folder:

```
npm start
```

Then open `http://localhost:3000` in the browser.

All apps use port `3000` by default, so run one app at a time. To use a different port, set `PORT` in `.env` or before starting:

**PowerShell:**
```
$env:PORT="3001"; npm start
```

**Command Prompt:**
```
set PORT=3001 && npm start
```

## If the MySQL root user has a password

Set `DB_PASSWORD` in `.env` to match. The apps read `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `PORT` from environment variables (or `.env` if you use a `.env` loader).

## Do I need start-mysql.bat / stop-mysql.bat?

No. Those were EKTA's local batch scripts for starting/stopping a portable MySQL installation at `C:\Users\EKTA\mysql-8.0.44-winx64`. They are not included in this repo and are not needed.

Use whatever method matches your MySQL installation (see the table in section 1) to start and stop MySQL.
