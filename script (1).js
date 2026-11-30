// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Built-in Practice Questions (Easy to add more items to this array!)
const quizQuestions = [
  {
    question: "1. Which type of electronic quantity changes continuously over an infinite range of values?",
    options: ["Digital quantity", "Analog quantity", "Binary bit", "Hexadecimal code"],
    answer: 1,
    explanation: "Analog quantities (such as temperature, sound, and time) vary smoothly over a continuous range of values."
  },
  {
    question: "2. In a positive logic system, what voltage level represents binary 1?",
    options: ["LOW voltage level", "HIGH voltage level", "Unacceptable voltage range", "Zero volts"],
    answer: 1,
    explanation: "In positive logic, HIGH = 1 and LOW = 0."
  },
  {
    question: "3. What is the 2's complement of the binary number 10110010?",
    options: ["01001101", "01001110", "10110011", "01001100"],
    answer: 1,
    explanation: "Invert all bits to get 1's complement (01001101), then add 1 to get 01001110."
  },
  {
    question: "4. What is the largest decimal value that can be represented using 5 unsigned binary bits?",
    options: ["15", "16", "31", "32"],
    answer: 2,
    explanation: "Using the formula 2^n - 1 for n = 5 bits: 2^5 - 1 = 32 - 1 = 31."
  },
  {
    question: "5. Which logic gate produces a HIGH (1) output ONLY when all of its inputs are HIGH (1)?",
    options: ["OR gate", "NOT gate", "AND gate", "NOR gate"],
    answer: 2,
    explanation: "An AND gate outputs HIGH only when every input is HIGH."
  }
];

const quizContainer = document.getElementById('quizContainer');
const submitQuizBtn = document.getElementById('submitQuizBtn');
const resetQuizBtn = document.getElementById('resetQuizBtn');
const resultBanner = document.getElementById('resultBanner');

function renderQuiz() {
  if (!quizContainer) return;
  quizContainer.innerHTML = '';
  resultBanner.hidden = true;

  quizQuestions.forEach((item, qIndex) => {
    const card = document.createElement('div');
    card.className = 'q-card';

    const title = document.createElement('p');
    title.className = 'q-title';
    title.textContent = item.question;
    card.appendChild(title);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'q-options';

    item.options.forEach((optText, oIndex) => {
      const label = document.createElement('label');
      label.className = 'q-option';
      label.dataset.qIndex = qIndex;
      label.dataset.oIndex = oIndex;

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `question_${qIndex}`;
      radio.value = oIndex;

      const span = document.createElement('span');
      span.textContent = optText;

      label.appendChild(radio);
      label.appendChild(span);
      optionsDiv.appendChild(label);
    });

    card.appendChild(optionsDiv);
    quizContainer.appendChild(card);
  });
}

if (submitQuizBtn) {
  submitQuizBtn.addEventListener('click', () => {
    let score = 0;

    quizQuestions.forEach((item, qIndex) => {
      const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
      const labels = document.querySelectorAll(`.q-option[data-q-index="${qIndex}"]`);
      const card = labels[0].closest('.q-card');

      // Remove old explanation if re-submitted
      const oldExp = card.querySelector('.q-explanation');
      if (oldExp) oldExp.remove();

      labels.forEach((lbl) => {
        lbl.classList.remove('correct', 'wrong');
        const idx = Number(lbl.dataset.oIndex);
        if (idx === item.answer) {
          lbl.classList.add('correct');
        }
      });

      if (selected) {
        const chosen = Number(selected.value);
        if (chosen === item.answer) {
          score++;
        } else {
          labels[chosen].classList.add('wrong');
        }
      }

      const exp = document.createElement('div');
      exp.className = 'q-explanation';
      exp.textContent = `Explanation: ${item.explanation}`;
      card.appendChild(exp);
    });

    const percent = Math.round((score / quizQuestions.length) * 100);
    resultBanner.textContent = `Your Score: ${score} / ${quizQuestions.length} (${percent}%)`;
    resultBanner.hidden = false;
  });
}

if (resetQuizBtn) {
  resetQuizBtn.addEventListener('click', renderQuiz);
}

renderQuiz();
