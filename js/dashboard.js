/* Dashboard KPIs — always computed from the live data, never hard-coded. */
function renderDashboard() {
  document.querySelectorAll('#sideNav a').forEach(a => a.classList.toggle('active', a.dataset.key === undefined));
  const collected = list('fee_payments').filter(p => p.status.startsWith('Received')).reduce((s, p) => s + p.amount, 0);
  const challansDue = list('fee_challans').filter(c => c.status === 'Issued').reduce((s, c) => s + challanTotal(c), 0);
  const expenses = list('expenses').filter(e => e.status === 'Active').reduce((s, e) => s + e.amount, 0);
  const salary = list('payroll').filter(p => p.status === 'Active').reduce((s, p) => s + p.gross - p.deductions, 0);
  const marks = averageMarks();
  const el = document.getElementById('view');
  el.innerHTML = `
  <h1>Dashboard</h1>
  <div class="kpis">
    <div class="card kpi"><h3>Students</h3><div class="num">${list('students').length}</div></div>
    <div class="card kpi"><h3>Teachers</h3><div class="num">${list('teachers').length}</div></div>
    <div class="card kpi"><h3>Student attendance</h3><div class="num">${attendancePercent('student_attendance')}%</div>
      <div class="bar"><span style="width:${attendancePercent('student_attendance')}%"></span></div></div>
    <div class="card kpi"><h3>Staff attendance</h3><div class="num">${attendancePercent('staff_attendance')}%</div>
      <div class="bar"><span style="width:${attendancePercent('staff_attendance')}%"></span></div></div>
    <div class="card kpi"><h3>Fee challans outstanding</h3><div class="num">PKR ${challansDue.toLocaleString()}</div></div>
    <div class="card kpi"><h3>Fee payments received</h3><div class="num">PKR ${collected.toLocaleString()}</div></div>
    <div class="card kpi"><h3>Expenses</h3><div class="num">PKR ${expenses.toLocaleString()}</div></div>
    <div class="card kpi"><h3>Net salary payable</h3><div class="num">PKR ${salary.toLocaleString()}</div></div>
    <div class="card kpi"><h3>Average marks</h3><div class="num">${marks.avg} / 100 (${marks.pct}%)</div>
      <div class="bar"><span style="width:${marks.pct}%"></span></div></div>
  </div>
  <div class="section" style="padding-left:0;padding-right:0">
    <h2>Fee collection by student</h2>
    <div class="table-wrap"><table><thead><tr><th>Student</th><th>Challan total (PKR)</th><th>Paid (PKR)</th></tr></thead><tbody>
    ${list('students').map(s => {
      const ch = list('fee_challans').filter(c => c.student === s.name);
      const tot = ch.reduce((a, c) => a + challanTotal(c), 0);
      const paid = list('fee_payments').filter(p => p.student === s.name && p.status.startsWith('Received')).reduce((a, p) => a + p.amount, 0);
      return `<tr><td>${s.name}</td><td>${tot.toLocaleString()}</td><td>${paid.toLocaleString()}</td></tr>`;
    }).join('')}
    </tbody></table></div>
  </div>`;
}