document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const studentId = document.getElementById('studentId').value.trim();
  // bannedIds stored as array of IDs
  const banned = JSON.parse(localStorage.getItem('bannedIds') || '[]');
  if(banned.includes(studentId)) {
    alert('هذا الجهاز/الطالب ممنوع من الدخول من قبل الأدمن.');
    return;
  }
  // check if this device already registered (store registeredId)
  if(localStorage.getItem('registeredId')){
    alert('لقد قمت بالتسجيل من هذا الجهاز بالفعل!');
  } else {
    let student = {
      name: document.getElementById('studentName').value,
      id: studentId,
      fatherName: document.getElementById('fatherName').value,
      fatherId: document.getElementById('fatherId').value
    };
    localStorage.setItem('currentStudent', JSON.stringify(student));
    // mark this device as registered with the student's id
    localStorage.setItem('registeredId', studentId);
    window.location.href = 'exam.html';
  }
});
