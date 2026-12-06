// ИКТ, зертханалық жұмыс №9 — JavaScript

// 1) Түймені басқанда <p> ішіндегі мәтінді өзгерту
const facts = [
  "Алғашқы веб-сайт 1991 жылы CERN-де Тим Бернерс-Ли жасаған info.cern.ch болды.",
  "HTTP 200 коды «сәтті», 404 — «табылмады», 500 — «сервердің ішкі қатесі» дегенді білдіреді.",
  "DNS сұранысы әдетте бірнеше миллисекундта орындалады, себебі жауаптар кэштеледі.",
  "HTTPS деректерді TLS арқылы шифрлайды: адрес жолындағы құлып белгісі соны көрсетеді.",
  "IPv4 адрестері 32 биттік (≈4,3 млрд), ал IPv6 — 128 биттік."
];
let factIndex = 0;
const factEl = document.getElementById("fact");
document.getElementById("factBtn").addEventListener("click", () => {
  factEl.textContent = facts[factIndex];
  factIndex = (factIndex + 1) % facts.length;
});

// 2) Пішіннің мәтіндік өрістерін тексеру (бос мән және email форматы)
const form = document.getElementById("feedback");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = [];
  const fields = {
    name: form.elements.name,
    email: form.elements.email,
    message: form.elements.message
  };
  Object.values(fields).forEach((f) => f.classList.remove("invalid"));

  if (fields.name.value.trim() === "") {
    errors.push("атыңызды енгізіңіз");
    fields.name.classList.add("invalid");
  }
  const email = fields.email.value.trim();
  if (email === "") {
    errors.push("email бос болмауы керек");
    fields.email.classList.add("invalid");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("email форматы қате");
    fields.email.classList.add("invalid");
  }
  if (fields.message.value.trim().length < 5) {
    errors.push("пікір кемінде 5 таңбадан тұруы керек");
    fields.message.classList.add("invalid");
  }

  if (errors.length > 0) {
    statusEl.className = "status error";
    statusEl.textContent = "Қате: " + errors.join("; ") + ".";
  } else {
    statusEl.className = "status ok";
    statusEl.textContent = "Рахмет, " + fields.name.value.trim() + "! Пікіріңіз қабылданды.";
    form.reset();
  }
});
