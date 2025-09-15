document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("nav button");
  const sections = document.querySelectorAll(".theme");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const theme = btn.getAttribute("data-theme");

      sections.forEach(sec => sec.classList.remove("active"));
      document.querySelector(`.theme.${theme}`).classList.add("active");
    });
  });
});
