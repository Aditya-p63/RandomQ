// ---------------- QUESTION BANK ----------------
const questions = [
  {
    q: "Time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    ans: 1
  },
  {
    q: "What is a data structure?",
    options: ["Language", "Organize data", "Compiler", "OS"],
    ans: 1
  },
  {
    q: "Stack follows?",
    options: ["FIFO", "LIFO", "Random", "Priority"],
    ans: 1
  },
  {
    q: "Recursion means?",
    options: ["Loop", "Function calling itself", "Array", "Pointer"],
    ans: 1
  },
  {
    q: "Prime number?",
    options: ["1", "4", "9", "7"],
    ans: 3
  },
  {
    q: "HTTP full form?",
    options: ["HyperText Transfer Protocol", "High Text Transfer", "Host Transfer", "Hyper Tool"],
    ans: 0
  },
  {
    q: "Array is?",
    options: ["Objects", "Contiguous memory", "Functions", "Classes"],
    ans: 1
  },
  {
    q: "Algorithm is?",
    options: ["Language", "Step-by-step procedure", "OS", "Compiler"],
    ans: 1
  },
  {
    q: "Compiler does?",
    options: ["Execute", "Convert to machine code", "Store", "Manage memory"],
    ans: 1
  },
  {
    q: "OOP based on?",
    options: ["Functions", "Objects", "Variables", "Loops"],
    ans: 1
  },
  {
    q: "RAM is?",
    options: ["Permanent", "Temporary", "Disk", "CPU"],
    ans: 1
  },
  {
    q: "FIFO used in?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    ans: 1
  },
  {
    q: "Default boolean in Java?",
    options: ["true", "false", "0", "null"],
    ans: 1
  },
  {
    q: "Infinite loop?",
    options: ["Runs once", "Never ends", "Ends early", "Error"],
    ans: 1
  },
  {
    q: "CPU stands for?",
    options: ["Central Processing Unit", "Control Processing", "Core Unit", "Computer Process"],
    ans: 0
  }
];

// ---------------- STATE ----------------
let currentQuiz = [];

// ---------------- RANDOM SELECTION (FISHER–YATES) ----------------
function getRandomQuestions(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

// ---------------- GENERATE QUIZ ----------------
function generateQuiz() {
  const form = document.getElementById("quizForm");
  const scoreDiv = document.getElementById("score");

  form.innerHTML = "";
  scoreDiv.textContent = "";

  currentQuiz = getRandomQuestions(questions, 10);

  currentQuiz.forEach((item, index) => {
    const container = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${item.q}`;
    container.appendChild(title);

    item.options.forEach((opt, i) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = `q${index}`;
      input.value = i;

      label.append(input, ` ${opt}`);
      container.append(label, document.createElement("br"));
    });

    form.appendChild(container);
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit";
  form.appendChild(submitBtn);
}

// ---------------- SCORE CALCULATION ----------------
function calculateScore(event) {
  event.preventDefault();

  let score = 0;

  currentQuiz.forEach((item, index) => {
    const selected = document.querySelector(
      `input[name="q${index}"]:checked`
    );
    if (selected && Number(selected.value) === item.ans) {
      score++;
    }
  });

  document.getElementById("score").textContent =
    `Score: ${score} / ${currentQuiz.length}`;
}

// ---------------- EVENT LISTENERS ----------------
document.getElementById("startBtn")
  .addEventListener("click", generateQuiz);

document.getElementById("quizForm")
  .addEventListener("submit", calculateScore);

