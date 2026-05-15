const buttons = document.querySelectorAll(".lang-btn");
const translatable = document.querySelectorAll("[data-ru][data-kz]");

function setLanguage(lang) {
  translatable.forEach((el) => {
    el.textContent = el.dataset[lang];
  });

  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  localStorage.setItem("siteLang", lang);
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage(localStorage.getItem("siteLang") || "ru");

const toggleServices = document.getElementById("toggleServices");
const hiddenServices = document.getElementById("hiddenServices");

if (toggleServices && hiddenServices) {
    toggleServices.addEventListener("click", () => {
        hiddenServices.classList.toggle("open");
    });
}
