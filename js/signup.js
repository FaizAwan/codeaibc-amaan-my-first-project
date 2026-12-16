document.getElementById('su').addEventListener('submit', function (e) {
  e.preventDefault();
  localStorage.setItem('sms_demo_user', JSON.stringify({ school: school.value, email: email.value, role: 'Admin' }));
  location.href = 'dashboard.html';
});