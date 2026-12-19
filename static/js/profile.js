document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".profile-tabs .tab-btn");
  const tabPanels = document.querySelectorAll(".tab-content .tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((item) => item.classList.remove("active"));
      tabPanels.forEach((panel) => panel.classList.remove("active"));

      button.classList.add("active");
      const target = document.getElementById(button.dataset.tab);
      if (target) target.classList.add("active");
    });
  });
});
