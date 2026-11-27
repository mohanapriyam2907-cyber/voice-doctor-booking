const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const languageSelect = document.getElementById("language");
const assistantMessage = document.getElementById("assistant-message");
const userMessage = document.getElementById("user-message");
const statusText = document.getElementById("status");
const startButton = document.getElementById("start-btn");
const typedAnswer = document.getElementById("typed-answer");
const bookingCard = document.getElementById("booking-card");

const steps = ["doctor", "location", "date", "time", "confirm", "done"];
const stepNames = ["Doctor type", "Location", "Date", "Time", "Confirmation", "Completed"];
let stepIndex = -1;
let lastPrompt = "";
let booking = { doctor: "", location: "", date: "", time: "" };
let recognition = null;

const prompts = {
  "en-IN": {
    welcome: "Hello! Press Start speaking when you are ready to book a sample appointment.",
    doctor: "Which doctor do you need? You can say general doctor, dentist, or eye doctor.",
    location: "Which town or area should I look in?",
    date: "Which date would you prefer? You can say tomorrow or a date.",
    time: "Available sample times are 10 AM, 12 PM and 4 PM. Which time would you like?",
    confirm: "Please check your details. Say confirm to finish, or say change to start again.",
    done: "Your sample appointment is confirmed in this demonstration. This is not a real clinic booking.",
    retry: "Sorry, I did not understand clearly. Please say that again, a little closer to the phone if possible.",
    cancelled: "Okay, I have cancelled this sample booking. You can start again."
  },
  "ta-IN": {
    welcome: "வணக்கம்! மாதிரி சந்திப்பை பதிவு செய்ய தயாரானதும் பேசத் தொடங்கும் பொத்தானை அழுத்துங்கள்.",
    doctor: "எந்த மருத்துவர் வேண்டும்? பொது மருத்துவர், பல் மருத்துவர் அல்லது கண் மருத்துவர் என்று சொல்லலாம்.",
    location: "எந்த ஊர் அல்லது பகுதியில் தேட வேண்டும்?",
    date: "எந்த தேதியில் வர விரும்புகிறீர்கள்? நாளை என்றும் சொல்லலாம்.",
    time: "கிடைக்கும் மாதிரி நேரங்கள் காலை 10 மணி, மதியம் 12 மணி, மாலை 4 மணி. எந்த நேரம் வேண்டும்?",
    confirm: "விவரங்களை சரிபார்க்கவும். உறுதி செய்ய வேண்டும் என்று சொல்லுங்கள், அல்லது மாற்ற வேண்டும் என்று சொல்லுங்கள்.",
    done: "இந்த மாதிரி பதிவு உறுதி செய்யப்பட்டது. இது உண்மையான மருத்துவமனை முன்பதிவு அல்ல.",
    retry: "மன்னிக்கவும், தெளிவாக புரியவில்லை. தயவுசெய்து மீண்டும் சொல்லுங்கள்.",
    cancelled: "சரி, மாதிரி பதிவு ரத்து செய்யப்பட்டது. மீண்டும் தொடங்கலாம்."
  },
  "hi-IN": {
    welcome: "नमस्ते! नमूना अपॉइंटमेंट बुक करने के लिए तैयार हों तो बोलना शुरू करें बटन दबाएँ।",
    doctor: "आपको किस डॉक्टर की जरूरत है? सामान्य डॉक्टर, दंत चिकित्सक या आँखों के डॉक्टर कह सकते हैं।",
    location: "किस शहर या इलाके में देखना है?",
    date: "आप किस तारीख को आना चाहेंगे? आप कल भी कह सकते हैं।",
    time: "नमूना समय सुबह 10 बजे, दोपहर 12 बजे और शाम 4 बजे हैं। आपको कौन सा समय चाहिए?",
    confirm: "कृपया विवरण जाँचें। पुष्टि करने के लिए कहें, या बदलने के लिए कहें।",
    done: "आपकी नमूना अपॉइंटमेंट की पुष्टि हो गई है। यह असली अस्पताल की बुकिंग नहीं है।",
    retry: "माफ़ कीजिए, मैं ठीक से समझ नहीं पाया। कृपया फिर से बोलें।",
    cancelled: "ठीक है, नमूना बुकिंग रद्द कर दी गई है। आप फिर से शुरू कर सकते हैं।"
  },
  "te-IN": {
    welcome: "నమస్కారం! నమూనా అపాయింట్‌మెంట్ బుక్ చేయడానికి సిద్ధంగా ఉన్నప్పుడు మాట్లాడటం ప్రారంభించండి బటన్ నొక్కండి.",
    doctor: "మీకు ఏ డాక్టర్ కావాలి? జనరల్ డాక్టర్, దంత వైద్యుడు లేదా కంటి వైద్యుడు అని చెప్పండి.",
    location: "ఏ పట్టణం లేదా ప్రాంతంలో వెతకాలి?",
    date: "మీరు ఏ తేదీన రావాలనుకుంటున్నారు? రేపు అని చెప్పవచ్చు.",
    time: "నమూనా సమయాలు ఉదయం 10, మధ్యాహ్నం 12, సాయంత్రం 4 గంటలు. మీకు ఏ సమయం కావాలి?",
    confirm: "దయచేసి వివరాలు చూడండి. నిర్ధారించడానికి చెప్పండి లేదా మార్చాలని చెప్పండి.",
    done: "మీ నమూనా అపాయింట్‌మెంట్ నిర్ధారించబడింది. ఇది నిజమైన ఆసుపత్రి బుకింగ్ కాదు.",
    retry: "క్షమించండి, స్పష్టంగా అర్థం కాలేదు. దయచేసి మళ్లీ చెప్పండి.",
    cancelled: "సరే, నమూనా బుకింగ్ రద్దు చేయబడింది. మళ్లీ ప్రారంభించవచ్చు."
  }
};

