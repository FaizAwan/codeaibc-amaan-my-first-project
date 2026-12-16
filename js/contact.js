/* Saves contact messages into the messages module (demo: browser storage only). */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  try {
    create('messages', {
      name: c_name.value, email: c_email.value, subject: c_subject.value,
      message: c_msg.value, date: new Date().toISOString().slice(0, 10), status: 'New'
    });
    this.reset();
    alert('Thank you. Your message was saved (demo: in this browser only).');
  } catch (err) { alert('Could not save your message: ' + err.message); }
});