document.getElementById('examForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  let correctAnswers = {
    q1: "القاهرة",
    q2: "الرياض",
    q3: "4",
    q4: "15",
    q5: "أزرق",
    q6: "آسيا",
    q7: "البحر الأحمر",
    q8: "الأسد",
    q9: "7",
    q10: "باريس"
  };
  
  let score = 0;
  for(let q in correctAnswers){
    let selected = document.querySelector(`input[name="${q}"]:checked`);
    if(selected && selected.value === correctAnswers[q]){
      score += 2; // درجتين لكل سؤال
    }
  }
  
  let student = JSON.parse(localStorage.getItem('currentStudent') || '{}');
  student.score = score; // عدد درجات من 20
  student.date = new Date().toLocaleString();
  
  let allResults = JSON.parse(localStorage.getItem('allResults')) || [];
  allResults.push(student);
  localStorage.setItem('allResults', JSON.stringify(allResults));
  
  // Keep a record of devices that took exam (by studentId)
  let taken = JSON.parse(localStorage.getItem('takenIds') || '[]');
  if(!taken.includes(student.id)) {
    taken.push(student.id);
    localStorage.setItem('takenIds', JSON.stringify(taken));
  }
  
  alert(`لقد أنهيت الامتحان. إجابات صحيحة: ${score/2} من 10\nدرجتك: ${score}/20`);
  // redirect back to index (you could also show result page)
  window.location.href = 'index.html';
});
