const express = require("express");
const mysql = require("mysql2");
const app = express();
app.use(express.json());
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "food_db",
  dateStrings: true
});
const TITLE = "Food Ordering";
const T = {
  categories: { cols: ["name"] },
  items: { cols: ["name", "price", "category_id"] },
  customers: { cols: ["name", "phone"], phone: "phone" },
  orders: { cols: ["customer_id", "item_id", "quantity", "status"] }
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
const vals = (c, b) => c.cols.map(f => b[f] === "" ? null : b[f]);
app.get("/", (req, res) => res.send(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${TITLE}</title><style>
body{font-family:Arial;margin:20px;background:#f2f2f2}section{background:#fff;border:1px solid #ccc;padding:12px;margin:10px 0}label{display:inline-block;margin:4px 8px 4px 0}input{padding:4px;width:140px}button{margin:2px;padding:5px 9px;background:#2563eb;color:#fff;border:0;cursor:pointer}button:hover{background:#1d4ed8}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border:1px solid #ccc;padding:4px;text-align:left}th{background:#e8eefc}
</style></head><body><h1>${TITLE}</h1><div id="app"></div><script>
const C=${JSON.stringify(T)};const D={};const $=s=>document.getElementById(s);const id=t=>C[t].key||"id";
function it(f){return f.includes("email")?"email":f.includes("phone")||f==="contact"?"tel":f.endsWith("date")?"date":f.endsWith("_id")||["price","salary","quantity"].includes(f)?"number":"text"}
function field(t,f){const req=(C[t].opt||[]).includes(f)?"":" required";const pat=f==="phone"||f==="contact"?" pattern='[0-9]{10}'":"";return "<label>"+f+"<input name='"+f+"' type='"+it(f)+"'"+pat+req+"></label>"}
function build(){let h="";for(const t in C){h+="<section><h2>"+t+"</h2>";if(C[t].search){h+="<input id='s_"+t+"' placeholder='Search by "+C[t].search+"'><button data-t='"+t+"' onclick='searchClick(this)'>Search</button><button data-t='"+t+"' onclick='showAllClick(this)'>Show All</button>"}h+="<form id='f_"+t+"'>"+C[t].cols.map(f=>field(t,f)).join("")+"<button>Add</button> <button type='button' data-t='"+t+"' onclick='clearClick(this)'>Clear</button></form><table id='t_"+t+"'><tr><th>"+id(t)+"</th>"+C[t].cols.map(f=>"<th>"+f+"</th>").join("")+"<th>Action</th></tr></table></section>"}$("app").innerHTML=h;for(const t in C){$("f_"+t).onsubmit=save;load(t)}}
function searchClick(b){load(b.dataset.t)}
function showAllClick(b){const t=b.dataset.t;$("s_"+t).value="";load(t)}
function clearClick(b){const f=$("f_"+b.dataset.t);f.reset();f.dataset.id=""}
async function api(u,m,b){const r=await fetch(u,{method:m||"GET",headers:{"Content-Type":"application/json"},body:b?JSON.stringify(b):null});const d=await r.json();if(!r.ok)throw Error(d.error||"Request failed");return d}
async function load(t){try{const s=$("s_"+t);const u="/api/"+t+(s&&s.value?"?search="+encodeURIComponent(s.value):"");D[t]=await api(u);const tbl=$("t_"+t);tbl.innerHTML="<tr><th>"+id(t)+"</th>"+C[t].cols.map(f=>"<th>"+f+"</th>").join("")+"<th>Action</th></tr>";tbl.innerHTML+=D[t].map(x=>"<tr><td>"+x[id(t)]+"</td>"+C[t].cols.map(f=>"<td>"+(x[f]==null?"":x[f])+"</td>").join("")+"<td><button data-t='"+t+"' data-id='"+x[id(t)]+"' onclick='editClick(this)'>Edit</button> <button data-t='"+t+"' data-id='"+x[id(t)]+"' onclick='delClick(this)'>Delete</button></td></tr>").join("")}catch(e){alert(e.message)}}
function editClick(b){const t=b.dataset.t,i=b.dataset.id;const x=D[t].find(r=>String(r[id(t)])===String(i));const f=$("f_"+t);C[t].cols.forEach(c=>f.elements[c].value=x[c]==null?"":x[c]);f.dataset.id=i;f.scrollIntoView()}
async function save(e){e.preventDefault();const f=e.target;const t=f.id.slice(2);const b={};C[t].cols.forEach(c=>b[c]=f.elements[c].value);try{await api("/api/"+t+(f.dataset.id?"/"+f.dataset.id:""),f.dataset.id?"PUT":"POST",b);alert(f.dataset.id?"Updated":"Added");f.reset();f.dataset.id="";load(t)}catch(x){alert(x.message)}}
async function delClick(b){const t=b.dataset.t,i=b.dataset.id;if(!confirm("Delete this record?"))return;try{await api("/api/"+t+"/"+i,"DELETE");alert("Deleted");load(t)}catch(e){alert(e.message)}}
build();
</script></body></html>`));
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
