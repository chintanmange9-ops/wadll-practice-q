let books = [], members = [], loans = [];
let editBook = null, editMember = null, editLoan = null;

async function api(url, method, body) {
    const res = await fetch(url, {
        method: method || "GET",
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
}

function fill(id, list) {
    document.getElementById(id).innerHTML = list.map(function (x) {
        return "<option value='" + x.id + "'>" + (x.title || x.name) + "</option>";
    }).join("");
}

// ---------- books ----------
async function loadBooks() {
    books = await api("/api/books");
    fill("lBook", books);
    document.getElementById("books").innerHTML = books.map(function (b) {
        return "<tr><td>" + b.id + "</td><td>" + b.title + "</td><td>" + b.author +
            "</td><td><button onclick='startBook(" + b.id + ")'>Edit</button>" +
            "<button onclick='removeBook(" + b.id + ")'>Delete</button></td></tr>";
    }).join("");
}

function startBook(id) {
    const b = books.find(function (x) { return x.id === id; });
    editBook = id;
    document.getElementById("bTitle").value = b.title;
    document.getElementById("bAuthor").value = b.author;
}

async function removeBook(id) {
    if (!confirm("Delete this book?")) return;
    try { await api("/api/books/" + id, "DELETE"); loadAll(); } catch (e) { alert(e.message); }
}

async function saveBook(event) {
    event.preventDefault();
    const body = { title: document.getElementById("bTitle").value, author: document.getElementById("bAuthor").value };
    try {
        await api(editBook ? "/api/books/" + editBook : "/api/books", editBook ? "PUT" : "POST", body);
        editBook = null;
        event.target.reset();
        loadAll();
    } catch (e) { alert(e.message); }
}

// ---------- members ----------
async function loadMembers() {
    members = await api("/api/members");
    fill("lMember", members);
    document.getElementById("members").innerHTML = members.map(function (m) {
        return "<tr><td>" + m.id + "</td><td>" + m.name + "</td><td>" + m.email +
            "</td><td><button onclick='startMember(" + m.id + ")'>Edit</button>" +
            "<button onclick='removeMember(" + m.id + ")'>Delete</button></td></tr>";
    }).join("");
}

function startMember(id) {
    const m = members.find(function (x) { return x.id === id; });
    editMember = id;
    document.getElementById("mName").value = m.name;
    document.getElementById("mEmail").value = m.email;
}

async function removeMember(id) {
    if (!confirm("Delete this member?")) return;
    try { await api("/api/members/" + id, "DELETE"); loadAll(); } catch (e) { alert(e.message); }
}

async function saveMember(event) {
    event.preventDefault();
    const body = { name: document.getElementById("mName").value, email: document.getElementById("mEmail").value };
    try {
        await api(editMember ? "/api/members/" + editMember : "/api/members", editMember ? "PUT" : "POST", body);
        editMember = null;
        event.target.reset();
        loadAll();
    } catch (e) { alert(e.message); }
}

// ---------- loans ----------
async function loadLoans() {
    loans = await api("/api/loans");
    document.getElementById("loans").innerHTML = loans.map(function (l) {
        return "<tr><td>" + l.id + "</td><td>" + l.book + "</td><td>" + l.member +
            "</td><td>" + l.issue_date + "</td><td>" + (l.return_date || "-") +
            "</td><td><button onclick='startLoan(" + l.id + ")'>Edit</button>" +
            "<button onclick='removeLoan(" + l.id + ")'>Delete</button></td></tr>";
    }).join("");
}

function startLoan(id) {
    const l = loans.find(function (x) { return x.id === id; });
    editLoan = id;
    document.getElementById("lBook").value = l.book_id;
    document.getElementById("lMember").value = l.member_id;
    document.getElementById("lIssue").value = l.issue_date;
    document.getElementById("lReturn").value = l.return_date || "";
}

async function removeLoan(id) {
    if (!confirm("Delete this loan?")) return;
    try { await api("/api/loans/" + id, "DELETE"); loadAll(); } catch (e) { alert(e.message); }
}

async function saveLoan(event) {
    event.preventDefault();
    const body = {
        book_id: document.getElementById("lBook").value,
        member_id: document.getElementById("lMember").value,
        issue_date: document.getElementById("lIssue").value,
        return_date: document.getElementById("lReturn").value
    };
    try {
        await api(editLoan ? "/api/loans/" + editLoan : "/api/loans", editLoan ? "PUT" : "POST", body);
        editLoan = null;
        event.target.reset();
        loadAll();
    } catch (e) { alert(e.message); }
}

function loadAll() {
    loadBooks().catch(function (e) { alert(e.message); });
    loadMembers().catch(function (e) { alert(e.message); });
    loadLoans().catch(function (e) { alert(e.message); });
}

loadAll();
