/* Single data layer. Replace these functions with API calls later. */
const DB_KEY = 'sms_db_v1';
let DB = null;

function load() {
  try { DB = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) { DB = null; }
  if (!DB || !DB.students) { DB = seed(); save(); }
}
function save() { localStorage.setItem(DB_KEY, JSON.stringify(DB)); }

function list(module) { return DB[module] || []; }
function get(module, id) { return list(module).find(r => r.id === Number(id)) || null; }
function create(module, data) {
  const row = Object.assign({ id: nextId(module) }, data);
  DB[module].push(row); save(); return row;
}
function update(module, id, data) {
  const i = DB[module].findIndex(r => r.id === Number(id));
  if (i < 0) return null;
  DB[module][i] = Object.assign({}, DB[module][i], data); save(); return DB[module][i];
}
function remove(module, id) {
  DB[module] = DB[module].filter(r => r.id !== Number(id)); save();
}
function nextId(module) {
  return DB[module].reduce((m, r) => Math.max(m, r.id), 0) + 1;
}
/* Immutable modules: cancel/reverse with reason, never delete */
function cancelRecord(module, id, reason) {
  const r = get(module, id);
  if (!r) return null;
  const prefix = ['audit_log', 'subscription_payments'].includes(module) ? 'Reversed' : 'Cancelled';
  return update(module, id, { status: prefix + ' (' + reason + ')', closedAt: new Date().toISOString() });
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'school-data.json'; a.click();
}
function importJSON(file, cb) {
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const data = JSON.parse(fr.result);
      if (!data.students) throw new Error('Not a valid backup');
      DB = data; save(); cb(true);
    } catch (e) { cb(false, e.message); }
  };
  fr.readAsText(file);
}

