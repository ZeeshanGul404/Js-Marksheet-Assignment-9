const form = document.querySelector('form');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const physics = Number(document.getElementById('Physics').value);
  const chemistry = Number(document.getElementById('Chemistry').value);
  const math = Number(document.getElementById('Math').value);
  const english = Number(document.getElementById('English').value);
  const computer = Number(document.getElementById('Computer').value);

  const allMarks = [physics, chemistry, math, english, computer];

  for (let i = 0; i < allMarks.length; i++) {
    if (isNaN(allMarks[i]) || allMarks[i] < 0 || allMarks[i] > 100) {
      resultDiv.textContent = 'Please enter marks between 0 and 100.';
      return;
    }
  }

  const total = physics + chemistry + math + english + computer;
  const maxMarks = 500;
  const percentage = (total / maxMarks) * 100;

  let grade;
  if (percentage >= 90) {
    grade = 'A+';
  } else if (percentage >= 80) {
    grade = 'A';
  } else if (percentage >= 70) {
    grade = 'B';
  } else if (percentage >= 60) {
    grade = 'C';
  } else if (percentage >= 50) {
    grade = 'D';
  } else {
    grade = 'F';
  }

  resultDiv.textContent = `Total: ${total} / ${maxMarks} — Percentage: ${percentage.toFixed(2)}% — Grade: ${grade}`;
});