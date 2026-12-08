const express = require("express");
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");
const app = express();
app.use(express.json());
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "course_db",
  dateStrings: true
});
const TITLE = "Course Management";
const T = {
  instructors: { cols: ["name", "email"], email: "email" },
  courses: { cols: ["title", "instructor_id"] },
  enrollments: { cols: ["student_name", "course_id"] }
};
const q = (sql, val) => new Promise((ok, no) => db.query(sql, val, (e, r) => e ? no(e) : ok(r)));
const key = t => T[t].key || "id";
const it = f => f.includes("email") ? "email" : f.includes("phone") || f === "contact" ? "tel" : f.endsWith("date") ? "date" : f.endsWith("_id") || ["price", "salary", "quantity"].includes(f) ? "number" : "text";
const check = (t, b) => {
  const c = T[t];
  const miss = c.cols.filter(f => !(c.opt || []).includes(f)).find(f => !String(b[f] == null ? "" : b[f]).trim());
  if (miss) return miss + " is required";
  if (c.email && !/^\S+@\S+\.\S+$/.test(b[c.email] || "")) return "Enter a valid email";
  if (c.phone && !/^\d{10}$/.test(b[c.phone] || "")) return "Enter a 10 digit phone number";
  return "";
};
const vals = (c, b) => c.cols.map((f) => (b[f] === "" ? null : b[f]));

app.get("/", (req, res) => {
  const html = fs
    .readFileSync(path.join(__dirname, "index.html"), "utf8")
    .replaceAll("__TITLE__", TITLE)
    .replace("__CONFIG__", JSON.stringify(T));
  res.type("html").send(html);
});
app.get("/api/:t", async (req, res) => {
  const t = req.params.t;
  if (!T[t]) return res.status(400).json({ error: "Unknown table" });
  try {
    let sql = "SELECT * FROM " + t;
    if (T[t].search && req.query.search) {
      sql += " WHERE " + T[t].search + " LIKE ?";
      return res.json(await q(sql, ["%" + req.query.search + "%"]));
    }
    res.json(await q(sql));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post("/api/:t", async (req, res) => {
  const t = req.params.t;
  const c = T[t];
  if (!c) return res.status(400).json({ error: "Unknown table" });
  const msg = check(t, req.body);
  if (msg) return res.status(400).json({ error: msg });
  try {
    const r = await q("INSERT INTO " + t + " (" + c.cols + ") VALUES (" + c.cols.map(() => "?").join(",") + ")", vals(c, req.body));
    res.json({ message: "Added", id: r.insertId });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.put("/api/:t/:id", async (req, res) => {
  const t = req.params.t;
  const c = T[t];
  if (!c) return res.status(400).json({ error: "Unknown table" });
  const msg = check(t, req.body);
  if (msg) return res.status(400).json({ error: msg });
  try {
    await q("UPDATE " + t + " SET " + c.cols.map(f => f + "=?").join(",") + " WHERE " + key(t) + "=?", vals(c, req.body).concat(req.params.id));
    res.json({ message: "Updated" });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete("/api/:t/:id", async (req, res) => {
  const t = req.params.t;
  if (!T[t]) return res.status(400).json({ error: "Unknown table" });
  try {
    await q("DELETE FROM " + t + " WHERE " + key(t) + "=?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.listen(process.env.PORT || 3000);
