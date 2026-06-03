const Button = document.querySelector("#bt");
const Tab = document.querySelector("#tab");
const Descont = document.querySelector("#descont");
const DescResult = document.querySelector(".desconto");
const FinalResult = document.querySelector(".final");
const IpiResultEl = document.querySelector(".ipi");
const FinanceResultEl = document.querySelector(".finance");
const SummaryEl = document.querySelector(".summary");
const ThemeToggle = document.querySelector("#themeToggle");

// Theme toggle functionality
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    ThemeToggle.textContent = "☀️";
  } else {
    document.body.classList.remove("light-theme");
    ThemeToggle.textContent = "🌙";
  }
};

ThemeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  ThemeToggle.textContent = isLight ? "☀️" : "🌙";
});

// Initialize theme on page load
initTheme();

// Format currency in Brazilian Real
const formatCurrency = (value) => {
  return parseFloat(value).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

Button.addEventListener("click", () => {
  let discountAmount = (Tab.value * Descont.value) / 100;
  let priceAfterDiscount = Tab.value - discountAmount;
  let ipiAmount = priceAfterDiscount * 0.03; // 3% IPI amount
  let priceWithIpi = priceAfterDiscount + ipiAmount;
  let financeAmount = priceWithIpi * 0.0325; // 3.25% finance amount
  let valorFinal = (priceWithIpi + financeAmount).toFixed(2);

  DescResult.innerHTML = `Desconto (-${Descont.value}%): R$ ${formatCurrency(discountAmount)}`;
  DescResult.innerHTML = `Preço s/ desconto: R$ ${formatCurrency(priceAfterDiscount)}`;
  IpiResultEl.innerHTML = `+ IPI (3%): R$ ${formatCurrency(ipiAmount)}`;
  FinanceResultEl.innerHTML = `+ Financeiro (3.25%): R$ ${formatCurrency(financeAmount)}`;
  FinalResult.innerHTML = `<strong>Total Final: R$ ${formatCurrency(valorFinal)}</strong>`;
  SummaryEl.innerHTML = `<strong>Preço de tabela: R$ ${formatCurrency(Tab.value)}</strong> → <strong>Preço final: R$ ${formatCurrency(valorFinal)}</strong>`;
});