function lang() { return languageSelect.value; }
function say(text) {
  lastPrompt = text;
  assistantMessage.textContent = text;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang();
    window.speechSynthesis.speak(utterance);
  }
}
function updateProgress() {
  const label = stepIndex < 0 ? "Not started" : stepNames[Math.min(stepIndex, stepNames.length - 1)];
  document.getElementById("step-label").textContent = label;
  document.getElementById("progress-fill").style.width = `${Math.max(0, (stepIndex + 1) / steps.length * 100)}%`;
}
function askCurrentStep() {
  if (stepIndex < 0) { say(prompts[lang()].welcome); return; }
  const key = steps[stepIndex];
  say(prompts[lang()][key]);
  updateProgress();
}
function startFlow() {
  stepIndex = -1;
  booking = { doctor: "", location: "", date: "", time: "" };
  bookingCard.classList.add("hidden");
  updateProgress();
  askCurrentStep();
}
function normalise(s) { return s.toLowerCase().replace(/[.,!?]/g, " ").replace(/\s+/g, " ").trim(); }
function processAnswer(raw) {
  const answer = normalise(raw);
  if (!answer) { say(prompts[lang()].retry); return; }

  if (/(cancel|stop|ரத்து|வேண்டாம்|रद्द|రద్దు)/i.test(answer)) {
    stepIndex = -1; bookingCard.classList.add("hidden"); say(prompts[lang()].cancelled); updateProgress(); return;
  }
  if (/(repeat|again|மீண்டும்|திரும்ப|दोबारा|फिर से|మళ్లీ)/i.test(answer)) { say(lastPrompt); return; }
  if (/(go back|back|பின்னால்|முந்தைய|वापस|వెనక్కి)/i.test(answer) && stepIndex > 0) {
    stepIndex--; askCurrentStep(); return;
  }

  if (stepIndex < 0) {
    stepIndex = 0;
    askCurrentStep();
    return;
  }
  if (stepIndex === 0) {
    if (/(dent|பல்|दंत|దంత)/i.test(answer)) booking.doctor = "Dentist";
    else if (/(eye|கண்|आँख|नेत्र|కంటి)/i.test(answer)) booking.doctor = "Eye doctor";
    else booking.doctor = "General doctor";
    stepIndex = 1;
    say(`You chose ${booking.doctor}. ${prompts[lang()].location}`);
  } else if (stepIndex === 1) {
    booking.location = raw.trim();
    stepIndex = 2;
    say(`I heard ${booking.location}. ${prompts[lang()].date}`);
  } else if (stepIndex === 2) {
    booking.date = raw.trim();
    stepIndex = 3;
    say(`I heard ${booking.date}. ${prompts[lang()].time}`);
  } else if (stepIndex === 3) {
    if (/10|ten|பத்து|दस|పది/i.test(answer)) booking.time = "10:00 AM";
    else if (/12|twelve|noon|பன்னிரண்டு|बारह|పన్నెండు/i.test(answer)) booking.time = "12:00 PM";
    else if (/4|four|நான்கு|चार|నాలుగు/i.test(answer)) booking.time = "4:00 PM";
    else { say("Please choose 10 AM, 12 PM or 4 PM. " + prompts[lang()].time); return; }
    stepIndex = 4;
    showSummary();
    say(`${prompts[lang()].confirm} Doctor: ${booking.doctor}. Location: ${booking.location}. Date: ${booking.date}. Time: ${booking.time}.`);
  } else if (stepIndex === 4) {
    if (/(confirm|yes|ஆம்|ஆமாம்|हाँ|ठीक|అవును|సరే)/i.test(answer)) {
      stepIndex = 5; updateProgress(); say(prompts[lang()].done);
      document.getElementById("status").textContent = "Demo booking completed.";
    } else if (/(change|no|மாற்று|இல்லை|नहीं|बदल|మార్చు|కాదు)/i.test(answer)) {
      startFlow();
    } else {
      say("Please say confirm to finish, or change to start again.");
    }
  } else {
    say(prompts[lang()].done);
  }
  updateProgress();
}
function showSummary() {
  document.getElementById("summary-doctor").textContent = booking.doctor;
  document.getElementById("summary-location").textContent = booking.location;
  document.getElementById("summary-date").textContent = booking.date;
  document.getElementById("summary-time").textContent = booking.time;
  bookingCard.classList.remove("hidden");
}
function listen() {
  if (!SpeechRecognition) {
    statusText.textContent = "Voice recognition is not available in this browser. Please use Chrome or type your answer below.";
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = lang();
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;
  startButton.disabled = true;
  statusText.textContent = "Listening… speak clearly after the beep.";
  recognition.onresult = (event) => {
    const result = event.results[0][0];
    const transcript = result.transcript;
    userMessage.textContent = transcript;
    if (typeof result.confidence === "number" && result.confidence > 0 && result.confidence < 0.30) {
      statusText.textContent = "That sounded unclear. Please try again.";
      say(prompts[lang()].retry);
      return;
    }
    statusText.textContent = "I heard you.";
    processAnswer(transcript);
  };
  recognition.onerror = (event) => {
    statusText.textContent = event.error === "no-speech" ? "I did not hear anything. Try again." : "Microphone issue. Check permission and try again, or type your answer.";
    say(prompts[lang()].retry);
  };
  recognition.onend = () => { startButton.disabled = false; };
  try { recognition.start(); } catch (e) {
    startButton.disabled = false;
    statusText.textContent = "Please wait a moment and try again.";
  }
}
startButton.addEventListener("click", () => {
  if (stepIndex < 0) {
    stepIndex = 0;
    booking = { doctor: "", location: "", date: "", time: "" };
    bookingCard.classList.add("hidden");
    updateProgress();
    askCurrentStep();
    return;
  }
  listen();
});
document.getElementById("send-btn").addEventListener("click", () => {
  const value = typedAnswer.value.trim();
  if (!value) return;
  userMessage.textContent = value;
  typedAnswer.value = "";
  processAnswer(value);
});
typedAnswer.addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("send-btn").click(); });
document.getElementById("repeat-btn").addEventListener("click", () => say(lastPrompt || prompts[lang()].welcome));
document.getElementById("reset-btn").addEventListener("click", () => { stepIndex = -1; bookingCard.classList.add("hidden"); updateProgress(); say(prompts[lang()].welcome); });
languageSelect.addEventListener("change", () => { if (stepIndex < 0) say(prompts[lang()].welcome); else askCurrentStep(); });
updateProgress();
