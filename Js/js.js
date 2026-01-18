function calculateScore() {

  const correctAnswers = {
    q1: "Imene Ellouze",
    q2: "Computer Engineering",
    q3: "IIT Sfax",
    q4: "Big Data & Data Analysis",
    q5: "Laravel",
    q6: "PRIMATEC Engineering",
    q7: "Pneumonia detection using Deep Learning",
    q8: "Ansible",
    q9: "Sfax, Tunisia",
    q10: "Software development & AI"
  };

  let score = 0;
  let answersList = "<h3>Correct Answers</h3><ul>";

  for (let q in correctAnswers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);

    if (selected && selected.value === correctAnswers[q]) {
      score++;
      answersList += `<li style="color: #98fb98 ;">${q.toUpperCase()} : ${correctAnswers[q]}</li>`;

    }
    else{
        answersList += `<li style="color: #f08080;">${q.toUpperCase()} : ${correctAnswers[q]}</li>`;
    }
    
  }

  answersList += "</ul>";

  document.getElementById("score").innerHTML =
    `Your Score: <strong>${score}/10</strong>`;

  document.getElementById("answers").innerHTML = answersList;
}

