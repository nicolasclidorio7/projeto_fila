const themeToggle = document.getElementById("theme-toggle");
const counterValue = document.getElementById("counter-value");
const btnInc = document.getElementById("btn-inc");
const btnDec = document.getElementById("btn-dec");
const btnReset = document.getElementById("btn-reset");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const yearEl = document.getElementById("year");

// Ano atual no rodapé
if (yearEl) {
  yearEl.textContent = `© ${new Date().getFullYear()}`;
}

// Alternância de tema claro/escuro com persistência no localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "Tema Claro";
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Tema Claro" : "Tema Escuro";
});

// Contador interativo
let count = 0;
const renderCount = () => {
  if (counterValue) counterValue.textContent = String(count);
};

btnInc?.addEventListener("click", () => {
  count += 1;
  renderCount();
});

btnDec?.addEventListener("click", () => {
  count -= 1;
  renderCount();
});

btnReset?.addEventListener("click", () => {
  count = 0;
  renderCount();
});

// Validação básica do formulário de contato
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const nome = document.getElementById("nome")?.value.trim() || "";
  const email = document.getElementById("email")?.value.trim() || "";
  const mensagem = document.getElementById("mensagem")?.value.trim() || "";

  if (!nome || !email || !mensagem) {
    formFeedback.textContent = "Preencha todos os campos antes de enviar.";
    formFeedback.style.color = "#dc2626";
    return;
  }

  formFeedback.textContent = `Obrigado, ${nome}! Sua mensagem foi validada localmente.`;
  formFeedback.style.color = "#16a34a";
  contactForm.reset();
});
