function renderTable() {
  let results = JSON.parse(localStorage.getItem('allResults')) || [];
  let banned = JSON.parse(localStorage.getItem('bannedIds') || '[]');
  let tbody = document.querySelector('#resultsTable tbody');
  tbody.innerHTML = '';
  results.forEach((res, idx) => {
    let tr = document.createElement('tr');
    let isBanned = banned.includes(res.id);
    tr.innerHTML = `
      <td>${res.name}</td>
      <td>${res.id}</td>
      <td>${res.fatherName}</td>
      <td>${res.fatherId}</td>
      <td>${res.score}/20</td>
      <td>${isBanned ? '<span style="color:#e74c3c;font-weight:bold;">محظور</span>' : '<span style="color:#2ecc71;font-weight:bold;">مسموح</span>'}</td>
      <td>
        <button class="small-btn info" data-action="unban" data-id="${res.id}">رفع الحظر</button>
        <button class="small-btn warn" data-action="allow-retake" data-id="${res.id}">السماح بإعادة الاختبار</button>
        <button class="small-btn danger" data-action="ban" data-id="${res.id}">منع نهائي</button>
        <button class="small-btn danger" data-action="delete-record" data-id="${res.id}">حذف السجل</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteStudentRecord(studentId) {
  // حذف من allResults
  let results = JSON.parse(localStorage.getItem('allResults')) || [];
  let newResults = results.filter(r => r.id !== studentId);
  localStorage.setItem('allResults', JSON.stringify(newResults));

  // حذف من takenIds (عشان يسمح بإعادة الاختبار لو عايز)
  let taken = JSON.parse(localStorage.getItem('takenIds') || '[]');
  taken = taken.filter(id => id !== studentId);
  localStorage.setItem('takenIds', JSON.stringify(taken));

  // لو الجهاز الحالي مسجل بالهويت دا، نمسح registeredId و currentStudent
  if(localStorage.getItem('registeredId') === studentId) {
    localStorage.removeItem('registeredId');
    localStorage.removeItem('currentStudent');
  }
}

window.onload = function(){
  renderTable();
  document.querySelector('#resultsTable').addEventListener('click', function(e){
    let btn = e.target.closest('button');
    if(!btn) return;
    let action = btn.getAttribute('data-action');
    let studentId = btn.getAttribute('data-id');
    let banned = JSON.parse(localStorage.getItem('bannedIds') || '[]');
    let results = JSON.parse(localStorage.getItem('allResults')) || [];
    
    if(action === 'ban') {
      if(!banned.includes(studentId)) {
        banned.push(studentId);
        localStorage.setItem('bannedIds', JSON.stringify(banned));
        alert('تم منع الطالب/الجهاز نهائيًا.');
      }
    } else if(action === 'unban') {
      banned = banned.filter(id => id !== studentId);
      localStorage.setItem('bannedIds', JSON.stringify(banned));
      alert('تم رفع الحظر.');
    } else if(action === 'allow-retake') {
      // Allow retake by removing student's id from takenIds and (if matches) registeredId on this browser
      let taken = JSON.parse(localStorage.getItem('takenIds') || '[]');
      taken = taken.filter(id => id !== studentId);
      localStorage.setItem('takenIds', JSON.stringify(taken));
      if(localStorage.getItem('registeredId') === studentId) {
        localStorage.removeItem('registeredId');
      }
      alert('تم السماح للطالب بإعادة الاختبار.');
    } else if(action === 'delete-record') {
      if(confirm('هل أنت متأكد أنك عايز تمسح سجل الامتحان للطالب دا؟ العملية دي لا يمكن التراجع عنها.')) {
        deleteStudentRecord(studentId);
        alert('تم حذف سجل الامتحان للطالب.');
      } else {
        // user cancelled
      }
    }
    renderTable();
  });
};
