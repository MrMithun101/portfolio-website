const toggleGroups = document.querySelectorAll(".project-card");

toggleGroups.forEach((card) => {
  const buttons = card.querySelectorAll(".toggle-button");
  const panels = card.querySelectorAll(".toggle-panel");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.target;

      buttons.forEach((item) => item.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      button.classList.add("active");
      card.querySelector(`#${targetId}`)?.classList.add("active");
    });
  });
});
