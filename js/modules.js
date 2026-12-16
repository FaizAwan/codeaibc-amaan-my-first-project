/* One config per module; the generic engine in app.js renders every screen from these. */
const IMMUTABLE = ['fee_challans', 'fee_payments', 'expenses', 'payroll', 'audit_log', 'subscriptions', 'subscription_payments'];

const MODULES = [
  { key: 'students', label: 'Students', group: 'People', fields: [
    { n: 'name', l: 'Full name', t: 'text', req: true }, { n: 'classSection', l: 'Class and section', t: 'text', req: true },
    { n: 'guardian', l: 'Guardian', t: 'text' }, { n: 'phone', l: 'Phone', t: 'text' },
    { n: 'rollNo', l: 'Roll no', t: 'text', req: true }, { n: 'admitted', l: 'Admission date', t: 'date' },
    { n: 'status', l: 'Status', t: 'select', opts: ['Active', 'Inactive'] }], cols: ['name', 'classSection', 'rollNo', 'guardian', 'status'] },
  { key: 'parents', label: 'Parents', group: 'People', fields: [
    { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'relation', l: 'Relation', t: 'select', opts: ['Father', 'Mother', 'Guardian'] },
    { n: 'phone', l: 'Phone', t: 'text', req: true }, { n: 'student', l: 'Linked student', t: 'text' }, { n: 'email', l: 'Email', t: 'email' }],
    cols: ['name', 'relation', 'student', 'phone'] },
  { key: 'admissions', label: 'Admissions', group: 'People', fields: [
    { n: 'applicant', l: 'Applicant name', t: 'text', req: true }, { n: 'class', l: 'Class applied for', t: 'text', req: true },
    { n: 'date', l: 'Application date', t: 'date', req: true },
    { n: 'status', l: 'Status', t: 'select', opts: ['Under review', 'Accepted', 'Rejected'] }], cols: ['applicant', 'class', 'date', 'status'] },
  { key: 'classes', label: 'Classes and sections', group: 'Academics', fields: [
    { n: 'name', l: 'Class name', t: 'text', req: true }, { n: 'teacher', l: 'Class teacher', t: 'text' },
    { n: 'room', l: 'Room', t: 'text' }, { n: 'capacity', l: 'Capacity', t: 'number' }], cols: ['name', 'teacher', 'room', 'capacity'] },
  { key: 'subjects', label: 'Subjects', group: 'Academics', fields: [
    { n: 'name', l: 'Subject', t: 'text', req: true }, { n: 'code', l: 'Code', t: 'text', req: true }, { n: 'classes', l: 'Classes', t: 'text' }],
    cols: ['name', 'code', 'classes'] },
  { key: 'teachers', label: 'Teachers', group: 'People', fields: [
    { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'subject', l: 'Subject', t: 'text' },
    { n: 'phone', l: 'Phone', t: 'text' }, { n: 'email', l: 'Email', t: 'email' }], cols: ['name', 'subject', 'phone', 'email'] },
  { key: 'timetable', label: 'Timetable', group: 'Academics', fields: [
    { n: 'classSection', l: 'Class', t: 'text', req: true }, { n: 'subject', l: 'Subject', t: 'text' },
    { n: 'teacher', l: 'Teacher', t: 'text' }, { n: 'day', l: 'Day', t: 'select', opts: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { n: 'period', l: 'Period', t: 'number' }, { n: 'room', l: 'Room', t: 'text' }], cols: ['classSection', 'subject', 'teacher', 'day', 'period'] },
  { key: 'student_attendance', label: 'Student attendance', group: 'Attendance', fields: [
    { n: 'student', l: 'Student', t: 'text', req: true }, { n: 'date', l: 'Date', t: 'date', req: true },
    { n: 'status', l: 'Status', t: 'select', opts: ['Present', 'Absent', 'Leave'] }], cols: ['student', 'date', 'status'] },
  { key: 'staff_attendance', label: 'Staff attendance', group: 'Attendance', fields: [
    { n: 'staff', l: 'Staff member', t: 'text', req: true }, { n: 'date', l: 'Date', t: 'date', req: true },
    { n: 'status', l: 'Status', t: 'select', opts: ['Present', 'Absent', 'Leave'] }], cols: ['staff', 'date', 'status'] },
  { key: 'homework', label: 'Homework', group: 'Academics', fields: [
    { n: 'classSection', l: 'Class', t: 'text', req: true }, { n: 'subject', l: 'Subject', t: 'text' },
    { n: 'title', l: 'Title', t: 'text', req: true }, { n: 'due', l: 'Due date', t: 'date' }, { n: 'teacher', l: 'Teacher', t: 'text' }],
    cols: ['title', 'classSection', 'subject', 'due'] },
  { key: 'exams', label: 'Exams', group: 'Exams', fields: [
    { n: 'name', l: 'Exam name', t: 'text', req: true }, { n: 'class', l: 'Class', t: 'text' },
    { n: 'date', l: 'Date', t: 'date' }, { n: 'status', l: 'Status', t: 'select', opts: ['Scheduled', 'Ongoing', 'Completed'] }],
    cols: ['name', 'class', 'date', 'status'] },
  { key: 'marks', label: 'Marks and result cards', group: 'Exams', fields: [
    { n: 'exam', l: 'Exam', t: 'text', req: true }, { n: 'student', l: 'Student', t: 'text', req: true },
    { n: 'subject', l: 'Subject', t: 'text', req: true }, { n: 'obtained', l: 'Marks obtained', t: 'number', req: true },
    { n: 'total', l: 'Total marks', t: 'number', req: true }], cols: ['exam', 'student', 'subject', 'obtained', 'total'] },
  { key: 'fee_structures', label: 'Fee structures', group: 'Fees', fields: [
    { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'tuition', l: 'Tuition (PKR)', t: 'number', req: true },
    { n: 'transport', l: 'Transport (PKR)', t: 'number' }, { n: 'exam', l: 'Exam fee (PKR)', t: 'number' },
    { n: 'other', l: 'Other (PKR)', t: 'number' }], cols: ['name', 'tuition', 'transport', 'exam', 'other'] },
  { key: 'fee_challans', label: 'Fee challans', group: 'Fees', immutable: true, fields: [
    { n: 'student', l: 'Student', t: 'text', req: true }, { n: 'month', l: 'Month', t: 'text', req: true },
    { n: 'tuition', l: 'Tuition (PKR)', t: 'number', req: true }, { n: 'transport', l: 'Transport (PKR)', t: 'number' },
    { n: 'other', l: 'Other (PKR)', t: 'number' }, { n: 'discount', l: 'Discount (PKR)', t: 'number' }], cols: ['student', 'month', 'status'] },
  { key: 'fee_payments', label: 'Fee payments', group: 'Fees', immutable: true, fields: [
    { n: 'challan', l: 'Challan ID', t: 'number', req: true }, { n: 'student', l: 'Student', t: 'text', req: true },
    { n: 'amount', l: 'Amount (PKR)', t: 'number', req: true }, { n: 'date', l: 'Date', t: 'date', req: true },
    { n: 'method', l: 'Method', t: 'select', opts: ['Cash', 'Bank transfer', 'Card'] }], cols: ['student', 'amount', 'date', 'method', 'status'] },
  { key: 'scholarships', label: 'Scholarships and discounts', group: 'Fees', fields: [
    { n: 'student', l: 'Student', t: 'text', req: true }, { n: 'type', l: 'Type', t: 'select', opts: ['Merit', 'Need based', 'Sibling'] },
    { n: 'percent', l: 'Percentage', t: 'number', req: true }, { n: 'note', l: 'Note', t: 'text' }], cols: ['student', 'type', 'percent'] },
  { key: 'library', label: 'Library books', group: 'Operations', fields: [
    { n: 'title', l: 'Title', t: 'text', req: true }, { n: 'author', l: 'Author', t: 'text' },
    { n: 'copies', l: 'Copies', t: 'number', req: true }, { n: 'available', l: 'Available', t: 'number' }], cols: ['title', 'author', 'copies', 'available'] },
  { key: 'transport', label: 'Transport routes', group: 'Operations', fields: [
    { n: 'route', l: 'Route', t: 'text', req: true }, { n: 'vehicle', l: 'Vehicle number', t: 'text' },
    { n: 'seats', l: 'Seats', t: 'number' }, { n: 'students', l: 'Students assigned', t: 'number' }], cols: ['route', 'vehicle', 'seats', 'students'] },
  { key: 'hostel', label: 'Hostel', group: 'Operations', fields: [
    { n: 'room', l: 'Room', t: 'text', req: true }, { n: 'type', l: 'Type', t: 'select', opts: ['Shared', 'Single'] },
    { n: 'capacity', l: 'Capacity', t: 'number' }, { n: 'occupied', l: 'Occupied', t: 'number' }], cols: ['room', 'type', 'capacity', 'occupied'] },
  { key: 'certificates', label: 'Certificates', group: 'Operations', fields: [
    { n: 'student', l: 'Student', t: 'text', req: true }, { n: 'type', l: 'Type', t: 'select', opts: ['Bonafide', 'Leaving', 'Character'] },
    { n: 'issued', l: 'Issue date', t: 'date' }, { n: 'status', l: 'Status', t: 'select', opts: ['Issued', 'Pending'] }],
    cols: ['student', 'type', 'issued', 'status'] },
  { key: 'events', label: 'Events and notices', group: 'Operations', fields: [
    { n: 'title', l: 'Title', t: 'text', req: true }, { n: 'date', l: 'Date', t: 'date', req: true },
    { n: 'audience', l: 'Audience', t: 'text' }], cols: ['title', 'date', 'audience'] },
  { key: 'expenses', label: 'Expenses', group: 'Finance', immutable: true, fields: [
    { n: 'category', l: 'Category', t: 'text', req: true }, { n: 'amount', l: 'Amount (PKR)', t: 'number', req: true },
    { n: 'date', l: 'Date', t: 'date', req: true }, { n: 'note', l: 'Note', t: 'text' }], cols: ['category', 'amount', 'date', 'status'] },
  { key: 'payroll', label: 'Payroll', group: 'Finance', immutable: true, fields: [
    { n: 'staff', l: 'Staff member', t: 'text', req: true }, { n: 'month', l: 'Month', t: 'text', req: true },
    { n: 'gross', l: 'Gross salary (PKR)', t: 'number', req: true }, { n: 'deductions', l: 'Deductions (PKR)', t: 'number' }],
    cols: ['staff', 'month', 'gross', 'deductions', 'status'] },
  { key: 'users', label: 'Users and roles', group: 'Administration', fields: [
    { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'email', l: 'Email', t: 'email', req: true },
    { n: 'role', l: 'Role', t: 'select', opts: ['Admin', 'Teacher', 'Student', 'Parent'] }, { n: 'status', l: 'Status', t: 'select', opts: ['Active', 'Disabled'] }],
    cols: ['name', 'email', 'role', 'status'] },
  { key: 'branches', label: 'Branches', group: 'Administration', fields: [
    { n: 'name', l: 'Branch name', t: 'text', req: true }, { n: 'city', l: 'City', t: 'text' },
    { n: 'phone', l: 'Phone', t: 'text' }, { n: 'status', l: 'Status', t: 'select', opts: ['Active', 'Closed'] }], cols: ['name', 'city', 'phone', 'status'] },
  { key: 'settings', label: 'Settings', group: 'Administration', fields: [
    { n: 'key', l: 'Setting', t: 'text', req: true }, { n: 'value', l: 'Value', t: 'text', req: true }], cols: ['key', 'value'] },
  { key: 'notifications', label: 'Notifications', group: 'Administration', fields: [
    { n: 'message', l: 'Message', t: 'text', req: true }, { n: 'date', l: 'Date', t: 'date' }, { n: 'audience', l: 'Audience', t: 'text' }],
    cols: ['message', 'date', 'audience'] },
  { key: 'audit_log', label: 'Audit log', group: 'Administration', readOnly: true, fields: [
    { n: 'action', l: 'Action', t: 'text' }, { n: 'user', l: 'User', t: 'text' }, { n: 'date', l: 'Date', t: 'date' }],
    cols: ['action', 'user', 'date', 'status'] },
  { key: 'messages', label: 'Contact messages', group: 'Administration', fields: [
    { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'email', l: 'Email', t: 'email', req: true },
    { n: 'subject', l: 'Subject', t: 'text', req: true }, { n: 'message', l: 'Message', t: 'textarea', req: true },
    { n: 'date', l: 'Date', t: 'date' }, { n: 'status', l: 'Status', t: 'select', opts: ['New', 'Read'] }], cols: ['name', 'subject', 'date', 'status'] },
  { key: 'tenants', label: 'Tenants', group: 'SaaS', fields: [
    { n: 'name', l: 'School name', t: 'text', req: true }, { n: 'plan', l: 'Plan', t: 'select', opts: ['Starter', 'Growth'] },
    { n: 'status', l: 'Status', t: 'select', opts: ['Active', 'Suspended'] }, { n: 'domain', l: 'Domain slug', t: 'text' }],
    cols: ['name', 'plan', 'status', 'domain'] },
  { key: 'plans', label: 'Plans', group: 'SaaS', fields: [
    { n: 'name', l: 'Plan name', t: 'text', req: true }, { n: 'price', l: 'Monthly price (PKR)', t: 'number', req: true },
    { n: 'students', l: 'Student limit', t: 'text' }, { n: 'features', l: 'Features', t: 'text' }], cols: ['name', 'price', 'students'] },
  { key: 'subscriptions', label: 'Subscriptions', group: 'SaaS', immutable: true, fields: [
    { n: 'tenant', l: 'School', t: 'text', req: true }, { n: 'plan', l: 'Plan', t: 'select', opts: ['Starter', 'Growth'] },
    { n: 'starts', l: 'Starts', t: 'date', req: true }, { n: 'ends', l: 'Ends', t: 'date', req: true }], cols: ['tenant', 'plan', 'starts', 'ends', 'status'] },
  { key: 'subscription_payments', label: 'Subscription payments', group: 'SaaS', immutable: true, fields: [
    { n: 'subscription', l: 'Subscription ID', t: 'number', req: true }, { n: 'tenant', l: 'School', t: 'text', req: true },
    { n: 'amount', l: 'Amount (PKR)', t: 'number', req: true }, { n: 'date', l: 'Date', t: 'date', req: true },
    { n: 'method', l: 'Method', t: 'select', opts: ['Bank transfer', 'Card'] }], cols: ['tenant', 'amount', 'date', 'method', 'status'] }
];
function moduleConfig(key) { return MODULES.find(m => m.key === key); }