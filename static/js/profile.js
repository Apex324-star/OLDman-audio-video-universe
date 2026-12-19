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

  const editBioBtn = document.getElementById("editBioBtn");
  const bioEditorForm = document.getElementById("bioEditorForm");
  const cancelBioBtn = document.getElementById("cancelBioBtn");

  editBioBtn?.addEventListener("click", () => bioEditorForm?.classList.toggle("hidden"));
  cancelBioBtn?.addEventListener("click", () => bioEditorForm?.classList.add("hidden"));

  const shareProfileBtn = document.getElementById("shareProfileBtn");
  shareProfileBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      const toast = document.getElementById("statusToast");
      if (toast) toast.textContent = "Profile link copied to clipboard.";
    } catch {
      window.prompt("Copy profile link:", window.location.href);
    }
  });

  const avatarInput = document.getElementById("profile_pic");
  const avatarPreview = document.getElementById("avatarPreview");
  avatarInput?.addEventListener("change", () => {
    const file = avatarInput.files?.[0];
    if (!file || !avatarPreview) return;
    const reader = new FileReader();
    reader.onload = () => {
      avatarPreview.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
});