/* ---------- seed data ---------- */
function seed() {
  const d = {
    students: [
      { id: 1, name: 'Ayesha Khan', classSection: 'Grade 6 - A', guardian: 'Imran Khan', phone: '0300-1112233', rollNo: 'S-001', admitted: '2023-04-10', status: 'Active' },
      { id: 2, name: 'Bilal Ahmed', classSection: 'Grade 7 - B', guardian: 'Saleem Ahmed', phone: '0301-4455667', rollNo: 'S-002', admitted: '2022-08-15', status: 'Active' },
      { id: 3, name: 'Hina Malik', classSection: 'Grade 6 - A', guardian: 'Tariq Malik', phone: '0302-7788990', rollNo: 'S-003', admitted: '2024-04-02', status: 'Active' }
    ],
    parents: [
      { id: 1, name: 'Imran Khan', relation: 'Father', phone: '0300-1112233', student: 'Ayesha Khan', email: 'imran@example.com' },
      { id: 2, name: 'Saleem Ahmed', relation: 'Father', phone: '0301-4455667', student: 'Bilal Ahmed', email: 'saleem@example.com' }
    ],
    admissions: [
      { id: 1, applicant: 'Zara Sheikh', class: 'Grade 3', date: '2025-01-12', status: 'Under review' },
      { id: 2, applicant: 'Usman Raza', class: 'Grade 9', date: '2025-01-20', status: 'Accepted' }
    ],
    classes: [
      { id: 1, name: 'Grade 6 - A', teacher: 'Nadia Iqbal', room: 'R-12', capacity: 35 },
      { id: 2, name: 'Grade 7 - B', teacher: 'Kamran Ali', room: 'R-07', capacity: 35 }
    ],
    subjects: [
      { id: 1, name: 'Mathematics', code: 'MTH', classes: 'Grade 6, 7' },
      { id: 2, name: 'English', code: 'ENG', classes: 'Grade 6, 7' }
    ],
    teachers: [
      { id: 1, name: 'Nadia Iqbal', subject: 'Mathematics', phone: '0333-1234567', email: 'nadia@school.pk' },
      { id: 2, name: 'Kamran Ali', subject: 'English', phone: '0333-7654321', email: 'kamran@school.pk' }
    ],
    timetable: [
      { id: 1, classSection: 'Grade 6 - A', subject: 'Mathematics', teacher: 'Nadia Iqbal', day: 'Monday', period: '1', room: 'R-12' },
      { id: 2, name: '', classSection: 'Grade 7 - B', subject: 'English', teacher: 'Kamran Ali', day: 'Tuesday', period: '2', room: 'R-07' }
    ],
    student_attendance: [
      { id: 1, student: 'Ayesha Khan', date: '2025-02-10', status: 'Present' },
      { id: 2, student: 'Bilal Ahmed', date: '2025-02-10', status: 'Present' },
      { id: 3, student: 'Hina Malik', date: '2025-02-10', status: 'Absent' },
      { id: 4, student: 'Ayesha Khan', date: '2025-02-11', status: 'Present' }
    ],
    staff_attendance: [
      { id: 1, staff: 'Nadia Iqbal', date: '2025-02-10', status: 'Present' },
      { id: 2, staff: 'Kamran Ali', date: '2025-02-10', status: 'Present' }
    ],
    homework: [
      { id: 1, classSection: 'Grade 6 - A', subject: 'Mathematics', title: 'Algebra worksheet 4', due: '2025-02-14', teacher: 'Nadia Iqbal' }
    ],
    exams: [
      { id: 1, name: 'Mid Term 2025', class: 'Grade 6', date: '2025-03-01', status: 'Scheduled' }
    ],
    marks: [
      { id: 1, exam: 'Mid Term 2025', student: 'Ayesha Khan', subject: 'Mathematics', obtained: 82, total: 100 },
      { id: 2, exam: 'Mid Term 2025', student: 'Bilal Ahmed', subject: 'Mathematics', obtained: 74, total: 100 },
      { id: 3, exam: 'Mid Term 2025', student: 'Hina Malik', subject: 'Mathematics', obtained: 91, total: 100 }
    ],
    fee_structures: [
      { id: 1, name: 'Grade 6 monthly', tuition: 4500, transport: 1500, exam: 500, other: 300 },
      { id: 2, name: 'Grade 7 monthly', tuition: 5000, transport: 1500, exam: 500, other: 300 }
    ],
    fee_challans: [
      { id: 1, student: 'Ayesha Khan', month: '2025-02', tuition: 4500, transport: 1500, other: 800, discount: 500, status: 'Issued' },
      { id: 2, student: 'Bilal Ahmed', month: '2025-02', tuition: 5000, transport: 1500, other: 800, discount: 0, status: 'Issued' },
      { id: 3, student: 'Hina Malik', month: '2025-02', tuition: 4500, transport: 0, other: 800, discount: 0, status: 'Paid' }
    ],
    fee_payments: [
      { id: 1, challan: 1, student: 'Ayesha Khan', amount: 6300, date: '2025-02-05', method: 'Bank transfer', status: 'Received' },
      { id: 2, challan: 3, student: 'Hina Malik', amount: 5300, date: '2025-02-06', method: 'Cash', status: 'Received' }
    ],
    scholarships: [
      { id: 1, student: 'Hina Malik', type: 'Merit', percent: 25, note: 'Top position in class' }
    ],
    library: [
      { id: 1, title: 'Concise Physics', author: 'S. L. Arora', copies: 5, available: 3 },
      { id: 2, title: 'Oxford English Grammar', author: 'Sidney Greenbaum', copies: 4, available: 4 }
    ],
    transport: [
      { id: 1, route: 'Route 1 - Gulberg', vehicle: 'LEA-4521', seats: 30, students: 22 }
    ],
    hostel: [
      { id: 1, room: 'H-101', type: 'Shared', capacity: 4, occupied: 3 }
    ],
    certificates: [
      { id: 1, student: 'Ayesha Khan', type: 'Bonafide', issued: '2025-01-15', status: 'Issued' }
    ],
    events: [
      { id: 1, title: 'Annual Sports Day', date: '2025-03-18', audience: 'All students' },
      { id: 2, title: 'Parent-teacher meeting', date: '2025-02-25', audience: 'Parents' }
    ],
    expenses: [
      { id: 1, category: 'Utilities', amount: 42000, date: '2025-02-01', status: 'Active', note: 'Electricity bill' }
    ],
    payroll: [
      { id: 1, staff: 'Nadia Iqbal', month: '2025-01', gross: 85000, deductions: 2000, status: 'Active' },
      { id: 2, staff: 'Kamran Ali', month: '2025-01', gross: 78000, deductions: 2000, status: 'Active' }
    ],
    users: [
      { id: 1, name: 'Admin User', email: 'admin@school.pk', role: 'Admin', status: 'Active' },
      { id: 2, name: 'Nadia Iqbal', email: 'nadia@school.pk', role: 'Teacher', status: 'Active' }
    ],
    branches: [
      { id: 1, name: 'Main Campus', city: 'Lahore', phone: '042-111222', status: 'Active' }
    ],
    settings: [
      { id: 1, key: 'School name', value: 'City Public School' },
      { id: 2, key: 'Currency', value: 'PKR' }
    ],
    notifications: [
      { id: 1, message: 'Fee challans issued for February', date: '2025-02-01', audience: 'Parents' }
    ],
    audit_log: [
      { id: 1, action: 'Fee challan #3 marked paid', user: 'Admin User', date: '2025-02-06', status: 'Active' }
    ],
    messages: [
      { id: 1, name: 'Fatima Noor', email: 'fatima@example.com', subject: 'Admission query', message: 'Is Grade 3 admission open?', date: '2025-02-08', status: 'New' }
    ],
    tenants: [
      { id: 1, name: 'City Public School', plan: 'Growth', status: 'Active', domain: 'citypublic' }
    ],
    plans: [
      { id: 1, name: 'Starter', price: 6000, students: 'Up to 300', features: 'Core modules' },
      { id: 2, name: 'Growth', price: 6000, students: 'Up to 1000', features: 'All modules, transport and hostel' }
    ],
    subscriptions: [
      { id: 1, tenant: 'City Public School', plan: 'Growth', starts: '2025-01-01', ends: '2025-12-31', status: 'Active' }
    ],
    subscription_payments: [
      { id: 1, subscription: 1, tenant: 'City Public School', amount: 72000, date: '2025-01-01', method: 'Bank transfer', status: 'Received' }
    ]
  };
  return d;
}

/* ---------- computed figures (always derived, never stored) ---------- */
function challanTotal(c) { return (c.tuition || 0) + (c.transport || 0) + (c.other || 0) - (c.discount || 0); }
function attendancePercent(module) {
  const rows = list(module);
  if (!rows.length) return 0;
  const present = rows.filter(r => r.status === 'Present').length;
  return Math.round((present / rows.length) * 1000) / 10;
}
function averageMarks() {
  const rows = list('marks');
  if (!rows.length) return { avg: 0, pct: 0 };
  const total = rows.reduce((s, r) => s + r.obtained, 0);
  const max = rows.reduce((s, r) => s + r.total, 0);
  return { avg: Math.round(total / rows.length), pct: Math.round((total / max) * 1000) / 10 };
}
function logAudit(action) {
  create('audit_log', { action: action, user: 'Admin User', date: new Date().toISOString().slice(0, 10), status: 'Active' });
}
load();