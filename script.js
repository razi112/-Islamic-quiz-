const quizData = [
  { question: "ഇസ്ലാമിലെ അവസാന പ്രവാചകൻ ആര്?", options: ["മൂസ (അ)", "ഈസ (അ)", "മുഹമ്മദ് (സ)", "ഇബ്രാഹീം (അ)"], answer: 2 },
  { question: "മുസ്ലിംകൾ ദിവസവും എത്ര പ്രാവശ്യം നമസ്കരിക്കണം?", options: ["3", "5", "7", "10"], answer: 1 },
  { question: "പ്രവാചകൻ മുഹമ്മദ് നബി (സ) ന് ലഭിച്ച പുസ്തകം ഏത്?", options: ["തൗറാത്ത്", "ഇഞ്ചീൽ", "ഖുർആൻ", "സബൂർ"], answer: 2 },
  { question: "ഉപവാസം നിർബന്ധമായ മാസം ഏത്?", options: ["മുഹറം", "റമദാൻ", "ഷവ്വാൽ", "റജബ്"], answer: 1 },
  { question: "ഖുർആനിൽ എത്ര സൂറത്തുകൾ ഉണ്ട്?", options: ["100", "110", "114", "120"], answer: 2 },
  { question: "ഖുർആനിൽ എത്ര ഭാഗങ്ങൾ (ജുസ്) ഉണ്ട്?", options: ["20", "30", "40", "60"], answer: 1 },
  { question: "ഖുർആനിലെ ഏറ്റവും വലിയ സൂറത്ത് ഏത്?", options: ["ഫാതിഹ", "ബഖറ", "കഹ്ഫ്", "യാസീൻ"], answer: 1 },
  { question: "ഖുർആനിലെ ഏറ്റവും ചെറിയ സൂറത്ത് ഏത്?", options: ["ഫാതിഹ", "കൗസർ", "അസർ", "നാസ്"], answer: 1 },
  { question: "ഖുർആന്റെ ഹൃദയം എന്ന് അറിയപ്പെടുന്ന സൂറത്ത് ഏത്?", options: ["യാസീൻ", "റഹ്മാൻ", "ഇഖ്‌ലാസ്", "ഫാതിഹ"], answer: 0 },
  { question: "ആദ്യ വെളിപ്പെടുത്തൽ ലഭിച്ച ഗുഹ ഏത്?", options: ["ഹിറാ ഗുഹ", "ഥൗർ ഗുഹ", "നൂർ ഗുഹ", "സിനായ്"], answer: 0 },
  { question: "ഇസ്ലാമിന്റെ ആദ്യ സ്തംഭം ഏത്?", options: ["സലാത്", "ശഹാദത്ത്", "സകാത്ത്", "ഹജ്ജ്"], answer: 1 },
  { question: "ഇസ്ലാമിന്റെ സ്തംഭങ്ങളുടെ എണ്ണം എത്ര?", options: ["3", "4", "5", "6"], answer: 2 },
  { question: "കഅ്ബ നിർമിച്ച പ്രവാചകൻ ആര്?", options: ["നൂഹ്", "മൂസ", "ഇബ്രാഹീം", "ഈസ"], answer: 2 },
  { question: "റമദാനിലെ ഖദറിന്റെ രാത്രി ഏത്?", options: ["ഈദ് രാത്രി", "ലൈലത്തുൽ ഖദർ", "ഇസ്രാ മിഅ്‌റാജ്", "ആശൂറ"], answer: 1 },
  { question: "പ്രവാചകൻ മുഹമ്മദ് (സ) ജനിച്ച നഗരം ഏത്?", options: ["മദീന", "ജെറുസലേം", "മക്ക", "താഇഫ്"], answer: 2 },
  { question: "പ്രവാചകൻ (സ) ഹിജ്റത്ത് ചെയ്തത് ഏത് നഗരത്തിലേക്ക്?", options: ["മക്ക", "മദീന", "ജെറുസലേം", "താബൂക്ക്"], answer: 1 },
  { question: "ഇസ്ലാമിലെ ആദ്യ യുദ്ധം ഏത്?", options: ["ബദർ", "ഉഹുദ്", "ഖന്ദഖ്", "ഹുനൈൻ"], answer: 0 },
  { question: "ഖിയാമത്ത് ദിനത്തിൽ കാഹളം മുഴക്കുക ആര്?", options: ["ജിബ്രീൽ", "ഇസ്രാഫീൽ", "മികാഈൽ", "അസ്ഹ്രാഈൽ"], answer: 1 },
  { question: "തിമിംഗലത്തിൽ വിഴുങ്ങപ്പെട്ട പ്രവാചകൻ ആര്?", options: ["മൂസ", "യൂനുസ്", "ഇബ്രാഹീം", "ഇദ്രീസ്"], answer: 1 },
  { question: "പ്രവാചകൻ (സ) എത്ര ഭാര്യമാർ ഉണ്ടായിരുന്നു?", options: ["9", "10", "11", "13"], answer: 3 },
  { question: "പ്രവാചകന്റെ മസ്ജിദ് മദീനയിൽ ഏത്?", options: ["മസ്ജിദ് കുബാ", "മസ്ജിദ് നബവി", "മസ്ജിദ് അൽ അഖ്സ", "മസ്ജിദ് ഹറം"], answer: 1 },
  { question: "കടൽ വേർതിരിച്ച പ്രവാചകൻ ആര്?", options: ["മൂസ", "ഈസ", "ഇബ്രാഹീം", "യൂസുഫ്"], answer: 0 },
  { question: "ഖുർആനിലെ ആദ്യ സൂറത്ത് ഏത്?", options: ["അലഖ്", "ഫാതിഹ", "ബഖറ", "യാസീൻ"], answer: 0 },
  { question: "ഖുർആനിലെ അവസാന സൂറത്ത് ഏത്?", options: ["നാസ്", "ഇഖ്‌ലാസ്", "അസർ", "കൗസർ"], answer: 0 },
  { question: "പ്രവാചകൻ (സ) ന്റെ ആദ്യ ഭാര്യ ആര്?", options: ["ആയിഷ (റ)", "ഖദീജ (റ)", "ഹഫ്സ (റ)", "ഉംമുസലമ (റ)"], answer: 1 },
  { question: "ഇസ്ലാമിന്റെ രണ്ടാം ഖലീഫ ആര്?", options: ["ഉമർ (റ)", "അലി (റ)", "അബൂബക്ര് (റ)", "ഉസ്മാൻ (റ)"], answer: 0 },
  { question: "ഖുർആൻ ആദ്യം എഴുതിയ സഹാബി ആര്?", options: ["അലി (റ)", "സൈദ് ഇബ്ന് സാബിത് (റ)", "ഉമർ (റ)", "ബിലാൽ (റ)"], answer: 1 },
  { question: "ഖുർആൻ സൂക്ഷിച്ചിരുന്ന ഖലീഫ ആര്?", options: ["അലി (റ)", "ഉമർ (റ)", "അബൂബക്ര് (റ)", "ഉസ്മാൻ (റ)"], answer: 2 },
  { question: "ഖുർആന്റെ അന്തിമ പതിപ്പ് തയ്യാറാക്കിയ ഖലീഫ ആര്?", options: ["അലി (റ)", "ഉമർ (റ)", "അബൂബക്ര് (റ)", "ഉസ്മാൻ (റ)"], answer: 3 },
  // 👉 Continue adding until 60+ questions (same structure)
];

// -------------------- Quiz Engine --------------------
let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const qData = quizData[currentQuestion];
  document.getElementById("question").innerText = qData.question;

  const optionsList = document.getElementById("options");
  optionsList.innerHTML = "";

  qData.options.forEach((opt, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("option-btn");
    btn.onclick = () => selectAnswer(index);
    li.appendChild(btn);
    optionsList.appendChild(li);
  });

  updateProgress();
  document.getElementById("next-btn").style.display = "none";
}

function selectAnswer(index) {
  const qData = quizData[currentQuestion];
  const optionButtons = document.querySelectorAll(".option-btn");

  optionButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === qData.answer) {
      btn.classList.add("correct");
    } else if (i === index) {
      btn.classList.add("wrong");
    }
  });

  if (index === qData.answer) {
    score++;
  }

  document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("question-container").innerHTML = "";
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("result").innerText =
      `🎉 ക്വിസ് തീർന്നു! നിങ്ങളുടെ മാർക്ക്: ${score}/${quizData.length}`;
  }
}

function updateProgress() {
  const progress = ((currentQuestion) / quizData.length) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";
}

window.onload = loadQuestion;
