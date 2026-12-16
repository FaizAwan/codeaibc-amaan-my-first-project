document.getElementById('login').addEventListener('submit', function (e) {
  e.preventDefault();
  localStorage.setItem('sms_demo_user', JSON.stringify({ email: lemail.value, role: role.value }));
  location.href = 'dashboard.html';
});